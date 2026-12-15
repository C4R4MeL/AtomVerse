import { describe, expect, it } from "vitest";
import {
  buildAufbauConfiguration,
  countConfigurationElectrons,
  formatFullConfiguration,
  formatNobleGasConfiguration,
  getAtomConfiguration,
  getShellElectrons,
} from "@/lib/chemistry/configuration";

describe("electron configuration test vectors (CONTENT_SPEC section 4)", () => {
  it("computes neutral Na (Z=11) configuration and shells", () => {
    const config = getAtomConfiguration(11);

    expect(config).toEqual([
      { n: 1, l: 0, electrons: 2 },
      { n: 2, l: 0, electrons: 2 },
      { n: 2, l: 1, electrons: 6 },
      { n: 3, l: 0, electrons: 1 },
    ]);
    expect(formatFullConfiguration(config)).toBe("1s² 2s² 2p⁶ 3s¹");
    expect(formatNobleGasConfiguration(config)).toBe("[Ne] 3s¹");
    expect(getShellElectrons(config)).toEqual([2, 8, 1]);
  });

  it("computes neutral Cl (Z=17) configuration and shells", () => {
    const config = getAtomConfiguration(17);

    expect(formatFullConfiguration(config)).toBe("1s² 2s² 2p⁶ 3s² 3p⁵");
    expect(formatNobleGasConfiguration(config)).toBe("[Ne] 3s² 3p⁵");
    expect(getShellElectrons(config)).toEqual([2, 8, 7]);
  });

  it("computes neutral Fe (Z=26) and cation Fe3+ configurations", () => {
    const fe = getAtomConfiguration(26);
    expect(fe).toEqual([
      { n: 1, l: 0, electrons: 2 },
      { n: 2, l: 0, electrons: 2 },
      { n: 2, l: 1, electrons: 6 },
      { n: 3, l: 0, electrons: 2 },
      { n: 3, l: 1, electrons: 6 },
      { n: 3, l: 2, electrons: 6 },
      { n: 4, l: 0, electrons: 2 },
    ]);
    expect(formatNobleGasConfiguration(fe)).toBe("[Ar] 4s² 3d⁶");
    expect(getShellElectrons(fe)).toEqual([2, 8, 14, 2]);

    const fe3Plus = getAtomConfiguration(26, { charge: 3 });
    expect(formatNobleGasConfiguration(fe3Plus)).toBe("[Ar] 3d⁵");
    expect(getShellElectrons(fe3Plus)).toEqual([2, 8, 13]);
  });

  it("applies core Aufbau exceptions Cr (Z=24) and Cu (Z=29) by default", () => {
    const cr = getAtomConfiguration(24);
    expect(formatNobleGasConfiguration(cr)).toBe("[Ar] 4s¹ 3d⁵");
    expect(getShellElectrons(cr)).toEqual([2, 8, 13, 1]);

    const cu = getAtomConfiguration(29);
    expect(formatNobleGasConfiguration(cu)).toBe("[Ar] 4s¹ 3d¹⁰");
    expect(getShellElectrons(cu)).toEqual([2, 8, 18, 1]);
  });

  it("computes anion O2- and isoelectronic cations K+ and Mg2+", () => {
    const o2Minus = getAtomConfiguration(8, { charge: -2 });
    expect(formatFullConfiguration(o2Minus)).toBe("1s² 2s² 2p⁶");
    expect(getShellElectrons(o2Minus)).toEqual([2, 8]);

    const kPlus = getAtomConfiguration(19, { charge: 1 });
    expect(kPlus).toEqual(getAtomConfiguration(18));
    expect(formatNobleGasConfiguration(kPlus, { allowExactCore: true })).toBe(
      "[Ar]",
    );
    expect(getShellElectrons(kPlus)).toEqual([2, 8, 8]);

    const mg2Plus = getAtomConfiguration(12, { charge: 2 });
    expect(mg2Plus).toEqual(getAtomConfiguration(10));
    expect(
      formatNobleGasConfiguration(mg2Plus, { allowExactCore: true }),
    ).toBe("[Ne]");
    expect(getShellElectrons(mg2Plus)).toEqual([2, 8]);
  });

  it("computes neutral He (Z=2) configuration and shells", () => {
    const he = getAtomConfiguration(2);

    expect(he).toEqual([{ n: 1, l: 0, electrons: 2 }]);
    expect(formatFullConfiguration(he)).toBe("1s²");
    expect(formatNobleGasConfiguration(he)).toBe("1s²");
    expect(getShellElectrons(he)).toEqual([2]);
  });
});

