import { describe, expect, it } from "vitest";
import elements from "@/data/elements.json";
import exceptions from "@/data/exceptions.json";

const VALID_BLOCKS = new Set(["s", "p", "d", "f"]);
const VALID_GROUP_LABELS = new Set([
  "IA",
  "IIA",
  "IIIA",
  "IVA",
  "VA",
  "VIA",
  "VIIA",
  "VIIIA",
  "IIIB",
  "IVB",
  "VB",
  "VIB",
  "VIIB",
  "VIIIB",
  "IB",
  "IIB",
]);

describe("elements.json schema validation", () => {
  it("contains all 118 elements from Z=1 to Z=118 without duplicates", () => {
    expect(elements).toHaveLength(118);

    const atomicNumbers = elements.map((el) => el.z);
    const uniqueAtomicNumbers = new Set(atomicNumbers);

    expect(uniqueAtomicNumbers.size).toBe(118);
    expect(atomicNumbers).toEqual(
      Array.from({ length: 118 }, (_, index) => index + 1),
    );
  });

  it("has unique non-empty symbols and Indonesian names", () => {
    const symbols = elements.map((el) => el.symbol);
    expect(new Set(symbols).size).toBe(118);

    for (const el of elements) {
      expect(el.symbol.trim().length).toBeGreaterThan(0);
      expect(el.nameId.trim().length).toBeGreaterThan(0);
      expect(Number.isInteger(el.massNumber)).toBe(true);
      expect(el.massNumber).toBeGreaterThanOrEqual(el.z);
    }
  });

  it("has unique valid grid positions", () => {
    const positions = new Set<string>();

    for (const el of elements) {
      expect(Number.isInteger(el.gridRow)).toBe(true);
      expect(Number.isInteger(el.gridCol)).toBe(true);
      expect(el.gridCol).toBeGreaterThanOrEqual(1);
      expect(el.gridCol).toBeLessThanOrEqual(18);
      expect([1, 2, 3, 4, 5, 6, 7, 9, 10]).toContain(el.gridRow);

      const key = `${el.gridRow}:${el.gridCol}`;
      expect(positions.has(key)).toBe(false);
      positions.add(key);
    }

    expect(positions.size).toBe(118);
  });

  it("has valid periods, blocks, and group labels", () => {
    for (const el of elements) {
      expect(Number.isInteger(el.period)).toBe(true);
      expect(el.period).toBeGreaterThanOrEqual(1);
      expect(el.period).toBeLessThanOrEqual(7);
      expect(VALID_BLOCKS.has(el.block)).toBe(true);
      expect(VALID_GROUP_LABELS.has(el.groupLabel)).toBe(true);
    }
  });

  it("matches key reference elements from CONTENT_SPEC", () => {
    const byZ = new Map(elements.map((el) => [el.z, el]));

    expect(byZ.get(2)).toMatchObject({
      symbol: "He",
      nameId: "Helium",
      period: 1,
      groupLabel: "VIIIA",
      block: "s",
      gridRow: 1,
      gridCol: 18,
    });

    expect(byZ.get(11)).toMatchObject({
      symbol: "Na",
      nameId: "Natrium",
      period: 3,
      groupLabel: "IA",
      block: "s",
      gridRow: 3,
      gridCol: 1,
    });

    expect(byZ.get(17)).toMatchObject({
      symbol: "Cl",
      nameId: "Klorin",
      period: 3,
      groupLabel: "VIIA",
      block: "p",
      gridRow: 3,
      gridCol: 17,
    });

    expect(byZ.get(26)).toMatchObject({
      symbol: "Fe",
      nameId: "Besi",
      period: 4,
      groupLabel: "VIIIB",
      block: "d",
      gridRow: 4,
      gridCol: 8,
    });

    expect(byZ.get(118)).toMatchObject({
      symbol: "Og",
      nameId: "Oganeson",
      period: 7,
      groupLabel: "VIIIA",
      block: "p",
      gridRow: 7,
      gridCol: 18,
    });
  });
});

describe("exceptions.json schema validation", () => {
  it("contains required core exceptions Cr and Cu and valid advanced entries", () => {
    const byZ = new Map(elements.map((el) => [el.z, el]));
    const seen = new Set<number>();

    for (const entry of exceptions) {
      expect(seen.has(entry.z)).toBe(false);
      seen.add(entry.z);

      const element = byZ.get(entry.z);
      expect(element).toBeDefined();
      expect(entry.symbol).toBe(element?.symbol);
      expect(["core", "advanced"]).toContain(entry.mode);
      expect(Object.keys(entry.overrides).length).toBeGreaterThan(0);
    }

    const cr = exceptions.find((item) => item.z === 24);
    expect(cr).toEqual({
      z: 24,
      symbol: "Cr",
      mode: "core",
      overrides: { "4s": 1, "3d": 5 },
    });

    const cu = exceptions.find((item) => item.z === 29);
    expect(cu).toEqual({
      z: 29,
      symbol: "Cu",
      mode: "core",
      overrides: { "4s": 1, "3d": 10 },
    });

    const coreOnly = exceptions.filter((item) => item.mode === "core");
    expect(coreOnly).toHaveLength(2);

    const symbols = new Set(exceptions.map((item) => item.symbol));
    expect(symbols.has("Mo")).toBe(true);
    expect(symbols.has("Ag")).toBe(true);
    expect(symbols.has("Au")).toBe(true);
  });
});
