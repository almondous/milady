/**
 * Validates paths to the `milady-keychain-store` helper before exec.
 *
 * **Why:** `MILADY_MACOS_KEYCHAIN_HELPER` must not accept an arbitrary executable path:
 * whoever controls that env var could otherwise substitute a binary that receives wallet
 * material on stdin. We require an absolute path, realpath resolution, a regular executable
 * file named exactly `milady-keychain-store`, and a path under known layouts (SwiftPM release
 * output or packaged `milady-dist/bin/`).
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

/** …/milady-keychain-store/.build/release/milady-keychain-store */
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

/** …/milady-dist/bin/milady-keychain-store (e.g. Electrobun bundle) */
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
