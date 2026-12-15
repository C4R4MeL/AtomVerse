import elementsData from "@/data/elements.json";
import exceptionsData from "@/data/exceptions.json";

export type OrbitalL = 0 | 1 | 2 | 3;

export interface Subshell {
  n: number;
  l: OrbitalL;
  electrons: number;
}

/** Electron configuration sorted by principal quantum number n, then azimuthal l. */
export type Configuration = Subshell[];

export type ExceptionMode = "core" | "advanced";

export interface AtomConfigOptions {
  charge?: number;
  exceptionMode?: ExceptionMode;
}

export interface NobleGasFormatOptions {
  allowExactCore?: boolean;
}

interface ElementRecord {
  z: number;
  symbol: string;
  nameId: string;
  massNumber: number;
  period: number;
  groupLabel: string;
  block: string;
  gridRow: number;
  gridCol: number;
}

interface ExceptionRecord {
  z: number;
  symbol: string;
  mode: ExceptionMode;
  overrides: Record<string, number>;
}

const ORBITAL_LETTERS = ["s", "p", "d", "f"] as const;
const SUPERSCRIPT_DIGITS = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"] as const;

const AUFBAU_SEQUENCE: ReadonlyArray<{ n: number; l: OrbitalL; capacity: number }> = [
  { n: 1, l: 0, capacity: 2 },
  { n: 2, l: 0, capacity: 2 },
  { n: 2, l: 1, capacity: 6 },
  { n: 3, l: 0, capacity: 2 },
  { n: 3, l: 1, capacity: 6 },
  { n: 4, l: 0, capacity: 2 },
  { n: 3, l: 2, capacity: 10 },
  { n: 4, l: 1, capacity: 6 },
  { n: 5, l: 0, capacity: 2 },
  { n: 4, l: 2, capacity: 10 },
  { n: 5, l: 1, capacity: 6 },
  { n: 6, l: 0, capacity: 2 },
  { n: 4, l: 3, capacity: 14 },
  { n: 5, l: 2, capacity: 10 },
  { n: 6, l: 1, capacity: 6 },
  { n: 7, l: 0, capacity: 2 },
  { n: 5, l: 3, capacity: 14 },
  { n: 6, l: 2, capacity: 10 },
  { n: 7, l: 1, capacity: 6 },
];

const MAX_SUPPORTED_ELECTRONS = 118;

const NOBLE_GAS_CORES = [
  { symbol: "Rn", electrons: 86 },
  { symbol: "Xe", electrons: 54 },
  { symbol: "Kr", electrons: 36 },
  { symbol: "Ar", electrons: 18 },
  { symbol: "Ne", electrons: 10 },
  { symbol: "He", electrons: 2 },
] as const;

const ELEMENTS_BY_Z = new Map<number, ElementRecord>(
  elementsData.map((el) => [el.z, el]),
);

const EXCEPTIONS_BY_Z = new Map<number, ExceptionRecord>(
  exceptionsData.map((ex) => [
    ex.z,
    {
      z: ex.z,
      symbol: ex.symbol,
      mode: ex.mode === "core" ? "core" : "advanced",
      overrides: Object.fromEntries(
        Object.entries(ex.overrides).filter(
          (entry): entry is [string, number] => typeof entry[1] === "number",
        ),
      ),
    },
  ]),
);

const AUFBAU_INDEX_BY_KEY = new Map<string, number>(
  AUFBAU_SEQUENCE.map((item, idx) => [`${item.n}${ORBITAL_LETTERS[item.l]}`, idx]),
);

function subshellKey(n: number, l: OrbitalL): string {
  return `${n}${ORBITAL_LETTERS[l]}`;
}

function parseSubshellKey(key: string): { n: number; l: OrbitalL } {
  const match = key.match(/^(\d+)([spdf])$/);
  if (!match) {
    throw new Error(`Invalid subshell key: ${key}`);
  }
  const n = Number(match[1]);
  const l = ORBITAL_LETTERS.indexOf(match[2] as (typeof ORBITAL_LETTERS)[number]) as OrbitalL;
  return { n, l };
}

function sortByNL(subshells: Subshell[]): Configuration {
  return [...subshells]
    .filter((item) => item.electrons > 0)
    .sort((a, b) => (a.n !== b.n ? a.n - b.n : a.l - b.l));
}

function toSuperscript(value: number): string {
  return String(value)
    .split("")
    .map((digit) => SUPERSCRIPT_DIGITS[Number(digit)] ?? digit)
    .join("");
}

function formatSubshellList(subshells: Subshell[]): string {
  // TODO(REVIEW-KIMIA): Confirm whether display notation in SMA textbooks
  // always uses Aufbau order (e.g. "4s² 3d⁶") rather than shell order ("3d⁶ 4s²").
  const ordered = [...subshells].sort((a, b) => {
    const idxA = AUFBAU_INDEX_BY_KEY.get(subshellKey(a.n, a.l)) ?? Number.MAX_SAFE_INTEGER;
    const idxB = AUFBAU_INDEX_BY_KEY.get(subshellKey(b.n, b.l)) ?? Number.MAX_SAFE_INTEGER;
    return idxA - idxB;
  });

  return ordered
    .map((item) => `${item.n}${ORBITAL_LETTERS[item.l]}${toSuperscript(item.electrons)}`)
    .join(" ");
}

