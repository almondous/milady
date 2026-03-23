/**
 * Validates paths to the `milady-keychain-store` helper before `spawn`.
 *
 * ## Threat model
 * Anyone who can set **`MILADY_MACOS_KEYCHAIN_HELPER`** for the Milady API process could otherwise
 * point it at **any** program. Our **`macKeychainStoreWithStdin`** protocol is intentionally simple
 * (one UTF-8 line = secret), so a malicious helper could **log or forward** that line.
 *
 * ## Mitigations (WHYs)
 * - **Absolute path + no NUL:** blocks trivial injection and ambiguous relative resolution.
 * - **`realpathSync`:** symlink chains must resolve to a path we still classify as ours.
 * - **Basename `milady-keychain-store`:** cannot repoint to `/usr/bin/curl` etc. under an allowlisted *directory* alone.
 * - **Directory allowlist:** only **SwiftPM** `…/milady-keychain-store/.build/release/…` or **`milady-dist/bin/`**
 *   — i.e. “official” dev build or packaged layout, not `~/bin` or `/tmp`.
 * - **`X_OK` + regular file:** must be an executable file, not a directory or non-executable payload.
 */
import {
  accessSync,
  constants as fsConstants,
  realpathSync,
  statSync,
} from "node:fs";
import path from "node:path";

const HELPER_BASENAME = "milady-keychain-store";

function pathSegments(p: string): string[] {
  return p.split(path.sep).filter(Boolean);
}

/**
 * **Why** this pattern: local **`swift build -c release`** output is always under the package’s
 * **`.build/release/`** tree; attackers cannot satisfy it without placing a binary inside that
 * project layout (or symlinking into it — still constrained by `realpath` + basename).
 */
export function isSpmReleaseKeychainHelperLayout(realPath: string): boolean {
  const parts = pathSegments(realPath);
  const n = parts.length;
  if (n < 4) return false;
  return (
    parts[n - 1] === HELPER_BASENAME &&
    parts[n - 2] === "release" &&
    parts[n - 3] === ".build" &&
    parts[n - 4] === HELPER_BASENAME
  );
}

/**
 * **Why** `milady-dist` segment: Electrobun release pipeline copies the helper next to app resources
 * under that directory; the embedded agent sets **`MILADY_MACOS_KEYCHAIN_HELPER`** there. The segment
 * is a stable, reviewable convention — not “any path inside `.app`”.
 */
export function isMiladyDistBundledKeychainHelperLayout(
  realPath: string,
): boolean {
  const parts = pathSegments(realPath);
  const n = parts.length;
  if (n < 3) return false;
  return (
    parts[n - 1] === HELPER_BASENAME &&
    parts[n - 2] === "bin" &&
    parts[n - 3] === "milady-dist"
  );
}

export function isAllowlistedMiladyKeychainHelperRealPath(
  realPath: string,
): boolean {
  return (
    isSpmReleaseKeychainHelperLayout(realPath) ||
    isMiladyDistBundledKeychainHelperLayout(realPath)
  );
}

/**
 * Returns the canonical executable path, or `null` if missing / wrong type / not executable /
 * wrong basename / not allowlisted.
 */
export function resolveTrustedMiladyKeychainHelperExecutable(
  candidatePath: string,
): string | null {
  try {
    const real = realpathSync(candidatePath);
    if (path.basename(real) !== HELPER_BASENAME) return null;
    if (!isAllowlistedMiladyKeychainHelperRealPath(real)) return null;
    const st = statSync(real);
    if (!st.isFile()) return null;
    accessSync(real, fsConstants.X_OK);
    return real;
  } catch {
    return null;
  }
}

/**
 * Validates `MILADY_MACOS_KEYCHAIN_HELPER`: must be absolute, no NULs, and pass
 * {@link resolveTrustedMiladyKeychainHelperExecutable}.
 */
export function validatedEnvMiladyKeychainHelperPath(
  raw: string,
): string | null {
  const trimmed = raw.trim();
  if (!trimmed || trimmed.includes("\0")) return null;
  if (!path.isAbsolute(trimmed)) return null;
  const resolved = path.resolve(trimmed);
  return resolveTrustedMiladyKeychainHelperExecutable(resolved);
}
