import fs from "node:fs";
import path from "node:path";
import { INDONESIAN_ELEMENT_NAMES } from "./data/indonesian-names.mjs";

const ROOT = path.resolve(import.meta.dirname, "..");
const SOURCE_PATH = path.join(ROOT, "scripts/sources/pubchem-periodictable.json");
const ELEMENTS_OUT_PATH = path.join(ROOT, "src/data/elements.json");
const EXCEPTIONS_OUT_PATH = path.join(ROOT, "src/data/exceptions.json");

const AUFBAU_ORDER = [
  ["1s", 2],
  ["2s", 2],
  ["2p", 6],
  ["3s", 2],
  ["3p", 6],
  ["4s", 2],
  ["3d", 10],
  ["4p", 6],
  ["5s", 2],
  ["4d", 10],
  ["5p", 6],
  ["6s", 2],
  ["4f", 14],
  ["5d", 10],
  ["6p", 6],
  ["7s", 2],
  ["5f", 14],
  ["6d", 10],
  ["7p", 6],
];

const NOBLE_GAS_CORES = {
  He: [["1s", 2]],
  Ne: [
    ["1s", 2],
    ["2s", 2],
    ["2p", 6],
  ],
  Ar: [
    ["1s", 2],
    ["2s", 2],
    ["2p", 6],
    ["3s", 2],
    ["3p", 6],
  ],
  Kr: [
    ["1s", 2],
    ["2s", 2],
    ["2p", 6],
    ["3s", 2],
    ["3p", 6],
    ["4s", 2],
    ["3d", 10],
    ["4p", 6],
  ],
  Xe: [
    ["1s", 2],
    ["2s", 2],
    ["2p", 6],
    ["3s", 2],
    ["3p", 6],
    ["4s", 2],
    ["3d", 10],
    ["4p", 6],
    ["5s", 2],
    ["4d", 10],
    ["5p", 6],
  ],
  Rn: [
    ["1s", 2],
    ["2s", 2],
    ["2p", 6],
    ["3s", 2],
    ["3p", 6],
    ["4s", 2],
    ["3d", 10],
    ["4p", 6],
    ["5s", 2],
    ["4d", 10],
    ["5p", 6],
    ["6s", 2],
    ["4f", 14],
    ["5d", 10],
    ["6p", 6],
  ],
};

const CORE_EXCEPTION_ATOMIC_NUMBERS = new Set([24, 29]);

/**
 * Compute 18-column grid coordinates from periodic table structure rules.
 * Rows 9 and 10 hold the separated lanthanide (57-71) and actinide (89-103) rows.
 */
function computeGridPosition(z) {
  if (z === 1) return { gridRow: 1, gridCol: 1 };
  if (z === 2) return { gridRow: 1, gridCol: 18 };
  if (z <= 4) return { gridRow: 2, gridCol: z - 2 };
  if (z <= 10) return { gridRow: 2, gridCol: z + 8 };
  if (z <= 12) return { gridRow: 3, gridCol: z - 10 };
  if (z <= 18) return { gridRow: 3, gridCol: z };
  if (z <= 36) return { gridRow: 4, gridCol: z - 18 };
  if (z <= 54) return { gridRow: 5, gridCol: z - 36 };
  if (z <= 56) return { gridRow: 6, gridCol: z - 54 };
  if (z <= 71) return { gridRow: 9, gridCol: z - 54 };
  if (z <= 86) return { gridRow: 6, gridCol: z - 68 };
  if (z <= 88) return { gridRow: 7, gridCol: z - 86 };
  if (z <= 103) return { gridRow: 10, gridCol: z - 86 };
  return { gridRow: 7, gridCol: z - 100 };
}

function computePeriod(gridRow) {
  if (gridRow === 9) return 6;
  if (gridRow === 10) return 7;
  return gridRow;
}

function computeBlock(z, gridRow, gridCol) {
  if (z === 2) return "s";
  // TODO(REVIEW-KIMIA): Confirm whether La (57), Lu (71), Ac (89), and Lr (103)
  // should all carry block "f" for the separated f-block rows in SMA tables.
  if (gridRow >= 9) return "f";
  if (gridCol <= 2) return "s";
  if (gridCol <= 12) return "d";
  return "p";
}

