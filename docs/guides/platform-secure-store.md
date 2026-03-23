---
title: "Platform secure store (design)"
sidebarTitle: "Platform secure store"
description: "Cross-platform design for wallet and agent secrets: macOS Keychain, Windows Credential Manager, Linux Secret Service, namespacing for multi-agent isolation, and signing without fan-out to child processes."
---

This document defines how Milady should store **high-value secrets** (especially **chain private keys**) using each OS’s native secret store, while staying compatible with **multi-agent** workflows (per-agent state, coding swarms / PTY workers).

**Status:** architecture — implementation is phased; today wallet keys may still live in config `env` (see [Wallet & Crypto](./wallet.md)).

## Goals

1. **At rest:** Private keys and comparable secrets are **not** persisted in plaintext `milady.json` / `eliza.json` when the user opts in (or by default on supported desktops).
2. **Namespaced:** Secrets are **scoped per Milady agent instance** (state directory / agent identity), so two profiles on one machine do not collide.
3. **Multi-agent safe:** **Swarm / PTY / subprocess** agents do **not** receive raw key material in environment variables; they use **host-mediated signing** (existing [RemoteSigningService](./wallet.md#remote-signing-service) direction).
4. **Cross-platform:** One **abstract API** with **platform backends** and explicit **fallback** behavior.
5. **Operable:** Headless `milady start`, desktop Electrobun, and CI have documented behavior (including “store unavailable”).

## Non-goals (for this layer)

- Replacing Eliza **Secrets Manager** (DB + encryption) for arbitrary plugin API keys — that remains **per-agent** application storage. The platform store is for **machine-bound** secrets (keys you would otherwise put in `env` on disk).
- Hardware wallets / MPC — orthogonal; can still sit behind the same **signing façade**.

## Conceptual model: `PlatformSecureStore`

A single capability surface (implemented per OS):

| Operation | Purpose |
|-----------|---------|
| **Get** | Read secret bytes/string for a `(vaultId, secretKind)` |
| **Set** | Write or overwrite |
| **Delete** | Remove (e.g. on wallet wipe / reset) |
| **Probe** | Whether the backend is available (e.g. Secret Service not running) |

**Returns** must distinguish: `not_found`, `denied` (user cancelled / ACL), `unavailable` (no daemon), `error` (transient).

TypeScript contract: `packages/app-core/src/security/platform-secure-store.ts`.

## Vault ID (`vaultId`) — multi-profile and multi-agent

**Problem:** A generic keychain item named `Milady/EVM_PRIVATE_KEY` would be shared by every profile and unsafe.

**Rule:** Every stored item is keyed by a **`vaultId`**: a **stable, opaque string** derived from the **canonical agent state root** (e.g. resolved `ELIZA_STATE_DIR` / config home for this Milady process).

**Requirements:**

- **Stable** across restarts for the same profile.
- **Distinct** for different `ELIZA_STATE_DIR` values.
- **Not reversible** to a full filesystem path in the stored label (use a short hash prefix in service/account fields; optional human label `"Milady wallet"` for prompts only).

**Suggested derivation (normative for implementers):**

```
canonicalPath = realpath(normalize(ELIZA_STATE_DIR or equivalent))
vaultId = "mldy1-" + base64url(sha256(utf8(canonicalPath)))[0:16]
```

Version prefix `mldy1-` allows future algorithm changes without colliding.

**Per-secret account string** (within the OS item) should include **`secretKind`** (e.g. `wallet.evm_private_key`, `wallet.solana_private_key`) so one vault can hold multiple keys without ambiguity.

## Platform backends

| OS | Primary backend | Typical API / library | User-visible store |
|----|-----------------|------------------------|--------------------|
| **macOS** | Keychain | `security` CLI from main process, or Security.framework | Keychain Access |
| **Windows** | Credential Manager | Credential Manager APIs (`CredRead` / `CredWrite`) | Credential Manager |
| **Linux** | Secret Service | `libsecret` via D-Bus (GNOME Keyring / KWallet) | Keyring / Wallet UI |

**Service / target naming convention** (examples):

- **Service:** `ai.milady.agent.vault` (fixed product id).
- **Account:** `{vaultId}:{secretKind}` (max length within OS limits; shorten hash if needed).

Exact spelling is implementation-defined but must stay **consistent** per release (document migrations if it changes).

## Fallback ladder (especially Linux)

When the native store is **unavailable** (headless server, no Secret Service, user denied access):

1. **Degrade explicitly:** report `unavailable` to the wallet UI / logs; do not silently fall back to plaintext without user consent.
2. **Optional consenting fallback:** encrypted-at-rest file under the **state dir** with a key derived from **machine + user** (DPAPI on Windows; similar pattern only where well-supported), **or** require user to keep keys in `env` (current behavior).

Document the chosen fallback in release notes and [Wallet](./wallet.md).

## Where code runs: desktop vs CLI vs workers

| Runtime | Reads OS store? | Notes |
|---------|----------------|-------|
| **Electrobun main process** | **Yes** (preferred) | Native `security` / FFI / future bundled helper; reuse patterns from `apps/app/electrobun/src/native/credentials.ts` (today: third-party CLI OAuth), extended for Milady-owned vault items. |
| **Embedded API / Node child** | **Via bridge** | Renderer or CLI child asks main/native holder for **set/get/delete** over IPC, or receives **signed payloads** only. |
| **`milady start` (Node only)** | **Yes** if linked to platform APIs | On Linux without GUI, often `unavailable` — acceptable if documented. |
| **PTY / swarm child** | **No** | Must not receive `EVM_PRIVATE_KEY` / `SOLANA_PRIVATE_KEY`; use **RemoteSigningService** (or equivalent IPC) on the host. |

This preserves the **multi-agent** property: many logical agents can **request** signatures; **one** trusted component holds or retrieves key material.

## Resolution order (read path)

When loading wallet keys into the signing layer:

1. **Platform store** for `(vaultId, wallet.*)` if feature enabled and backend available.
2. **Existing config** `env.EVM_PRIVATE_KEY` / `SOLANA_PRIVATE_KEY` (legacy).
3. **`process.env`** (shell / container), unchanged precedence vs today.

**Write path** (import / generate): after successful write to platform store, **remove** corresponding keys from persisted config (or replace with a marker like `"os-store://wallet.evm_private_key"` if the runtime needs a sentinel — prefer **absence** + flag file).

## Migration and backup

- **Backup:** OS store is **not** in `export agent` zip by default. Offer explicit **“Export wallet secrets”** (already sensitive) or document **manual keychain backup** (platform-specific).
- **Restore:** Re-import keys or restore keychain backup; align `vaultId` with **same** `ELIZA_STATE_DIR` or document re-keying.
- **Reset agent:** Delete platform entries for this `vaultId` when user confirms full wipe (same as clearing config `env` today).

## Phased implementation (suggested)

1. **Contract + noop** — ship `PlatformSecureStore` interface and a **no-op / env-only** implementation; wire wallet resolution order behind a flag.
2. **macOS (Electrobun main)** — implement Keychain get/set/delete for `wallet.*` kinds; IPC from renderer/API child.
3. **Windows** — Credential Manager from packaged binary / main process.
4. **Linux** — libsecret + clear `unavailable` path.
5. **Default on** for new installs on supported desktops; **migrate** prompt for existing plaintext config.

## Testing

- **Unit:** mock store, resolution order, `vaultId` derivation (golden vectors for path normalization).
- **Integration:** optional macOS CI job or manual checklist; never commit real keys.
- **Security review:** ensure logs never print values; audit bridge IPC auth (loopback token, etc.).

## macOS Node implementation: stdin helper + `security` reads {#macos-keychain-cli-argv}

The **Node** backend (`packages/app-core/src/security/platform-secure-store-node.ts`, `MacOSKeychainPlatformSecureStore`) uses:

### Writes — `milady-keychain-store` (Security.framework)

A small **Swift** helper under `packages/app-core/native/macos/milady-keychain-store/` calls **SecItemAdd** after **SecItemDelete** for the same service/account. The secret is read from **stdin** (one line), matching the **Linux** `secret-tool store` stdin model — **not** on the helper’s argv.

**Build (repo dev / CI on macOS):**

```bash
cd packages/app-core/native/macos/milady-keychain-store && swift build -c release
```

The runtime looks for `.build/release/milady-keychain-store` next to the compiled `platform-secure-store-node` module (same validation as below), or set **`MILADY_MACOS_KEYCHAIN_HELPER`** to an **absolute** path. That path is **not** trusted blindly: it must `realpath` to an executable file named exactly `milady-keychain-store` whose path ends with either the SwiftPM layout (`…/milady-keychain-store/.build/release/milady-keychain-store`) or the packaged layout (`…/milady-dist/bin/milady-keychain-store`). Relative paths, NUL bytes, wrong basenames, and non-executables are rejected.

**Packaged desktop:** place the release-built helper at **`milady-dist/bin/milady-keychain-store`**. Electrobun’s embedded agent sets **`MILADY_MACOS_KEYCHAIN_HELPER`** automatically when that file exists (the resolved path satisfies the allowlist).

If the helper is missing, **set** returns an error (migrate / wallet write fails with a clear message).

### WHY this shape (stdin helper, committed Swift, path allowlist) {#why-keychain-helper-shape}

1. **Argv vs stdin for the secret — why stdin:** On Unix, **`security add-generic-password -w <password>`** passes the password as a **command-line argument**. Those arguments are visible to **`ps`**, process accounting, and some diagnostic tools for a short window. Wallet private keys are high-value; that exposure is unacceptable for writes. **`milady-keychain-store`** takes **only** `service` and `account` on argv (identifiers, not secrets) and reads the secret on **stdin**, matching the mental model of **Linux `secret-tool store`** (password on stdin).

2. **Why a small Swift binary (not only Node FFI):** Node/Bun do not ship a first-class, stable **Security.framework** binding in-tree. A **tiny executable** keeps the Keychain write path **reviewable** (`Sources/main.swift`), **buildable in CI** (`swift build`), and **shippable** next to the desktop bundle (`milady-dist/bin/`). **Why sources must live in-repo:** a black-box binary would be unreviewable; CI and auditors need to see **exactly** what touches **SecItemAdd** before merge.

3. **Why `MILADY_MACOS_KEYCHAIN_HELPER` is not a free-form path:** Any process that can set environment variables for the API child could otherwise point **`MILADY_MACOS_KEYCHAIN_HELPER`** at **another executable** that still receives the same **stdin** protocol — exfiltrating keys without replacing Milady’s code. **Why allowlist + `realpath` + executable + fixed basename:** we only run a helper under **known layouts** (SwiftPM release output or **`milady-dist/bin/`**), so “env override” means **relocating the official binary**, not **substituting an arbitrary program**.

4. **Why reads still use `security find-generic-password`:** The password is emitted on **stdout** of that process, not on argv; the remaining concern is **subprocess boundaries** and **logging**, not `ps` argv leakage. A future improvement is **in-process Security.framework** (or FFI) for reads as well — see **`docs/ROADMAP.md`** (*macOS Keychain reads / subprocess reduction*).

### Reads and deletes

- **Read:** `security find-generic-password … -w` — `-w` means “emit password on stdout”; argv carries only service/account identifiers.
- **Delete:** `security delete-generic-password` — no secret material on argv.

## Screenshot dev token (separate concern)

The Electrobun **loopback** screenshot server (`apps/app/electrobun/src/screenshot-dev-server.ts`) authenticates with **`Authorization: Bearer …` only**. Query-string tokens were **not** used by the Milady API proxy (`/api/dev/cursor-screenshot`); support for `?token=` was removed **because** it could leak into server logs, Referer, and browser history. See [Desktop local development](../apps/desktop-local-development.md#full-screen-png--get-apidevcursor-screenshot).

## Related

- [Wallet & Crypto — Security model](./wallet.md#security-model)
- [Coding swarms](./coding-swarms.md) — subprocess boundaries
- [Secrets Manager plugin](../plugin-registry/secrets-manager.md) — per-agent DB secrets (complementary)
