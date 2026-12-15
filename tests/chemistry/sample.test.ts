import { describe, expect, it } from "vitest";

describe("AtomVerse setup check", () => {
  it("runs Vitest with TypeScript strict mode", () => {
    const atomicNumber: number = 11;
    const electronsNeutral: number = atomicNumber;

    expect(electronsNeutral).toBe(11);
  });
});