/** Build a pure Aufbau ground-state configuration for a given electron count. */
export function buildAufbauConfiguration(electrons: number): Configuration {
  if (!Number.isInteger(electrons) || electrons < 0 || electrons > MAX_SUPPORTED_ELECTRONS) {
    throw new RangeError(
      `Electron count must be an integer between 0 and ${MAX_SUPPORTED_ELECTRONS}, received ${electrons}.`,
    );
  }

  let remaining = electrons;
  const subshells: Subshell[] = [];

  for (const item of AUFBAU_SEQUENCE) {
    if (remaining <= 0) break;
    const count = Math.min(item.capacity, remaining);
    subshells.push({ n: item.n, l: item.l, electrons: count });
    remaining -= count;
  }

  return sortByNL(subshells);
}

/** Return the total number of electrons in a configuration. */
export function countConfigurationElectrons(config: Configuration): number {
  return config.reduce((sum, item) => sum + item.electrons, 0);
}

/**
 * Compute the electron configuration for an atom or ion (Z = 1..118).
 * - Neutral: Aufbau + exceptions ("core" applies Cr/Cu; "advanced" applies all).
 * - Cation (charge > 0): removes electrons from largest n first, then largest l.
 * - Anion (charge < 0): fills Z + |charge| electrons following Aufbau.
 */
export function getAtomConfiguration(
  z: number,
  options: AtomConfigOptions = {},
): Configuration {
  if (!Number.isInteger(z) || !ELEMENTS_BY_Z.has(z)) {
    throw new RangeError(`Atomic number Z must be an integer between 1 and 118, received ${z}.`);
  }

  const charge = options.charge ?? 0;
  const exceptionMode = options.exceptionMode ?? "core";

  if (!Number.isInteger(charge)) {
    throw new RangeError(`Ion charge must be an integer, received ${charge}.`);
  }

  const targetElectrons = z - charge;
  if (targetElectrons < 0 || targetElectrons > MAX_SUPPORTED_ELECTRONS) {
    throw new RangeError(
      `Resulting electron count (Z - charge = ${targetElectrons}) must be between 0 and ${MAX_SUPPORTED_ELECTRONS}.`,
    );
  }

  if (charge < 0) {
    return buildAufbauConfiguration(targetElectrons);
  }

  const map = new Map<string, Subshell>();
  for (const subshell of buildAufbauConfiguration(z)) {
    map.set(subshellKey(subshell.n, subshell.l), { ...subshell });
  }

  const exception = EXCEPTIONS_BY_Z.get(z);
  const shouldApplyException =
    exception !== undefined &&
    (exception.mode === "core" || exceptionMode === "advanced");

  if (shouldApplyException) {
    for (const [key, electrons] of Object.entries(exception.overrides)) {
      const { n, l } = parseSubshellKey(key);
      if (electrons <= 0) {
        map.delete(key);
      } else {
        map.set(key, { n, l, electrons });
      }
    }
  }

  let toRemove = charge;
  while (toRemove > 0) {
    const occupied = sortByNL([...map.values()]);
    // Highest n first, then highest l (last item when sorted ascending by n, l).
    const outermost = occupied[occupied.length - 1];
    if (!outermost) break;

    const removeCount = Math.min(toRemove, outermost.electrons);
    const key = subshellKey(outermost.n, outermost.l);
    const nextElectrons = outermost.electrons - removeCount;

    if (nextElectrons <= 0) {
      map.delete(key);
    } else {
      map.set(key, { ...outermost, electrons: nextElectrons });
    }
    toRemove -= removeCount;
  }

  return sortByNL([...map.values()]);
}

/** Aggregate electron counts per principal shell (n = 1..maxN). */
export function getShellElectrons(config: Configuration): number[] {
  if (config.length === 0) return [];

  const maxN = config.reduce((max, item) => Math.max(max, item.n), 0);
  const shells = Array.from({ length: maxN }, () => 0);

  for (const item of config) {
    shells[item.n - 1] += item.electrons;
  }

  return shells;
}

/** Format a configuration in full notation with Unicode superscripts. */
export function formatFullConfiguration(config: Configuration): string {
  if (config.length === 0) return "";
  return formatSubshellList(config);
}

/** Format a configuration using noble-gas shorthand when applicable. */
export function formatNobleGasConfiguration(
  config: Configuration,
  options: NobleGasFormatOptions = {},
): string {
  if (config.length === 0) return "";

  const allowExactCore = options.allowExactCore ?? false;
  const totalElectrons = countConfigurationElectrons(config);
  const configMap = new Map(
    config.map((item) => [subshellKey(item.n, item.l), item.electrons]),
  );

  for (const core of NOBLE_GAS_CORES) {
    const matchesTotal = allowExactCore
      ? totalElectrons >= core.electrons
      : totalElectrons > core.electrons;
    if (!matchesTotal) continue;

    const coreConfig = buildAufbauConfiguration(core.electrons);
    const containsCore = coreConfig.every(
      (sub) => configMap.get(subshellKey(sub.n, sub.l)) === sub.electrons,
    );
    if (!containsCore) continue;

    const coreKeys = new Set(coreConfig.map((sub) => subshellKey(sub.n, sub.l)));
    const remainder = config.filter(
      (sub) => !coreKeys.has(subshellKey(sub.n, sub.l)),
    );

    if (remainder.length === 0) {
      return `[${core.symbol}]`;
    }
    return `[${core.symbol}] ${formatSubshellList(remainder)}`;
  }

  return formatFullConfiguration(config);
}
