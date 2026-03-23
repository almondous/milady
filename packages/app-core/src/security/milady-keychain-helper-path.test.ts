import {
  chmodSync,
  mkdirSync,
  mkdtempSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { describe, expect, it } from "vitest";

import {
  isAllowlistedMiladyKeychainHelperRealPath,
  isMiladyDistBundledKeychainHelperLayout,
  isSpmReleaseKeychainHelperLayout,
  resolveTrustedMiladyKeychainHelperExecutable,
  validatedEnvMiladyKeychainHelperPath,
} from "./milady-keychain-helper-path";

describe("milady-keychain-helper-path", () => {
  it("detects SwiftPM release layout", () => {
    const p = path.join(
      "/work",
      "milady-keychain-store",
      ".build",
      "release",
      "milady-keychain-store",
    );
    expect(isSpmReleaseKeychainHelperLayout(p)).toBe(true);
    expect(isAllowlistedMiladyKeychainHelperRealPath(p)).toBe(true);
  });

  it("detects milady-dist bundle layout", () => {
    const p = path.join(
      "/Apps",
      "Milady.app",
      "milady-dist",
      "bin",
      "milady-keychain-store",
    );
    expect(isMiladyDistBundledKeychainHelperLayout(p)).toBe(true);
    expect(isAllowlistedMiladyKeychainHelperRealPath(p)).toBe(true);
  });

  it("rejects arbitrary paths with correct basename", () => {
    expect(
      isAllowlistedMiladyKeychainHelperRealPath(
        path.join("/tmp", "milady-keychain-store"),
      ),
    ).toBe(false);
  });

  it("validatedEnvMiladyKeychainHelperPath rejects relative paths", () => {
    expect(
      validatedEnvMiladyKeychainHelperPath(
        "milady-dist/bin/milady-keychain-store",
      ),
    ).toBe(null);
  });

  it("validatedEnvMiladyKeychainHelperPath rejects NUL", () => {
    expect(validatedEnvMiladyKeychainHelperPath("/x\0/y")).toBe(null);
  });

  const describeExecutable =
    process.platform === "win32" ? describe.skip : describe;

  describeExecutable(
    "resolveTrustedMiladyKeychainHelperExecutable (filesystem)",
    () => {
      it("accepts milady-dist/bin when file is executable", () => {
        const tmpRoot = mkdtempSync(path.join(tmpdir(), "milady-kc-"));
        const exe = path.join(
          tmpRoot,
          "milady-dist",
          "bin",
          "milady-keychain-store",
        );
        mkdirSync(path.dirname(exe), { recursive: true });
        writeFileSync(exe, "#!/bin/sh\nexit 0\n");
        chmodSync(exe, 0o755);
        const resolved = resolveTrustedMiladyKeychainHelperExecutable(exe);
        expect(resolved).toBe(realpathSync(exe));
      });

      it("rejects wrong basename inside milady-dist/bin", () => {
        const tmpRoot = mkdtempSync(path.join(tmpdir(), "milady-kc-"));
        const exe = path.join(tmpRoot, "milady-dist", "bin", "evil-helper");
        mkdirSync(path.dirname(exe), { recursive: true });
        writeFileSync(exe, "#!/bin/sh\nexit 0\n");
        chmodSync(exe, 0o755);
        expect(resolveTrustedMiladyKeychainHelperExecutable(exe)).toBe(null);
      });

      it("rejects non-executable file in allowed layout", () => {
        const tmpRoot = mkdtempSync(path.join(tmpdir(), "milady-kc-"));
        const exe = path.join(
          tmpRoot,
          "milady-dist",
          "bin",
          "milady-keychain-store",
        );
        mkdirSync(path.dirname(exe), { recursive: true });
        writeFileSync(exe, "not executable\n");
        chmodSync(exe, 0o644);
        expect(resolveTrustedMiladyKeychainHelperExecutable(exe)).toBe(null);
      });
    },
  );
});
