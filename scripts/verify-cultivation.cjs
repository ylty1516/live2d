const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const sourcePath = path.join(root, "src", "renderer", "cultivation.ts");
const source = `${fs.readFileSync(sourcePath, "utf8")}
export const __verifyCultivation = {
  AREA_LEVELS,
  EQUIPMENT_SLOTS,
  EQUIPMENT_BAG_LIMIT,
  buildAreaEquipmentPool,
  getAreaEquipmentByQuality,
  rollEquipmentDrop,
  createInitialState,
  trimEquipmentBag
};
`;

const output = ts.transpileModule(source, {
  compilerOptions: {
    module: ts.ModuleKind.CommonJS,
    target: ts.ScriptTarget.ES2020
  }
}).outputText;

const sandbox = {
  module: { exports: {} },
  exports: {},
  console,
  localStorage: {
    getItem: () => null,
    setItem: () => undefined
  },
  window: {},
  document: {},
  Date,
  Math,
  performance: { now: () => 0 }
};
sandbox.exports = sandbox.module.exports;
vm.runInNewContext(output, sandbox, { filename: "cultivation.verify.cjs" });

const {
  AREA_LEVELS,
  EQUIPMENT_SLOTS,
  EQUIPMENT_BAG_LIMIT,
  buildAreaEquipmentPool,
  getAreaEquipmentByQuality,
  rollEquipmentDrop,
  createInitialState,
  trimEquipmentBag
} = sandbox.module.exports.__verifyCultivation;

const failures = [];

for (const level of AREA_LEVELS) {
  const pool = buildAreaEquipmentPool(level);
  if (pool.length !== EQUIPMENT_SLOTS.length * 1000) {
    failures.push(`Lv.${level} equipment total expected ${EQUIPMENT_SLOTS.length * 1000}, got ${pool.length}`);
  }

  for (const slot of EQUIPMENT_SLOTS) {
    const items = pool.filter((item) => item.slot === slot.id);
    if (items.length !== 1000) {
      failures.push(`Lv.${level} ${slot.id} expected 1000 items, got ${items.length}`);
    }

    for (const quality of ["epic", "mythic"]) {
      const highQualityItems = items.filter((item) => item.quality === quality);
      const uniqueNames = new Set(highQualityItems.map((item) => item.name));
      const uniqueStats = new Set(highQualityItems.map((item) => `${item.attackBonus}:${item.maxHpBonus}`));
      if (uniqueNames.size !== highQualityItems.length) {
        failures.push(`Lv.${level} ${slot.id} ${quality} has duplicate names`);
      }
      if (uniqueStats.size !== highQualityItems.length) {
        failures.push(`Lv.${level} ${slot.id} ${quality} has duplicate stats`);
      }
    }
  }

  for (const quality of ["common", "fine", "superior", "epic", "mythic"]) {
    const group = getAreaEquipmentByQuality(level, quality);
    if (group.some((item) => item.quality !== quality)) {
      failures.push(`Lv.${level} ${quality} quality cache contains mismatched items`);
    }
  }
}

const state = createInitialState();
state.equipmentBag = buildAreaEquipmentPool(100).slice(0, 900).map((template, index) => ({
  ...template,
  instanceId: `${template.templateId}-${index}`,
  acquiredAt: index
}));

for (const slot of ["weapon", "hat", "robe", "accessory", "boots", "relic"]) {
  const item = state.equipmentBag.find((entry) => entry.slot === slot);
  if (item) {
    state.equipped[slot] = item.instanceId;
  }
}

const equippedBefore = new Set(Object.values(state.equipped).filter(Boolean));
const removedCount = trimEquipmentBag(state);
const missingEquipped = [...equippedBefore].filter((id) => !state.equipmentBag.some((item) => item.instanceId === id));
if (removedCount !== 900 - EQUIPMENT_BAG_LIMIT) {
  failures.push(`Equipment bag trim removed ${removedCount}, expected ${900 - EQUIPMENT_BAG_LIMIT}`);
}
if (state.equipmentBag.length !== EQUIPMENT_BAG_LIMIT) {
  failures.push(`Equipment bag trim expected ${EQUIPMENT_BAG_LIMIT}, got ${state.equipmentBag.length}`);
}
if (missingEquipped.length > 0) {
  failures.push(`Equipment bag trim removed equipped items: ${missingEquipped.join(", ")}`);
}

let sampledDrops = 0;
for (let index = 0; index < 1000; index += 1) {
  if (rollEquipmentDrop(100, index % 5 === 0, 2)) {
    sampledDrops += 1;
  }
}
if (sampledDrops <= 0) {
  failures.push("Equipment drop sampling produced no drops");
}

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log(`Cultivation verification passed: ${AREA_LEVELS.length} areas, ${EQUIPMENT_SLOTS.length} slots, ${sampledDrops}/1000 sampled drops.`);
