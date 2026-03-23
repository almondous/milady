# `milady-keychain-store`

Small **macOS** executable used by **`platform-secure-store-node`** to write **generic Keychain passwords** without putting the secret on **`security`**’s **argv**.

## WHY this exists

- **`security add-generic-password -w <password>`** passes the password as a **command-line argument**. That is visible to **`ps`** — bad for **wallet private keys**.
- This helper takes **`service`** and **`account`** on argv (identifiers only) and reads **one UTF-8 line** from **stdin**, then calls **Security.framework** (**`SecItemDelete`** then **`SecItemAdd`**).

## Build

```bash
cd packages/app-core/native/macos/milady-keychain-store
swift build -c release
# binary: .build/release/milady-keychain-store
```

**CI / release:** the Electrobun workflow builds this on macOS and ships it under **`milady-dist/bin/`**.

## Full design + threat model

See **`docs/guides/platform-secure-store.md`** (section *macOS Node implementation* and *WHY this shape*), **`docs/cli/environment.md`** (`MILADY_MACOS_KEYCHAIN_HELPER`), and comments in **`Sources/main.swift`**.
