import { describe, expect, it } from "vitest";
import {
  CHARACTER_PRESETS,
  getPresetNameMap,
  getStylePresets,
  STYLE_PRESETS,
} from "./onboarding-presets";

describe("getStylePresets", () => {
  it("returns the STYLE_PRESETS array", () => {
    expect(getStylePresets()).toBe(STYLE_PRESETS);
  });

  it("returns a non-empty array", () => {
    expect(getStylePresets().length).toBeGreaterThan(0);
  });
});

describe("getPresetNameMap", () => {
  it("returns a name→catchphrase mapping for every STYLE_PRESETS entry", () => {
    const map = getPresetNameMap();
    expect(Object.keys(map).length).toBe(STYLE_PRESETS.length);
    for (const entry of STYLE_PRESETS) {
      expect(map[entry.name]).toBe(entry.catchphrase);
    }
  });

  it("keys match STYLE_PRESETS names exactly", () => {
    const map = getPresetNameMap();
    const expectedNames = STYLE_PRESETS.map((e) => e.name);
    expect(Object.keys(map).sort()).toEqual(expectedNames.sort());
  });
});

describe("CHARACTER_PRESETS", () => {
  it("exposes one legacy dashboard preset per style preset", () => {
    expect(CHARACTER_PRESETS).toHaveLength(STYLE_PRESETS.length);
  });

  it("derives legacy ids from preset catchphrases for dashboard callers", () => {
    for (const [index, preset] of STYLE_PRESETS.entries()) {
      expect(CHARACTER_PRESETS[index]).toMatchObject({
        id: preset.catchphrase,
        name: preset.name,
        description: preset.hint,
        catchphrase: preset.catchphrase,
      });
    }
  });
});