describe("transition metal ions and halide anion", () => {
  it("removes 4s electrons before 3d for transition metal cations", () => {
    expect(
      formatNobleGasConfiguration(getAtomConfiguration(26, { charge: 2 })),
    ).toBe("[Ar] 3d⁶");
    expect(
      formatNobleGasConfiguration(getAtomConfiguration(24, { charge: 3 })),
    ).toBe("[Ar] 3d³");
    expect(
      formatNobleGasConfiguration(getAtomConfiguration(29, { charge: 1 })),
    ).toBe("[Ar] 3d¹⁰");
    expect(
      formatNobleGasConfiguration(getAtomConfiguration(29, { charge: 2 })),
    ).toBe("[Ar] 3d⁹");
    expect(
      formatNobleGasConfiguration(getAtomConfiguration(30, { charge: 2 })),
    ).toBe("[Ar] 3d¹⁰");
    expect(
      formatNobleGasConfiguration(getAtomConfiguration(25, { charge: 2 })),
    ).toBe("[Ar] 3d⁵");
  });

  it("computes Cl- (Z=17, charge=-1) matching neutral Ar configuration", () => {
    const clMinus = getAtomConfiguration(17, { charge: -1 });
    expect(clMinus).toEqual(getAtomConfiguration(18));
    expect(formatNobleGasConfiguration(clMinus)).toBe("[Ne] 3s² 3p⁶");
  });
});

describe("exception modes (core vs advanced)", () => {
  it("keeps pure Aufbau for non-core exceptions in default mode and applies them in advanced mode", () => {
    const moDefault = getAtomConfiguration(42);
    expect(formatNobleGasConfiguration(moDefault)).toBe("[Kr] 5s² 4d⁴");

    const moAdvanced = getAtomConfiguration(42, { exceptionMode: "advanced" });
    expect(formatNobleGasConfiguration(moAdvanced)).toBe("[Kr] 5s¹ 4d⁵");

    const pdAdvanced = getAtomConfiguration(46, { exceptionMode: "advanced" });
    expect(formatNobleGasConfiguration(pdAdvanced)).toBe("[Kr] 4d¹⁰");
    expect(getShellElectrons(pdAdvanced)).toEqual([2, 8, 18, 18]);

    const agAdvanced = getAtomConfiguration(47, { exceptionMode: "advanced" });
    expect(formatNobleGasConfiguration(agAdvanced)).toBe("[Kr] 5s¹ 4d¹⁰");
  });

  it("handles cation removal from advanced exceptions by removing largest n then largest l", () => {
    const agPlus = getAtomConfiguration(47, {
      charge: 1,
      exceptionMode: "advanced",
    });
    expect(formatNobleGasConfiguration(agPlus)).toBe("[Kr] 4d¹⁰");
  });
});

describe("configuration invariants and boundary guards", () => {
  it("always satisfies electron count = Z - charge across all 118 elements", () => {
    const charges = [-2, -1, 0, 1, 2, 3];

    for (let z = 1; z <= 118; z += 1) {
      for (const charge of charges) {
        const expectedElectrons = z - charge;
        if (expectedElectrons < 0 || expectedElectrons > 118) {
          continue;
        }

        const config = getAtomConfiguration(z, { charge });
        const total = countConfigurationElectrons(config);
        const shellTotal = getShellElectrons(config).reduce(
          (sum, count) => sum + count,
          0,
        );

        expect(total).toBe(expectedElectrons);
        expect(shellTotal).toBe(expectedElectrons);

        // Configuration subshells are strictly sorted by (n, l) with positive counts
        for (let i = 0; i < config.length; i += 1) {
          expect(config[i].electrons).toBeGreaterThan(0);
          if (i > 0) {
            const prev = config[i - 1];
            const curr = config[i];
            expect(
              curr.n > prev.n || (curr.n === prev.n && curr.l > prev.l),
            ).toBe(true);
          }
        }
      }
    }
  });

  it("builds pure Aufbau configurations for 0 to 118 electrons", () => {
    expect(buildAufbauConfiguration(0)).toEqual([]);
    expect(getShellElectrons([])).toEqual([]);
    expect(formatFullConfiguration([])).toBe("");
    expect(countConfigurationElectrons(buildAufbauConfiguration(118))).toBe(118);
  });

  it("throws on out-of-range atomic numbers or impossible charges", () => {
    expect(() => getAtomConfiguration(0)).toThrow();
    expect(() => getAtomConfiguration(119)).toThrow();
    expect(() => getAtomConfiguration(1, { charge: 2 })).toThrow();
    expect(() => getAtomConfiguration(118, { charge: -1 })).toThrow();
  });
});