function computeGroupLabel(z, block, gridCol) {
  if (z === 2) return "VIIIA";
  if (block === "f") return "IIIB";

  const groupLabelsByCol = {
    1: "IA",
    2: "IIA",
    3: "IIIB",
    4: "IVB",
    5: "VB",
    6: "VIB",
    7: "VIIB",
    8: "VIIIB",
    9: "VIIIB",
    10: "VIIIB",
    11: "IB",
    12: "IIB",
    13: "IIIA",
    14: "IVA",
    15: "VA",
    16: "VIA",
    17: "VIIA",
    18: "VIIIA",
  };

  return groupLabelsByCol[gridCol];
}

function buildAufbauSubshells(electrons) {
  const result = {};
  let remaining = electrons;
  for (const [subshell, capacity] of AUFBAU_ORDER) {
    if (remaining <= 0) break;
    const count = Math.min(capacity, remaining);
    result[subshell] = count;
    remaining -= count;
  }
  return result;
}

function parsePubChemConfig(rawConfig) {
  const cleaned = rawConfig.replace(/\(predicted\)/g, "").trim();
  const result = {};

  const coreMatch = cleaned.match(/^\[([A-Za-z]+)\]/);
  if (coreMatch) {
    const coreSubshells = NOBLE_GAS_CORES[coreMatch[1]];
    if (!coreSubshells) {
      throw new Error(`Unknown noble gas core: ${coreMatch[1]}`);
    }
    for (const [subshell, count] of coreSubshells) {
      result[subshell] = count;
    }
  }

  const valencePart = cleaned.replace(/^\[[A-Za-z]+\]/, "").trim();
  for (const token of valencePart.split(/\s+/).filter(Boolean)) {
    const match = token.match(/^(\d[spdf])(\d+)$/);
    if (!match) {
      throw new Error(`Unexpected subshell token "${token}" in "${rawConfig}"`);
    }
    result[match[1]] = Number(match[2]);
  }

  return result;
}

function main() {
  const raw = JSON.parse(fs.readFileSync(SOURCE_PATH, "utf8"));
  const columns = raw.Table.Columns.Column;
  const colIndex = Object.fromEntries(columns.map((name, idx) => [name, idx]));

  const elements = [];
  const exceptions = [];

  for (const row of raw.Table.Row) {
    const cells = row.Cell;
    const z = Number(cells[colIndex.AtomicNumber]);
    const symbol = cells[colIndex.Symbol];
    const atomicWeight = Number(cells[colIndex.AtomicWeight]);
    const electronConfig = cells[colIndex.ElectronConfiguration];
    const nameId = INDONESIAN_ELEMENT_NAMES[z];

    if (!nameId) {
      throw new Error(`Missing Indonesian name for Z=${z} (${symbol})`);
    }

    const { gridRow, gridCol } = computeGridPosition(z);
    const period = computePeriod(gridRow);
    const block = computeBlock(z, gridRow, gridCol);
    const groupLabel = computeGroupLabel(z, block, gridCol);

    // TODO(REVIEW-KIMIA): Verify massNumber derived by rounding PubChem AtomicWeight
    // against most-abundant isotopes taught in class (e.g. Cu-63 vs rounded 64, Br-79/81 vs 80).
    const massNumber = Math.round(atomicWeight);

    elements.push({
      z,
      symbol,
      nameId,
      massNumber,
      period,
      groupLabel,
      block,
      gridRow,
      gridCol,
    });

    const aufbau = buildAufbauSubshells(z);
    const observed = parsePubChemConfig(electronConfig);
    const allSubshells = new Set([
      ...Object.keys(aufbau),
      ...Object.keys(observed),
    ]);

    const overrides = {};
    for (const subshell of allSubshells) {
      const expectedCount = aufbau[subshell] ?? 0;
      const actualCount = observed[subshell] ?? 0;
      if (expectedCount !== actualCount) {
        overrides[subshell] = actualCount;
      }
    }

    if (Object.keys(overrides).length > 0) {
      exceptions.push({
        z,
        symbol,
        mode: CORE_EXCEPTION_ATOMIC_NUMBERS.has(z) ? "core" : "advanced",
        overrides,
      });
    }
  }

  elements.sort((a, b) => a.z - b.z);
  exceptions.sort((a, b) => a.z - b.z);

  fs.mkdirSync(path.dirname(ELEMENTS_OUT_PATH), { recursive: true });
  fs.writeFileSync(
    ELEMENTS_OUT_PATH,
    `${JSON.stringify(elements, null, 2)}\n`,
    "utf8",
  );
  fs.writeFileSync(
    EXCEPTIONS_OUT_PATH,
    `${JSON.stringify(exceptions, null, 2)}\n`,
    "utf8",
  );

  console.log(
    `Generated ${elements.length} elements and ${exceptions.length} exceptions.`,
  );
}

main();
