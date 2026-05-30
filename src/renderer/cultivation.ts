export const AREA_LEVELS = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100] as const;
export const AREA_COUNT = AREA_LEVELS.length;
export const EVENTS_PER_AREA = 200;
const CAVE_BOSS_INTERVAL = 5;
const SAVE_KEY = "chibi-blue-mage-cultivation-v1";
const UI_SAVE_KEY = "chibi-blue-mage-cultivation-ui-v2";
const DAY_MS = 24 * 60 * 60 * 1000;
const REST_MS = 45 * 60 * 1000;
const GOLD_REVIVE_MIN = 100;
const LOG_ENTRY_LIMIT = 60;
const COMPACT_LOG_ENTRY_COUNT = 4;
const ONLINE_REWARD_MAX_TICK_MS = 60 * 1000;

export type ItemId =
  | "smallPotion"
  | "mediumPotion"
  | "largePotion"
  | "springDew"
  | "reviveFeather"
  | "travelCharm"
  | "aegisCharm"
  | "treasureCompass"
  | "attackScroll"
  | "battleManual"
  | "lifeCrystal"
  | "heartRelic";

type ShopCategoryId = "supplies" | "charms" | "growth";

type ShopItem = {
  id: ItemId;
  category: ShopCategoryId;
  name: string;
  price: number;
  description: string;
};

type ShopCategory = {
  id: ShopCategoryId;
  label: string;
  description: string;
};

type EquipmentSlot = "weapon" | "hat" | "robe" | "accessory" | "boots" | "relic";
type EquipmentQuality = "common" | "fine" | "superior" | "epic" | "mythic";
type DangerRank = "S" | "A" | "B" | "C" | "D";

type EquipmentTemplate = {
  templateId: string;
  areaLevel: number;
  slot: EquipmentSlot;
  quality: EquipmentQuality;
  name: string;
  attackBonus: number;
  maxHpBonus: number;
};

type EquipmentItem = EquipmentTemplate & {
  instanceId: string;
  acquiredAt: number;
};

type EquipmentStats = {
  attack: number;
  maxHp: number;
};

type ShopMode = "buy" | "sell";
type BagView = "items" | "equipment";
type GuideTarget = "title" | "stats" | "checkIn" | "explore" | "area" | "shop" | "bag" | "log";
type SurfaceId = "panel" | "shop" | "bag" | "log" | "guide";

type GuideStep = {
  title: string;
  body: string;
  target: GuideTarget;
};

type OnlineReward = {
  minutes: number;
  gold: number;
  exp: number;
  itemId: ItemId | null;
};

type SurfacePosition = {
  x: number;
  y: number;
};

type CultivationUiState = {
  positions: Partial<Record<SurfaceId, SurfacePosition>>;
};

type SurfaceDragState = {
  surface: SurfaceId;
  element: HTMLElement;
  pointerId: number;
  startX: number;
  startY: number;
  origin: SurfacePosition;
};

type AdventureArea = {
  level: number;
  name: string;
};

type AdventureEvent = {
  id: string;
  areaLevel: number;
  caveLayer: number;
  isCombat: boolean;
  isBoss: boolean;
  bossName: string | null;
  title: string;
  description: string;
  hpDelta: number;
  expDelta: number;
  goldDelta: number;
  attackDelta: number;
  maxHpDelta: number;
  itemId: ItemId | null;
};

type CultivationState = {
  version: 1;
  level: number;
  exp: number;
  gold: number;
  hp: number;
  maxHp: number;
  attack: number;
  inventory: Record<ItemId, number>;
  equipmentBag: EquipmentItem[];
  equipped: Record<EquipmentSlot, string | null>;
  selectedAreaLevel: number;
  activeAreaLevel: number | null;
  areaRemaining: number;
  checkedInDate: string | null;
  checkInStreak: number;
  onlineRewardDate: string | null;
  onlineRewardMs: number;
  onlineRewardLastSeenAt: number | null;
  onlineRewardClaimedMinutes: number[];
  deathUntil: number | null;
  totalExplores: number;
  shopUnlockedAfterBoss: boolean;
  activeDangerRank: DangerRank | null;
  guideCompleted: boolean;
  log: string[];
};

type CultivationCallbacks = {
  speak(text: string, duration?: number): void;
  notify(title: string, body: string): void;
  react?(reaction: "hit"): void;
  syncWindowLayout?(expanded: boolean): void;
};

type ButtonSpec = {
  label: string;
  action: () => void;
  disabled?: boolean;
};

type CultivationDialog = "shop" | "bag" | "log" | null;

export type CultivationDebugState = {
  areaCount: number;
  eventsPerArea: number;
  totalEvents: number;
  visible: boolean;
  dialog: CultivationDialog;
  state: CultivationState;
};

const AREA_NAMES = [
  "晨露溪谷",
  "星砂林径",
  "蓝潮浅滩",
  "月镜灯塔",
  "雪萤书库",
  "雾银浮岛",
  "霜羽冰原",
  "秘泉遗迹",
  "岚晶回廊",
  "天穹王座",
  "终末星海"
];

const EVENT_ACTIONS = [
  "遇见",
  "发现",
  "穿过",
  "破解",
  "调查",
  "守护",
  "追踪",
  "采集",
  "交换",
  "净化",
  "躲开",
  "唤醒",
  "记录",
  "修复",
  "挑战",
  "聆听",
  "封印",
  "借阅",
  "辨认",
  "试炼"
];

const EVENT_OBJECTS = [
  "水晶史莱姆",
  "古旧魔导书",
  "会发光的泉眼",
  "迷路的小精灵",
  "潮湿的符文门",
  "失控的水环",
  "藏金币的贝壳",
  "沉睡的石像",
  "漂浮的地图碎片",
  "低语的蓝蘑菇"
];

const EVENT_MOODS = [
  "风里有微弱的魔力回声。",
  "她把帽檐压低，谨慎地前进。",
  "法杖顶端的蓝晶轻轻闪了一下。",
  "这件事看起来小，但很考验判断。",
  "空气像刚下过雨一样清凉。",
  "脚边的水纹忽然绕成了小小法阵。",
  "书页自己翻动，像在提示什么。",
  "远处传来很轻的铃声。",
  "雾气散开后露出一条窄路。",
  "她认真记下了这次遭遇。"
];

const BOSS_GOLD_MULTIPLIER = 2.15;
const BOSS_EXP_MULTIPLIER = 1.85;

const BOSS_EQUIPMENT_DROP_BONUS: Partial<Record<EquipmentQuality, number>> = {
  superior: 0.0018,
  epic: 0.00035,
  mythic: 0.00004
};

const ONLINE_REWARDS: OnlineReward[] = [
  { minutes: 5, gold: 10, exp: 20, itemId: null },
  { minutes: 15, gold: 20, exp: 40, itemId: null },
  { minutes: 30, gold: 30, exp: 60, itemId: null },
  { minutes: 60, gold: 40, exp: 80, itemId: "mediumPotion" }
];

const DANGER_CONFIG: Record<DangerRank, {
  label: string;
  difficultyMultiplier: number;
  rewardMultiplier: number;
  description: string;
}> = {
  S: { label: "S", difficultyMultiplier: 2, rewardMultiplier: 2, description: "极危" },
  A: { label: "A", difficultyMultiplier: 1.3, rewardMultiplier: 1.3, description: "高危" },
  B: { label: "B", difficultyMultiplier: 1, rewardMultiplier: 1, description: "标准" },
  C: { label: "C", difficultyMultiplier: 0.9, rewardMultiplier: 1, description: "偏稳" },
  D: { label: "D", difficultyMultiplier: 0.7, rewardMultiplier: 1, description: "低危" }
};

const DANGER_ROLL_TABLE: DangerRank[] = ["D", "D", "D", "C", "C", "C", "B", "B", "A", "S"];
const DANGER_SUPPLY_PRICE_MULTIPLIER: Record<DangerRank, number> = {
  S: 1.32,
  A: 1.16,
  B: 1,
  C: 0.94,
  D: 0.86
};
const DANGER_EQUIPMENT_SELL_MULTIPLIER: Record<DangerRank, number> = {
  S: 1.18,
  A: 1.09,
  B: 1,
  C: 0.96,
  D: 0.9
};

const BOSS_NAMES = [
  "裂冠裁决者",
  "黑潮断誓王",
  "无光深渊主",
  "铁幕噬魂者",
  "血月镇门兽",
  "终钟收割官",
  "灰烬审判庭",
  "沉默剥夺者",
  "逆星暴君",
  "骸晶吞噬者",
  "寒狱执刑官",
  "永夜压城者",
  "断翼征服王",
  "霜喉饥渊",
  "坠星灭灯者",
  "赤锚屠港主",
  "幽冕绞刑者",
  "白骨铸钟师",
  "噩梦税吏",
  "裂海黑棺",
  "残响夺心者",
  "蓝焰审讯官",
  "蚀日铁侯",
  "深井缄默者",
  "万锁囚王",
  "碎冠吞塔者",
  "雾葬祭司",
  "凛冬债主",
  "黑碑守墓人",
  "逆潮断航者",
  "空洞祈罚者",
  "沉星绞盘",
  "渊底点名官",
  "铁肺号哭者",
  "闭月剥光者",
  "荒钟领主",
  "终末试炼官",
  "霜甲迫近者",
  "灰雾征收者",
  "碎梦验尸官",
  "深蓝刑架",
  "赤目禁军长",
  "噬灯巡夜王",
  "断层压迫者",
  "无赦誓约兽",
  "寒潮篡位者",
  "黑脉碾骨者",
  "暮色缝尸匠",
  "沉默加冕者",
  "绝境司钟",
  "暗礁拖拽王",
  "蓝骨剃刀",
  "哀嚎边境主",
  "坠冠判罪者",
  "雾锁屠书记",
  "深潮债务官",
  "裂魂钟摆",
  "冷焰抄名者",
  "铁雨君侯",
  "白夜噬梦者",
  "无眠镇压者",
  "断祷黑圣徒",
  "凝视收束者",
  "墓潮统领",
  "窒息王座",
  "碎星拷问官",
  "黑潮掌刑者",
  "虚冠亡令使",
  "霜牙压境兽",
  "沉海封口者",
  "逆光断罪王",
  "裂隙勒令官",
  "灰烬勒索者",
  "冥钟催缴者",
  "铁幕终席",
  "深寒灭愿者",
  "黑雪押送官",
  "蓝焰断头台",
  "枯月窃名者",
  "坠渊执照官",
  "寂静拆骨师",
  "赤潮封港兽",
  "终夜验罪官",
  "暗星剥皮者",
  "无归门卫长",
  "寒渊点灯官",
  "黑棺搬运者",
  "断梦督军",
  "噬愿审理者",
  "铁链教皇",
  "沉星看守",
  "败光吞咽者",
  "灰冠处刑王",
  "雾喉拘魂者",
  "蓝晶压城主",
  "裂月记债人",
  "霜雾无赦者",
  "黑潮终审官",
  "空王断首者",
  "深渊收尾人"
] as const;

const SHOP_CATEGORIES: ShopCategory[] = [
  {
    id: "supplies",
    label: "补给",
    description: "恢复生命、解除休养，适合深入洞窟前准备。"
  },
  {
    id: "charms",
    label: "护符",
    description: "下一次探险生效的消耗道具，降低风险或提高收益。"
  },
  {
    id: "growth",
    label: "成长",
    description: "购买后立即永久提升角色属性。"
  }
];

const SHOP_ITEMS: ShopItem[] = [
  {
    id: "smallPotion",
    category: "supplies",
    name: "小回复药",
    price: 45,
    description: "恢复 35 点生命。"
  },
  {
    id: "mediumPotion",
    category: "supplies",
    name: "中回复药",
    price: 82,
    description: "恢复 65 点生命。"
  },
  {
    id: "largePotion",
    category: "supplies",
    name: "大回复药",
    price: 135,
    description: "恢复 110 点生命。"
  },
  {
    id: "springDew",
    category: "supplies",
    name: "泉露瓶",
    price: 240,
    description: "恢复全部生命。"
  },
  {
    id: "reviveFeather",
    category: "supplies",
    name: "醒梦羽",
    price: 320,
    description: "休养中立即复苏，并恢复一半生命。"
  },
  {
    id: "travelCharm",
    category: "charms",
    name: "探险护符",
    price: 90,
    description: "下一次受伤时伤害降至 45%。"
  },
  {
    id: "aegisCharm",
    category: "charms",
    name: "蓝盾护符",
    price: 180,
    description: "下一次受伤时伤害降至 25%。"
  },
  {
    id: "treasureCompass",
    category: "charms",
    name: "寻宝罗盘",
    price: 160,
    description: "下一次探险金币收益提高 50%。"
  },
  {
    id: "attackScroll",
    category: "growth",
    name: "水刃卷轴",
    price: 180,
    description: "永久攻击 +2。"
  },
  {
    id: "battleManual",
    category: "growth",
    name: "潮汐战术书",
    price: 460,
    description: "永久攻击 +5。"
  },
  {
    id: "lifeCrystal",
    category: "growth",
    name: "蓝心晶",
    price: 220,
    description: "永久生命上限 +12。"
  },
  {
    id: "heartRelic",
    category: "growth",
    name: "深海心核",
    price: 520,
    description: "永久生命上限 +32。"
  }
];

const EQUIPMENT_SLOTS: Array<{
  id: EquipmentSlot;
  label: string;
  itemNames: string[];
  attackRatio: number;
  maxHpRatio: number;
}> = [
  { id: "weapon", label: "武器", itemNames: ["星砂杖", "潮汐杖", "冰晶杖", "月纹杖"], attackRatio: 1.45, maxHpRatio: 0.25 },
  { id: "hat", label: "帽子", itemNames: ["尖顶帽", "星纱帽", "蓝晶冠", "雾羽帽"], attackRatio: 0.42, maxHpRatio: 1.05 },
  { id: "robe", label: "法袍", itemNames: ["水纹袍", "夜蓝袍", "霜铃袍", "秘银袍"], attackRatio: 0.32, maxHpRatio: 1.45 },
  { id: "accessory", label: "饰品", itemNames: ["护符", "胸针", "耳坠", "缎带"], attackRatio: 0.82, maxHpRatio: 0.78 },
  { id: "boots", label: "靴子", itemNames: ["轻羽靴", "踏浪靴", "星尘靴", "霜步靴"], attackRatio: 0.62, maxHpRatio: 0.92 },
  { id: "relic", label: "法器", itemNames: ["水晶球", "星盘", "魔导书", "蓝焰灯"], attackRatio: 1.08, maxHpRatio: 0.56 }
];

const EQUIPMENT_QUALITY_ORDER: EquipmentQuality[] = ["common", "fine", "superior", "epic", "mythic"];

const EQUIPMENT_QUALITY_CONFIG: Record<EquipmentQuality, {
  label: string;
  count: number;
  power: number;
  dropChance: number;
  sellBase: number;
  className: string;
}> = {
  common: { label: "普通", count: 58, power: 1, dropChance: 0.115, sellBase: 5, className: "quality-common" },
  fine: { label: "优良", count: 25, power: 1.45, dropChance: 0.028, sellBase: 18, className: "quality-fine" },
  superior: { label: "精品", count: 12, power: 2.1, dropChance: 0.0055, sellBase: 58, className: "quality-superior" },
  epic: { label: "史诗", count: 4, power: 3.2, dropChance: 0.0008, sellBase: 220, className: "quality-epic" },
  mythic: { label: "神话", count: 1, power: 5, dropChance: 0.00006, sellBase: 980, className: "quality-mythic" }
};

const EQUIPMENT_THEMES = [
  "晨露",
  "星砂",
  "蓝潮",
  "月镜",
  "雪萤",
  "雾银",
  "霜羽",
  "秘泉",
  "岚晶",
  "天穹",
  "终末",
  "碧灯",
  "潮声",
  "星核",
  "冰铃",
  "水纹",
  "远辉",
  "晶枝",
  "幽蓝",
  "晓霜"
];

const EQUIPMENT_MARKS = [
  "护心",
  "追影",
  "回响",
  "凝霜",
  "净潮",
  "启星",
  "听雨",
  "折光",
  "眠月",
  "守灯",
  "逐浪",
  "隐雾",
  "鸣晶",
  "微澜",
  "引雷",
  "归航",
  "流火",
  "醒梦",
  "织雪",
  "刻羽"
];

const EQUIPMENT_POOL_CACHE = new Map<number, EquipmentTemplate[]>();

const GUIDE_STEPS: GuideStep[] = [
  {
    title: "欢迎",
    target: "title",
    body: "养成系统是长期成长玩法。每天签到、探索洞窟、积累少量资源，并在打怪时获取装备，是变强的主要路线。"
  },
  {
    title: "每日签到",
    target: "checkIn",
    body: "每日签到会给少量金币和经验。当天签到后，这个按钮会变成在线时长奖励，在线 5、15、30、60 分钟可以依次领取更丰厚的奖励；当天在线奖励总计不超过 100 金币和 200 经验，60 分钟奖励还会给一瓶中回复药。"
  },
  {
    title: "角色状态",
    target: "stats",
    body: "这里显示等级、经验、金币、生命、攻击和探险次数。装备带来的生命上限和攻击加成会计入当前显示数值。"
  },
  {
    title: "探索洞窟",
    target: "explore",
    body: "点击探索会推进一层洞窟。Lv.1 洞窟共有 5 层，Lv.10 洞窟共有 10 层，后续区域按等级继续增加层数，完成一轮后才能自由切换到其他区域。"
  },
  {
    title: "每五层 Boss",
    target: "explore",
    body: "洞窟每 5 层必定进入 Boss 战。Boss 伤害会沿当前区域和洞窟深度的难度曲线继续增长，但击败 Boss 时金币收益会略高，精品、史诗、神话等高品质装备的掉落率也会小幅提高。"
  },
  {
    title: "难度递增",
    target: "area",
    body: "洞窟越深、区域等级越高，怪物造成的伤害越高。高等级区域更危险，探索前最好确认生命和补给。"
  },
  {
    title: "生命与休养",
    target: "stats",
    body: "生命归零后会进入 45 分钟休养，暂时不能继续探索。休养中可以选择清空全部金币立即复活，也可以消耗醒梦羽复活；如果不选择，休养结束会自动恢复行动。"
  },
  {
    title: "金币与经验",
    target: "stats",
    body: "当前版本金币和经验获取较慢，不能只靠刷资源硬堆成长。装备掉落、装备选择和出售多余装备会更重要。"
  },
  {
    title: "商店购买",
    target: "shop",
    body: "商店分为补给、护符和成长。进入洞窟后商店会暂时关闭，必须在每次 Boss 战结束后才能补给、购买或出售。"
  },
  {
    title: "背包道具",
    target: "bag",
    body: "背包可以查看道具和装备。药水类道具可主动使用，护符类道具会自动触发，成长类道具购买后已直接生效。"
  },
  {
    title: "装备系统",
    target: "bag",
    body: "装备共有 6 个部位：武器、帽子、法袍、饰品、靴子和法器。每件装备只能装到对应部位，同部位会互相替换。"
  },
  {
    title: "装备掉落",
    target: "explore",
    body: "装备只能在探险中的打怪环节掉落。采集、发现、恢复等非战斗事件不会掉装备。"
  },
  {
    title: "品质与稀有度",
    target: "bag",
    body: "装备品质依次为普通、优良、精品、史诗、神话。每个等级洞窟的每个部位都有 100 件不同装备，高品质数量更少，掉率也大幅降低。"
  },
  {
    title: "装备出售",
    target: "shop",
    body: "商店的出售页可以卖掉未装备的装备。低品质装备价格很低，高品质装备价格更高，正在穿戴的装备需要先卸下。"
  }
];

export const AREAS: AdventureArea[] = AREA_LEVELS.map((level, index) => ({
  level,
  name: AREA_NAMES[index]
}));

function getTodayKey(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function makeInventory(): Record<ItemId, number> {
  return {
    smallPotion: 1,
    mediumPotion: 0,
    largePotion: 0,
    springDew: 0,
    reviveFeather: 0,
    travelCharm: 0,
    aegisCharm: 0,
    treasureCompass: 0,
    attackScroll: 0,
    battleManual: 0,
    lifeCrystal: 0,
    heartRelic: 0
  };
}

function makeEquipped(): Record<EquipmentSlot, string | null> {
  return EQUIPMENT_SLOTS.reduce<Record<EquipmentSlot, string | null>>((slots, slot) => {
    slots[slot.id] = null;
    return slots;
  }, {
    weapon: null,
    hat: null,
    robe: null,
    accessory: null,
    boots: null,
    relic: null
  });
}

function createInitialState(): CultivationState {
  return {
    version: 1,
    level: 1,
    exp: 0,
    gold: 80,
    hp: 120,
    maxHp: 120,
    attack: 12,
    inventory: makeInventory(),
    equipmentBag: [],
    equipped: makeEquipped(),
    selectedAreaLevel: 1,
    activeAreaLevel: null,
    areaRemaining: 0,
    checkedInDate: null,
    checkInStreak: 0,
    onlineRewardDate: null,
    onlineRewardMs: 0,
    onlineRewardLastSeenAt: null,
    onlineRewardClaimedMinutes: [],
    deathUntil: null,
    totalExplores: 0,
    shopUnlockedAfterBoss: true,
    activeDangerRank: null,
    guideCompleted: false,
    log: ["养成系统已启动。"]
  };
}

function normalizeState(raw: unknown): CultivationState {
  const fallback = createInitialState();
  if (!raw || typeof raw !== "object") {
    return fallback;
  }

  const data = raw as Partial<CultivationState>;
  const inventory = { ...makeInventory(), ...(data.inventory ?? {}) };
  const equipmentBag = Array.isArray(data.equipmentBag)
    ? data.equipmentBag.map(normalizeEquipmentItem).filter((item): item is EquipmentItem => Boolean(item))
    : fallback.equipmentBag;
  const equipmentIds = new Set(equipmentBag.map((item) => item.instanceId));
  const equipped = makeEquipped();
  const rawEquipped = data.equipped && typeof data.equipped === "object"
    ? data.equipped as Partial<Record<EquipmentSlot, string | null>>
    : {};
  for (const slot of EQUIPMENT_SLOTS) {
    const instanceId = rawEquipped[slot.id];
    const item = typeof instanceId === "string" ? equipmentBag.find((entry) => entry.instanceId === instanceId) : null;
    equipped[slot.id] = item && item.slot === slot.id && equipmentIds.has(item.instanceId) ? item.instanceId : null;
  }

  return {
    version: 1,
    level: clampInt(data.level, 1, 999, fallback.level),
    exp: clampInt(data.exp, 0, 99999999, fallback.exp),
    gold: clampInt(data.gold, 0, 99999999, fallback.gold),
    hp: clampInt(data.hp, 0, 999999, fallback.hp),
    maxHp: clampInt(data.maxHp, 1, 999999, fallback.maxHp),
    attack: clampInt(data.attack, 1, 999999, fallback.attack),
    inventory,
    equipmentBag,
    equipped,
    selectedAreaLevel: normalizeAreaLevel(data.selectedAreaLevel, fallback.selectedAreaLevel),
    activeAreaLevel: typeof data.activeAreaLevel === "number"
      ? normalizeAreaLevel(data.activeAreaLevel, fallback.selectedAreaLevel)
      : null,
    areaRemaining: clampInt(
      data.areaRemaining,
      0,
      getCaveLayerCount(typeof data.activeAreaLevel === "number" ? data.activeAreaLevel : data.selectedAreaLevel ?? fallback.selectedAreaLevel),
      fallback.areaRemaining
    ),
    checkedInDate: typeof data.checkedInDate === "string" ? data.checkedInDate : null,
    checkInStreak: clampInt(data.checkInStreak, 0, 9999, fallback.checkInStreak),
    onlineRewardDate: typeof data.onlineRewardDate === "string" ? data.onlineRewardDate : null,
    onlineRewardMs: clampInt(data.onlineRewardMs, 0, DAY_MS, fallback.onlineRewardMs),
    onlineRewardLastSeenAt: typeof data.onlineRewardLastSeenAt === "number" ? data.onlineRewardLastSeenAt : null,
    onlineRewardClaimedMinutes: Array.isArray(data.onlineRewardClaimedMinutes)
      ? data.onlineRewardClaimedMinutes
        .filter((minutes): minutes is number => typeof minutes === "number" && ONLINE_REWARDS.some((reward) => reward.minutes === minutes))
        .filter((minutes, index, list) => list.indexOf(minutes) === index)
      : fallback.onlineRewardClaimedMinutes,
    deathUntil: typeof data.deathUntil === "number" ? data.deathUntil : null,
    totalExplores: clampInt(data.totalExplores, 0, 99999999, fallback.totalExplores),
    shopUnlockedAfterBoss: typeof data.shopUnlockedAfterBoss === "boolean"
      ? data.shopUnlockedAfterBoss
      : !(typeof data.activeAreaLevel === "number" && (data.areaRemaining ?? 0) > 0),
    activeDangerRank: normalizeDangerRank(data.activeDangerRank),
    guideCompleted: typeof data.guideCompleted === "boolean" ? data.guideCompleted : fallback.guideCompleted,
    log: Array.isArray(data.log)
      ? data.log.slice(0, LOG_ENTRY_LIMIT).filter((line) => typeof line === "string")
      : fallback.log
  };
}

function clampInt(value: unknown, min: number, max: number, fallback: number): number {
  if (!Number.isFinite(value)) {
    return fallback;
  }
  return Math.max(min, Math.min(max, Math.floor(value as number)));
}

function normalizeAreaLevel(value: unknown, fallback: number): number {
  if (!Number.isFinite(value)) {
    return fallback;
  }

  const numericValue = Math.floor(value as number);
  let normalized: number = AREA_LEVELS[0];
  for (const level of AREA_LEVELS) {
    if (level <= numericValue) {
      normalized = level;
    }
  }
  return normalized;
}

function normalizeEquipmentSlot(value: unknown): EquipmentSlot | null {
  return EQUIPMENT_SLOTS.some((slot) => slot.id === value) ? value as EquipmentSlot : null;
}

function normalizeEquipmentQuality(value: unknown): EquipmentQuality | null {
  return EQUIPMENT_QUALITY_ORDER.includes(value as EquipmentQuality) ? value as EquipmentQuality : null;
}

function normalizeDangerRank(value: unknown): DangerRank | null {
  return typeof value === "string" && value in DANGER_CONFIG ? value as DangerRank : null;
}

function normalizeEquipmentItem(raw: unknown): EquipmentItem | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const data = raw as Partial<EquipmentItem>;
  const slot = normalizeEquipmentSlot(data.slot);
  const quality = normalizeEquipmentQuality(data.quality);
  if (!slot || !quality || typeof data.instanceId !== "string" || typeof data.name !== "string") {
    return null;
  }

  return {
    templateId: typeof data.templateId === "string" ? data.templateId : data.instanceId,
    instanceId: data.instanceId,
    areaLevel: normalizeAreaLevel(data.areaLevel, AREA_LEVELS[0]),
    slot,
    quality,
    name: data.name,
    attackBonus: clampInt(data.attackBonus, 0, 999999, 0),
    maxHpBonus: clampInt(data.maxHpBonus, 0, 999999, 0),
    acquiredAt: clampInt(data.acquiredAt, 0, Number.MAX_SAFE_INTEGER, Date.now())
  };
}

function loadState(): CultivationState {
  try {
    return normalizeState(JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null"));
  } catch {
    return createInitialState();
  }
}

function saveState(state: CultivationState): void {
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}

function normalizeSurfacePosition(value: unknown): SurfacePosition | null {
  if (!value || typeof value !== "object") {
    return null;
  }

  const data = value as Partial<SurfacePosition>;
  if (!Number.isFinite(data.x) || !Number.isFinite(data.y)) {
    return null;
  }

  return {
    x: Math.floor(data.x as number),
    y: Math.floor(data.y as number)
  };
}

function loadUiState(): CultivationUiState {
  try {
    const raw = JSON.parse(localStorage.getItem(UI_SAVE_KEY) ?? "null");
    if (!raw || typeof raw !== "object") {
      return { positions: {} };
    }

    const positions: CultivationUiState["positions"] = {};
    const rawPositions = (raw as Partial<CultivationUiState>).positions;
    if (rawPositions && typeof rawPositions === "object") {
      for (const surface of ["panel", "shop", "bag", "log", "guide"] as SurfaceId[]) {
        const position = normalizeSurfacePosition(rawPositions[surface]);
        if (position) {
          positions[surface] = position;
        }
      }
    }
    return { positions };
  } catch {
    return { positions: {} };
  }
}

function saveUiState(uiState: CultivationUiState): void {
  localStorage.setItem(UI_SAVE_KEY, JSON.stringify(uiState));
}

function expToNext(level: number): number {
  return 90 + level * 35 + Math.floor(level ** 1.35 * 12);
}

function getLevelMaxHpGain(level: number): number {
  if (level <= 10) {
    return 5 + Math.floor(level / 5);
  }
  if (level <= 30) {
    return 7 + Math.floor(level / 10);
  }
  return 10 + Math.floor(level / 5);
}

function getLevelAttackGain(level: number): number {
  return 2 + Math.floor(level / 12);
}

function addLog(state: CultivationState, line: string): void {
  state.log = [line, ...state.log].slice(0, LOG_ENTRY_LIMIT);
}

function addExp(state: CultivationState, amount: number): string[] {
  const messages: string[] = [];
  state.exp += Math.max(0, Math.floor(amount));

  while (state.exp >= expToNext(state.level)) {
    state.exp -= expToNext(state.level);
    state.level += 1;
    state.maxHp += getLevelMaxHpGain(state.level);
    state.attack += getLevelAttackGain(state.level);
    state.hp = getEffectiveMaxHp(state);
    messages.push(`升级到 Lv.${state.level}，生命和攻击提升。`);
  }

  return messages;
}

function resetOnlineRewardsForToday(state: CultivationState, today = getTodayKey()): void {
  if (state.onlineRewardDate === today) {
    return;
  }

  state.onlineRewardDate = today;
  state.onlineRewardMs = 0;
  state.onlineRewardLastSeenAt = null;
  state.onlineRewardClaimedMinutes = [];
}

function tickOnlineRewardTime(state: CultivationState): void {
  const today = getTodayKey();
  resetOnlineRewardsForToday(state, today);
  if (state.checkedInDate !== today) {
    state.onlineRewardLastSeenAt = null;
    return;
  }

  const now = Date.now();
  if (state.onlineRewardLastSeenAt) {
    const elapsed = Math.max(0, Math.min(ONLINE_REWARD_MAX_TICK_MS, now - state.onlineRewardLastSeenAt));
    state.onlineRewardMs = Math.min(DAY_MS, state.onlineRewardMs + elapsed);
  }
  state.onlineRewardLastSeenAt = now;
}

function getOnlineRewardStatus(state: CultivationState): {
  elapsedMinutes: number;
  nextReward: OnlineReward | null;
  readyReward: OnlineReward | null;
} {
  const claimed = new Set(state.onlineRewardClaimedMinutes);
  const elapsedMinutes = Math.floor(state.onlineRewardMs / 60000);
  const nextReward = ONLINE_REWARDS.find((reward) => !claimed.has(reward.minutes)) ?? null;
  const readyReward = nextReward && elapsedMinutes >= nextReward.minutes ? nextReward : null;
  return { elapsedMinutes, nextReward, readyReward };
}

function getArea(level: number): AdventureArea {
  const normalizedLevel = normalizeAreaLevel(level, AREA_LEVELS[0]);
  return AREAS.find((area) => area.level === normalizedLevel) ?? AREAS[0];
}

function getAreaIndex(level: number): number {
  return Math.max(0, AREAS.findIndex((area) => area.level === normalizeAreaLevel(level, AREA_LEVELS[0])));
}

function getEquipmentSlotLabel(slotId: EquipmentSlot): string {
  return EQUIPMENT_SLOTS.find((slot) => slot.id === slotId)?.label ?? slotId;
}

function getEquipmentQualityLabel(quality: EquipmentQuality): string {
  return EQUIPMENT_QUALITY_CONFIG[quality].label;
}

function getEquipmentQualityClass(quality: EquipmentQuality): string {
  return EQUIPMENT_QUALITY_CONFIG[quality].className;
}

function buildAreaEquipmentPool(areaLevel: number): EquipmentTemplate[] {
  const normalizedLevel = normalizeAreaLevel(areaLevel, AREA_LEVELS[0]);
  const cached = EQUIPMENT_POOL_CACHE.get(normalizedLevel);
  if (cached) {
    return cached;
  }

  const areaIndex = getAreaIndex(normalizedLevel);
  const templates: EquipmentTemplate[] = [];
  for (let slotIndex = 0; slotIndex < EQUIPMENT_SLOTS.length; slotIndex += 1) {
    const slot = EQUIPMENT_SLOTS[slotIndex];
    const usedStats = new Set<string>();
    let qualityStart = 0;
    for (const quality of EQUIPMENT_QUALITY_ORDER) {
      const config = EQUIPMENT_QUALITY_CONFIG[quality];
      for (let localIndex = 0; localIndex < config.count; localIndex += 1) {
        const slotLocalIndex = qualityStart + localIndex;
        const globalIndex = slotIndex * 100 + slotLocalIndex;
        const theme = EQUIPMENT_THEMES[(areaIndex * 3 + slotIndex * 5 + globalIndex) % EQUIPMENT_THEMES.length];
        const mark = EQUIPMENT_MARKS[(areaIndex * 7 + slotIndex * 11 + globalIndex * 5) % EQUIPMENT_MARKS.length];
        const itemName = slot.itemNames[(areaIndex + localIndex + slotIndex) % slot.itemNames.length];
        const qualityStep = EQUIPMENT_QUALITY_ORDER.indexOf(quality) + 1;
        const areaPower = 22 + areaIndex * 42 + normalizedLevel * 0.8;
        const localPower = slotLocalIndex % 9 + Math.floor(slotLocalIndex / 9) + slotIndex * 0.6;
        const totalPower = Math.floor(areaPower * config.power + qualityStep * 6 + localPower);
        const attackBonus = Math.max(0, Math.floor(totalPower * slot.attackRatio * 0.22) + (slotLocalIndex % 3));
        let maxHpBonus = Math.max(0, Math.floor(totalPower * slot.maxHpRatio * 1.15) + (slotLocalIndex % 5) * 2);
        while (usedStats.has(`${attackBonus}:${maxHpBonus}`)) {
          maxHpBonus += 1;
        }
        usedStats.add(`${attackBonus}:${maxHpBonus}`);

        templates.push({
          templateId: `lv-${normalizedLevel}-${slot.id}-${quality}-${slotLocalIndex + 1}`,
          areaLevel: normalizedLevel,
          slot: slot.id,
          quality,
          name: `Lv.${normalizedLevel} ${config.label}${theme}${mark}${itemName}${slotLocalIndex + 1}`,
          attackBonus,
          maxHpBonus
        });
      }
      qualityStart += config.count;
    }
  }

  EQUIPMENT_POOL_CACHE.set(normalizedLevel, templates);
  return templates;
}

function createEquipmentInstance(template: EquipmentTemplate): EquipmentItem {
  return {
    ...template,
    instanceId: `${template.templateId}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`,
    acquiredAt: Date.now()
  };
}

function getEquipmentDropChance(quality: EquipmentQuality, isBoss: boolean): number {
  const baseChance = EQUIPMENT_QUALITY_CONFIG[quality].dropChance;
  return baseChance + (isBoss ? BOSS_EQUIPMENT_DROP_BONUS[quality] ?? 0 : 0);
}

function rollEquipmentDrop(areaLevel: number, isBoss = false, rewardMultiplier = 1): EquipmentItem | null {
  const roll = Math.random();
  let chanceCursor = 0;
  for (const quality of EQUIPMENT_QUALITY_ORDER) {
    chanceCursor += getEquipmentDropChance(quality, isBoss) * rewardMultiplier;
    if (roll <= chanceCursor) {
      const pool = buildAreaEquipmentPool(areaLevel).filter((item) => item.quality === quality);
      const template = pool[Math.floor(Math.random() * pool.length)];
      return template ? createEquipmentInstance(template) : null;
    }
  }
  return null;
}

function getEquipmentStats(state: CultivationState): EquipmentStats {
  const equippedIds = new Set(Object.values(state.equipped).filter(Boolean));
  return state.equipmentBag.reduce<EquipmentStats>((stats, item) => {
    if (equippedIds.has(item.instanceId)) {
      stats.attack += item.attackBonus;
      stats.maxHp += item.maxHpBonus;
    }
    return stats;
  }, { attack: 0, maxHp: 0 });
}

function getEffectiveAttack(state: CultivationState): number {
  return state.attack + getEquipmentStats(state).attack;
}

function getEffectiveMaxHp(state: CultivationState): number {
  return state.maxHp + getEquipmentStats(state).maxHp;
}

function getEquippedItem(state: CultivationState, slotId: EquipmentSlot): EquipmentItem | null {
  const instanceId = state.equipped[slotId];
  return instanceId ? state.equipmentBag.find((item) => item.instanceId === instanceId) ?? null : null;
}

function isEquipmentEquipped(state: CultivationState, instanceId: string): boolean {
  return Object.values(state.equipped).includes(instanceId);
}

function getEquipmentPower(item: EquipmentItem): number {
  return item.attackBonus * 8 + item.maxHpBonus;
}

function getEquipmentQualityRank(quality: EquipmentQuality): number {
  return EQUIPMENT_QUALITY_ORDER.indexOf(quality);
}

function compareEquipmentForDisplay(a: EquipmentItem, b: EquipmentItem): number {
  const qualityDiff = getEquipmentQualityRank(b.quality) - getEquipmentQualityRank(a.quality);
  if (qualityDiff !== 0) {
    return qualityDiff;
  }

  const areaDiff = b.areaLevel - a.areaLevel;
  if (areaDiff !== 0) {
    return areaDiff;
  }

  const powerDiff = getEquipmentPower(b) - getEquipmentPower(a);
  if (powerDiff !== 0) {
    return powerDiff;
  }

  return b.acquiredAt - a.acquiredAt;
}

function getSortedEquipment(items: EquipmentItem[]): EquipmentItem[] {
  return [...items].sort(compareEquipmentForDisplay);
}

function isEquipmentStronger(candidate: EquipmentItem, current: EquipmentItem | null): boolean {
  return !current || compareEquipmentForDisplay(candidate, current) < 0;
}

function autoEquipIfStronger(state: CultivationState, item: EquipmentItem): boolean {
  if (!isEquipmentStronger(item, getEquippedItem(state, item.slot))) {
    return false;
  }

  state.equipped[item.slot] = item.instanceId;
  return true;
}

function getEquipmentSellPrice(item: EquipmentItem, state?: CultivationState): number {
  const config = EQUIPMENT_QUALITY_CONFIG[item.quality];
  const areaIndex = getAreaIndex(item.areaLevel);
  const qualityIndex = EQUIPMENT_QUALITY_ORDER.indexOf(item.quality);
  const levelFactor = 1 + areaIndex * 0.52 + item.areaLevel * 0.018;
  const statValue = item.attackBonus * 10 + item.maxHpBonus * 1.1;
  const qualityStatMultiplier = 0.18 + qualityIndex * 0.08 + config.power * 0.12;
  const dangerMultiplier = state?.activeDangerRank ? DANGER_EQUIPMENT_SELL_MULTIPLIER[state.activeDangerRank] : 1;
  const price = config.sellBase * levelFactor + statValue * qualityStatMultiplier;
  return Math.max(1, Math.floor(price * dangerMultiplier));
}

function describeEquipment(item: EquipmentItem): string {
  return `${getEquipmentQualityLabel(item.quality)} · ${getEquipmentSlotLabel(item.slot)} · 攻击+${item.attackBonus} · 生命+${item.maxHpBonus}`;
}

function renderEquipmentQualityBadge(item: EquipmentItem): string {
  return `<span class="cult-quality-badge ${getEquipmentQualityClass(item.quality)}">${getEquipmentQualityLabel(item.quality)}</span>`;
}

function getCaveLayerCount(areaLevel: number): number {
  const normalizedLevel = normalizeAreaLevel(areaLevel, AREA_LEVELS[0]);
  return normalizedLevel === AREA_LEVELS[0] ? CAVE_BOSS_INTERVAL : normalizedLevel;
}

function clampCaveLayer(layer: unknown, areaLevel: number): number {
  return clampInt(layer, 1, getCaveLayerCount(areaLevel), 1);
}

function isBossLayer(caveLayer: number, areaLevel: number): boolean {
  return clampCaveLayer(caveLayer, areaLevel) % CAVE_BOSS_INTERVAL === 0;
}

function rollDangerRank(): DangerRank {
  return DANGER_ROLL_TABLE[Math.floor(Math.random() * DANGER_ROLL_TABLE.length)];
}

function getDangerConfig(rank: DangerRank | null): (typeof DANGER_CONFIG)[DangerRank] {
  return DANGER_CONFIG[rank ?? "B"];
}

function getDangerSummary(rank: DangerRank | null): string {
  const config = getDangerConfig(rank);
  return `${config.label}级${config.description} · 难度x${config.difficultyMultiplier} · 奖励x${config.rewardMultiplier}`;
}

function canUseShop(state: CultivationState): boolean {
  return !state.activeAreaLevel || state.areaRemaining <= 0 || state.shopUnlockedAfterBoss;
}

function getCurrentCaveLayer(state: CultivationState): number {
  if (!state.activeAreaLevel || state.areaRemaining <= 0) {
    return 1;
  }

  const totalLayers = getCaveLayerCount(state.activeAreaLevel);
  return clampCaveLayer(totalLayers - state.areaRemaining + 1, state.activeAreaLevel);
}

function getCaveDifficulty(area: AdventureArea, caveLayer: number): number {
  const areaIndex = getAreaIndex(area.level);
  const depth = clampCaveLayer(caveLayer, area.level) - 1;
  if (area.level === AREA_LEVELS[0]) {
    return 0.64 + depth * 0.08;
  }

  return 1.45 + areaIndex * 0.06 + depth * (0.3 + areaIndex * 0.02);
}

function getBossDifficulty(area: AdventureArea, caveLayer: number): number {
  const areaIndex = getAreaIndex(area.level);
  const depth = clampCaveLayer(caveLayer, area.level) - 1;
  return 1.45 + areaIndex * 0.06 + depth * (0.3 + areaIndex * 0.02);
}

export function buildAreaEvents(areaLevel: number, caveLayer = 1): AdventureEvent[] {
  const area = getArea(areaLevel);
  return Array.from({ length: EVENTS_PER_AREA }, (_, index) => createAdventureEvent(area, index, caveLayer));
}

function pickAdventureEvent(areaLevel: number, caveLayer: number): AdventureEvent {
  const area = getArea(areaLevel);
  const eventIndex = Math.floor(Math.random() * EVENTS_PER_AREA);
  return createAdventureEvent(area, eventIndex, caveLayer);
}

function createBossEvent(area: AdventureArea, index: number, caveLayer: number): AdventureEvent {
  const normalizedLayer = clampCaveLayer(caveLayer, area.level);
  const depth = normalizedLayer - 1;
  const areaIndex = getAreaIndex(area.level);
  const bossName = BOSS_NAMES[(areaIndex * 17 + index) % BOSS_NAMES.length];
  const danger = area.level + 8 + (index % 9) + depth * (4 + Math.floor(area.level / 10) + areaIndex);
  const bossPressure = 1.08 + areaIndex * 0.012 + depth * 0.035;
  const hpDelta = -Math.max(
    normalizedLayer + 12,
    Math.floor(danger * getBossDifficulty(area, normalizedLayer) * bossPressure)
  );
  const reward = area.level * 2 + 18 + (index % 17) + depth * 4;
  const expDelta = Math.max(
    1,
    Math.floor((reward + Math.floor(danger * 1.15)) * (0.25 + areaIndex * 0.006 + depth * 0.014) * BOSS_EXP_MULTIPLIER)
  );
  const baseGold = Math.max(
    1,
    Math.floor((Math.floor(reward * 0.75) + Math.floor(danger * 0.55) + Math.floor(index / 70)) * (0.08 + areaIndex * 0.004 + depth * 0.006))
  );
  const goldDelta = Math.max(1, Math.floor(baseGold * BOSS_GOLD_MULTIPLIER));

  return {
    id: `area-${area.level}-boss-${index + 1}`,
    areaLevel: area.level,
    caveLayer: normalizedLayer,
    isCombat: true,
    isBoss: true,
    bossName,
    title: `Boss战：${bossName}`,
    description: `Lv.${area.level} ${area.name}：${bossName}正在洞窟底层等待。`,
    hpDelta,
    expDelta,
    goldDelta,
    attackDelta: 0,
    maxHpDelta: 0,
    itemId: null
  };
}

function createAdventureEvent(area: AdventureArea, index: number, caveLayer: number): AdventureEvent {
  const normalizedLayer = clampCaveLayer(caveLayer, area.level);
  if (isBossLayer(normalizedLayer, area.level)) {
    return createBossEvent(area, index, normalizedLayer);
  }

  const action = EVENT_ACTIONS[index % EVENT_ACTIONS.length];
  const object = EVENT_OBJECTS[Math.floor(index / EVENT_ACTIONS.length) % EVENT_OBJECTS.length];
  const mood = EVENT_MOODS[(area.level + index) % EVENT_MOODS.length];
  const roll = (area.level * 37 + index * 19) % 100;
  const depth = normalizedLayer - 1;
  const areaIndex = getAreaIndex(area.level);
  const danger = area.level + (index % 11) + depth * (5 + Math.floor(area.level / 8) + areaIndex);
  const reward = area.level * 2 + (index % 17);
  const kind = index % 20;

  let hpDelta = 0;
  let expDelta = reward + 5;
  let goldDelta = Math.floor(reward / 2);
  let attackDelta = 0;
  let maxHpDelta = 0;
  let itemId: ItemId | null = null;

  if (kind <= 5) {
    hpDelta = -Math.max(3, Math.floor(danger * (0.9 + (roll % 5) * 0.08)));
    expDelta += Math.floor(danger * 1.4);
    goldDelta += Math.floor(danger * 0.7);
  } else if (kind <= 9) {
    goldDelta += 12 + Math.floor(reward * 1.6);
    expDelta += Math.floor(reward * 0.6);
  } else if (kind <= 12) {
    hpDelta = 10 + Math.floor(area.level * 0.45) + (index % 9);
    expDelta += Math.floor(reward * 0.4);
  } else if (kind <= 15) {
    hpDelta = -Math.max(2, Math.floor(danger * 0.55));
    expDelta += Math.floor(reward * 1.1);
    goldDelta += Math.floor(reward * 0.8);
  } else if (kind === 16) {
    itemId = "smallPotion";
    goldDelta += Math.floor(reward * 0.6);
  } else if (kind === 17) {
    itemId = roll > 45 ? "travelCharm" : "smallPotion";
    expDelta += Math.floor(reward * 0.8);
  } else if (kind === 18) {
    attackDelta = roll > 70 ? 1 : 0;
    expDelta += Math.floor(reward * 1.2);
  } else {
    maxHpDelta = roll > 72 ? 2 : 0;
    hpDelta += maxHpDelta;
    expDelta += Math.floor(reward * 1.1);
  }

  if (hpDelta < 0) {
    hpDelta = -Math.max(normalizedLayer + 6, Math.floor(Math.abs(hpDelta) * getCaveDifficulty(area, normalizedLayer)));
  }
  expDelta = Math.max(1, Math.floor((expDelta + Math.floor(index / 18)) * (0.24 + areaIndex * 0.006 + depth * 0.014)));
  goldDelta = Math.max(0, Math.floor((goldDelta + Math.floor(index / 70)) * (0.08 + areaIndex * 0.004 + depth * 0.006)));
  const isCombat = hpDelta < 0;

  return {
    id: `area-${area.level}-event-${index + 1}`,
    areaLevel: area.level,
    caveLayer: normalizedLayer,
    isCombat,
    isBoss: false,
    bossName: null,
    title: `${action}${object}`,
    description: `Lv.${area.level} ${area.name}：${mood}`,
    hpDelta,
    expDelta,
    goldDelta,
    attackDelta,
    maxHpDelta,
    itemId
  };
}

function isDeadLocked(state: CultivationState): boolean {
  if (!state.deathUntil) {
    return false;
  }

  if (Date.now() >= state.deathUntil) {
    state.deathUntil = null;
    state.hp = Math.max(1, Math.floor(getEffectiveMaxHp(state) * 0.6));
    addLog(state, "休养结束，已经可以继续探险。");
    return false;
  }

  return true;
}

function applyEvent(state: CultivationState, event: AdventureEvent): string {
  const dangerConfig = getDangerConfig(state.activeDangerRank);
  let hpDelta = event.hpDelta;
  if (hpDelta < 0) {
    hpDelta = -Math.max(1, Math.round(Math.abs(hpDelta) * dangerConfig.difficultyMultiplier));
  }
  if (hpDelta < 0 && state.inventory.aegisCharm > 0) {
    state.inventory.aegisCharm -= 1;
    hpDelta = Math.ceil(hpDelta * 0.25);
  } else if (hpDelta < 0 && state.inventory.travelCharm > 0) {
    state.inventory.travelCharm -= 1;
    hpDelta = Math.ceil(hpDelta * 0.45);
  }

  let goldDelta = Math.floor(event.goldDelta * dangerConfig.rewardMultiplier);
  if (goldDelta > 0 && state.inventory.treasureCompass > 0) {
    state.inventory.treasureCompass -= 1;
    goldDelta = Math.floor(goldDelta * 1.5);
  }

  const expDelta = Math.max(1, Math.floor(event.expDelta * dangerConfig.rewardMultiplier));
  const equipmentDrop = event.isCombat ? rollEquipmentDrop(event.areaLevel, event.isBoss, dangerConfig.rewardMultiplier) : null;
  const effectiveAttack = getEffectiveAttack(state);
  const effectiveMaxHp = getEffectiveMaxHp(state);
  const guardedDamage = hpDelta < 0 ? Math.min(-1, hpDelta + Math.floor(effectiveAttack / 10)) : hpDelta;
  state.hp = Math.max(0, Math.min(effectiveMaxHp, state.hp + guardedDamage));
  state.gold = Math.max(0, state.gold + goldDelta);
  state.maxHp += event.maxHpDelta;
  state.attack += event.attackDelta;
  if (event.itemId) {
    state.inventory[event.itemId] += 1;
  }
  let autoEquipped = false;
  if (equipmentDrop) {
    state.equipmentBag.unshift(equipmentDrop);
    autoEquipped = autoEquipIfStronger(state, equipmentDrop);
  }
  const levelMessages = addExp(state, expDelta);

  const parts = [
    event.title,
    state.activeDangerRank ? `危险度${state.activeDangerRank}` : "",
    guardedDamage !== 0 ? `生命${guardedDamage > 0 ? "+" : ""}${guardedDamage}` : "",
    expDelta ? `经验+${expDelta}` : "",
    goldDelta ? `金币+${goldDelta}` : "",
    event.attackDelta ? `攻击+${event.attackDelta}` : "",
    event.maxHpDelta ? `生命上限+${event.maxHpDelta}` : "",
    event.itemId ? `获得${getItemName(event.itemId)}` : ""
  ].filter(Boolean);

  if (equipmentDrop) {
    parts.push(`获得装备${equipmentDrop.name}`);
    if (autoEquipped) {
      parts.push(`已自动装备到${getEquipmentSlotLabel(equipmentDrop.slot)}`);
    }
  }

  if (state.hp <= 0) {
    state.deathUntil = Date.now() + REST_MS;
    parts.push("生命归零，进入 45 分钟休养，可清空金币或消耗醒梦羽立即复活");
  }

  if (levelMessages.length > 0) {
    parts.push(levelMessages.join(" "));
  }

  return parts.join(" / ");
}

function getItemName(itemId: ItemId): string {
  return SHOP_ITEMS.find((item) => item.id === itemId)?.name ?? itemId;
}

function isGrowthItem(item: ShopItem): boolean {
  return item.category === "growth";
}

function isSupplyItem(item: ShopItem): boolean {
  return item.category === "supplies";
}

function getShopItemPrice(item: ShopItem, state: CultivationState): number {
  let price = item.price;

  if (isSupplyItem(item) && state.activeDangerRank) {
    price *= DANGER_SUPPLY_PRICE_MULTIPLIER[state.activeDangerRank];
  }

  if (isGrowthItem(item)) {
    const purchasedCount = state.inventory[item.id] ?? 0;
    price *= 1 + purchasedCount * 0.32 + purchasedCount ** 1.35 * 0.08;
  }

  return Math.max(1, Math.floor(price));
}

function getShopItem(itemId: ItemId): ShopItem | undefined {
  return SHOP_ITEMS.find((item) => item.id === itemId);
}

function getShopItemsByCategory(categoryId: ShopCategoryId): ShopItem[] {
  return SHOP_ITEMS.filter((item) => item.category === categoryId);
}

function formatDuration(ms: number): string {
  const totalMinutes = Math.max(0, Math.ceil(ms / 60000));
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return hours > 0 ? `${hours}小时${minutes}分` : `${minutes}分钟`;
}

export function createCultivationPanel(callbacks: CultivationCallbacks): {
  getDebugState(): CultivationDebugState;
  requestReset(): void;
  toggleVisible(): void;
} {
  const root = document.querySelector<HTMLElement>("#cultivation-panel");
  let state = loadState();
  let uiState = loadUiState();
  let panelVisible = false;
  let activeDialog: CultivationDialog = null;
  let activeShopCategory: ShopCategoryId = "supplies";
  let activeShopMode: ShopMode = "buy";
  let activeBagView: BagView = "items";
  let activeEquipmentSlot: EquipmentSlot = "weapon";
  let guideVisible = false;
  let guideIndex = 0;
  let pendingDangerRank: DangerRank | null = null;
  let dungeonEnterEffectUntil = 0;
  let surfaceDrag: SurfaceDragState | null = null;
  let resetArmedUntil = 0;

  if (!root) {
    return {
      getDebugState: () => ({
        areaCount: AREA_COUNT,
        eventsPerArea: EVENTS_PER_AREA,
        totalEvents: AREA_COUNT * EVENTS_PER_AREA,
        visible: false,
        dialog: null,
        state
      }),
      requestReset: () => undefined,
      toggleVisible: () => undefined
    };
  }
  const panelRoot = root;
  panelRoot.classList.add("is-hidden");

  function commit(message?: string): void {
    state.hp = Math.min(state.hp, getEffectiveMaxHp(state));
    saveState(state);
    if (message) {
      addLog(state, message);
      callbacks.speak(message, 3800);
    }
    render();
  }

  function clampSurfacePosition(surface: SurfaceId, position: SurfacePosition, element?: HTMLElement): SurfacePosition {
    const width = element?.offsetWidth || (surface === "bag" ? 460 : surface === "log" ? 728 : 342);
    const height = element?.offsetHeight || (surface === "log" ? 360 : surface === "guide" ? 236 : surface === "shop" ? 462 : 396);
    const margin = 8;
    const maxX = Math.max(margin, window.innerWidth - width - margin);
    const maxY = Math.max(margin, window.innerHeight - height - margin);
    return {
      x: Math.max(margin, Math.min(maxX, Math.floor(position.x))),
      y: Math.max(margin, Math.min(maxY, Math.floor(position.y)))
    };
  }

  function getSurfacePosition(surface: SurfaceId): SurfacePosition {
    const fallback: Record<SurfaceId, SurfacePosition> = {
      panel: { x: Math.max(8, window.innerWidth - 354), y: 12 },
      shop: { x: Math.max(8, window.innerWidth - 354), y: 24 },
      bag: { x: Math.max(8, window.innerWidth - 484), y: 10 },
      log: { x: Math.max(8, window.innerWidth - 748), y: 12 },
      guide: { x: Math.max(8, window.innerWidth - 354), y: Math.max(8, window.innerHeight - 246) }
    };
    return uiState.positions[surface] ?? fallback[surface];
  }

  function applySurfacePosition(surface: SurfaceId, element: HTMLElement): void {
    const position = clampSurfacePosition(surface, getSurfacePosition(surface), element);
    uiState.positions[surface] = position;
    element.style.left = `${position.x}px`;
    element.style.top = `${position.y}px`;
  }

  function setSurfacePosition(surface: SurfaceId, position: SurfacePosition, element: HTMLElement): void {
    const nextPosition = clampSurfacePosition(surface, position, element);
    uiState.positions[surface] = nextPosition;
    element.style.left = `${nextPosition.x}px`;
    element.style.top = `${nextPosition.y}px`;
  }

  function makeSurfaceDraggable(handle: HTMLElement, surface: SurfaceId, element: HTMLElement): void {
    handle.classList.add("cult-drag-handle");
    handle.title = "拖动移动";
    handle.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) {
        return;
      }
      if (event.target instanceof Element && event.target.closest("button, input, select, textarea, a")) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      const origin = clampSurfacePosition(surface, uiState.positions[surface] ?? getSurfacePosition(surface), element);
      surfaceDrag = {
        surface,
        element,
        pointerId: event.pointerId,
        startX: event.clientX,
        startY: event.clientY,
        origin
      };
      handle.setPointerCapture(event.pointerId);
      element.classList.add("is-dragging");
    });
    handle.addEventListener("pointermove", (event) => {
      if (!surfaceDrag || surfaceDrag.pointerId !== event.pointerId) {
        return;
      }
      event.preventDefault();
      event.stopPropagation();
      setSurfacePosition(surfaceDrag.surface, {
        x: surfaceDrag.origin.x + event.clientX - surfaceDrag.startX,
        y: surfaceDrag.origin.y + event.clientY - surfaceDrag.startY
      }, surfaceDrag.element);
    });
    const stopDrag = (event: PointerEvent) => {
      if (!surfaceDrag || surfaceDrag.pointerId !== event.pointerId) {
        return;
      }
      surfaceDrag.element.classList.remove("is-dragging");
      surfaceDrag = null;
      saveUiState(uiState);
    };
    handle.addEventListener("pointerup", stopDrag);
    handle.addEventListener("pointercancel", stopDrag);
  }

  function setPanelVisible(visible: boolean): void {
    const shouldOpenGuide = visible && !panelVisible && !state.guideCompleted;
    panelVisible = visible;
    callbacks.syncWindowLayout?.(panelVisible);
    if (!panelVisible) {
      activeDialog = null;
      guideVisible = false;
      panelRoot.replaceChildren();
    } else if (shouldOpenGuide) {
      guideVisible = true;
      guideIndex = 0;
    }
    panelRoot.classList.toggle("is-hidden", !panelVisible);
    render();
  }

  function toggleVisible(): void {
    setPanelVisible(!panelVisible);
    callbacks.speak(panelVisible ? "养成栏打开了。" : "养成栏收起来了。", 1800);
  }

  function openDialog(dialog: Exclude<CultivationDialog, null>): void {
    if (dialog === "shop" && !canUseShop(state)) {
      callbacks.speak("已经进入洞窟，商店要等下一次 Boss 战结束后才能使用。", 3200);
      return;
    }
    activeDialog = dialog;
    setPanelVisible(true);
  }

  function closeDialog(): void {
    activeDialog = null;
    render();
  }

  function openGuide(): void {
    guideVisible = true;
    guideIndex = 0;
    setPanelVisible(true);
  }

  function closeGuide(markCompleted: boolean): void {
    guideVisible = false;
    if (markCompleted) {
      state.guideCompleted = true;
    }
    commit();
  }

  function goGuideStep(offset: number): void {
    guideIndex = Math.max(0, Math.min(GUIDE_STEPS.length - 1, guideIndex + offset));
    render();
  }

  function checkIn(): void {
    const today = getTodayKey();
    if (state.checkedInDate === today) {
      callbacks.speak("今天已经签到过了。", 2800);
      return;
    }

    state.checkedInDate = today;
    state.checkInStreak += 1;
    resetOnlineRewardsForToday(state, today);
    state.onlineRewardLastSeenAt = Date.now();
    const gold = 24 + Math.floor(state.checkInStreak * 1.2) + Math.floor(state.level * 0.6);
    const exp = 22 + state.level * 4 + Math.floor(state.checkInStreak * 0.8);
    state.gold += gold;
    state.inventory.smallPotion += state.checkInStreak % 3 === 0 ? 1 : 0;
    const levelMessages = addExp(state, exp);
    commit(`签到成功：金币+${gold}，经验+${exp}。${levelMessages.join(" ")}`);
  }

  function claimOnlineReward(): void {
    tickOnlineRewardTime(state);
    const { nextReward, readyReward, elapsedMinutes } = getOnlineRewardStatus(state);
    if (!nextReward) {
      callbacks.speak("今天的在线时长奖励已经全部领取。", 2800);
      commit();
      return;
    }

    if (!readyReward) {
      callbacks.speak(`在线 ${elapsedMinutes}/${nextReward.minutes} 分钟后可领取下一档奖励。`, 2800);
      commit();
      return;
    }

    state.gold += readyReward.gold;
    state.onlineRewardClaimedMinutes = [...state.onlineRewardClaimedMinutes, readyReward.minutes];
    if (readyReward.itemId) {
      state.inventory[readyReward.itemId] += 1;
    }
    const levelMessages = addExp(state, readyReward.exp);
    const itemText = readyReward.itemId ? `，获得${getItemName(readyReward.itemId)}` : "";
    commit(`在线 ${readyReward.minutes} 分钟奖励：金币+${readyReward.gold}，经验+${readyReward.exp}${itemText}。${levelMessages.join(" ")}`);
  }

  function selectArea(offset: number): void {
    if (state.activeAreaLevel && state.areaRemaining > 0) {
      callbacks.speak(`当前洞窟还剩 ${state.areaRemaining} 层，完成 ${getCaveLayerCount(state.activeAreaLevel)} 层后才能换区域。`, 3400);
      return;
    }

    const currentIndex = Math.max(0, AREAS.findIndex((area) => area.level === state.selectedAreaLevel));
    const nextIndex = Math.max(0, Math.min(AREA_COUNT - 1, currentIndex + offset));
    state.selectedAreaLevel = AREAS[nextIndex].level;
    pendingDangerRank = null;
    commit();
  }

  function explore(): void {
    if (!state.activeAreaLevel || state.areaRemaining <= 0) {
      prepareDungeonEntry();
      return;
    }
    enterDungeonLayer();
  }

  function prepareDungeonEntry(): void {
    if (isDeadLocked(state)) {
      callbacks.speak(`正在休养，还需 ${formatDuration((state.deathUntil ?? 0) - Date.now())}。`, 4200);
      commit();
      return;
    }

    const chosenLevel = state.activeAreaLevel ?? state.selectedAreaLevel;
    if (chosenLevel > state.level) {
      callbacks.speak(`等级不足，Lv.${chosenLevel} 区域需要角色达到 Lv.${chosenLevel}。`, 3600);
      return;
    }

    pendingDangerRank = rollDangerRank();
    callbacks.speak(`本轮洞窟危险度判定：${getDangerSummary(pendingDangerRank)}。`, 3600);
    render();
  }

  function cancelDungeonEntry(): void {
    pendingDangerRank = null;
    callbacks.speak("已取消进入洞窟。", 1800);
    render();
  }

  function confirmDungeonEntry(): void {
    if (!pendingDangerRank) {
      return;
    }
    state.activeDangerRank = pendingDangerRank;
    pendingDangerRank = null;
    dungeonEnterEffectUntil = Date.now() + 1400;
    enterDungeonLayer();
  }

  function enterDungeonLayer(): void {
    const chosenLevel = state.activeAreaLevel ?? state.selectedAreaLevel;
    if (!state.activeAreaLevel || state.areaRemaining <= 0) {
      state.activeAreaLevel = chosenLevel;
      state.areaRemaining = getCaveLayerCount(chosenLevel);
      state.activeDangerRank = state.activeDangerRank ?? "B";
    }
    state.shopUnlockedAfterBoss = false;
    if (activeDialog === "shop") {
      activeDialog = null;
    }

    const area = getArea(state.activeAreaLevel);
    const totalLayers = getCaveLayerCount(area.level);
    const caveLayer = getCurrentCaveLayer(state);
    const event = pickAdventureEvent(area.level, caveLayer);
    const hpBefore = state.hp;
    const result = applyEvent(state, event);
    if (event.isCombat && state.hp < hpBefore) {
      callbacks.react?.("hit");
    }
    state.totalExplores += 1;
    state.areaRemaining = Math.max(0, state.areaRemaining - 1);

    if (state.areaRemaining === 0) {
      state.activeAreaLevel = null;
      state.activeDangerRank = null;
    }
    if (event.isBoss) {
      state.shopUnlockedAfterBoss = true;
    } else if (!state.activeAreaLevel) {
      state.shopUnlockedAfterBoss = true;
    }

    commit(`${area.name} 第 ${caveLayer}/${totalLayers} 层：${result}`);
  }

  function buy(itemId: ItemId): void {
    const item = SHOP_ITEMS.find((entry) => entry.id === itemId);
    if (!item) {
      return;
    }

    const price = getShopItemPrice(item, state);
    if (state.gold < price) {
      callbacks.speak("金币不够，先去探险或签到吧。", 3000);
      return;
    }

    state.gold -= price;
    if (item.id === "attackScroll") {
      state.attack += 2;
    } else if (item.id === "battleManual") {
      state.attack += 5;
    } else if (item.id === "lifeCrystal") {
      state.maxHp += 12;
      state.hp += 12;
    } else if (item.id === "heartRelic") {
      state.maxHp += 32;
      state.hp += 32;
    }
    state.inventory[item.id] += 1;
    commit(`购买${item.name}成功。`);
  }

  function useInventoryItem(itemId: ItemId): void {
    const item = getShopItem(itemId);
    if (!item) {
      return;
    }

    if (state.inventory[itemId] <= 0) {
      callbacks.speak("背包里没有这个道具。", 2600);
      return;
    }

    if (itemId === "reviveFeather") {
      if (!state.deathUntil) {
        callbacks.speak("现在不需要醒梦羽。", 2600);
        return;
      }
      state.inventory[itemId] -= 1;
      state.deathUntil = null;
      state.hp = Math.max(1, Math.floor(getEffectiveMaxHp(state) * 0.5));
      commit(`使用${item.name}，休养结束。`);
      return;
    }

    const healAmounts: Partial<Record<ItemId, number>> = {
      smallPotion: 35,
      mediumPotion: 65,
      largePotion: 110,
      springDew: getEffectiveMaxHp(state)
    };
    const heal = healAmounts[itemId];
    if (!heal) {
      callbacks.speak(`${item.name}会在下一次探险中自动生效。`, 2800);
      return;
    }

    if (state.hp >= getEffectiveMaxHp(state)) {
      callbacks.speak("生命已经是满的。", 2600);
      return;
    }

    state.inventory[itemId] -= 1;
    state.hp = Math.min(getEffectiveMaxHp(state), state.hp + heal);
    commit(`使用${getItemName(itemId)}，生命+${heal}。`);
  }

  function reviveByGold(): void {
    if (!state.deathUntil) {
      callbacks.speak("现在不需要复活。", 2400);
      return;
    }

    if (state.gold < GOLD_REVIVE_MIN) {
      callbacks.speak(`金币不足，至少需要 ${GOLD_REVIVE_MIN}G 才能用金币复活。`, 3000);
      return;
    }

    const spentGold = state.gold;
    state.gold = 0;
    state.deathUntil = null;
    state.hp = Math.max(1, Math.floor(getEffectiveMaxHp(state) * 0.45));
    commit(`消耗全部金币${spentGold}G复活，休养结束。`);
  }

  function reviveByItem(): void {
    if (!state.deathUntil) {
      callbacks.speak("现在不需要醒梦羽。", 2400);
      return;
    }

    if (state.inventory.reviveFeather <= 0) {
      callbacks.speak("没有醒梦羽，无法用道具复活。", 2600);
      return;
    }

    state.inventory.reviveFeather -= 1;
    state.deathUntil = null;
    state.hp = Math.max(1, Math.floor(getEffectiveMaxHp(state) * 0.5));
    commit("消耗醒梦羽复活，休养结束。");
  }

  function equipEquipment(instanceId: string): void {
    const item = state.equipmentBag.find((entry) => entry.instanceId === instanceId);
    if (!item) {
      callbacks.speak("背包里没有这件装备。", 2200);
      return;
    }

    state.equipped[item.slot] = item.instanceId;
    commit(`已装备${item.name}。`);
  }

  function unequipEquipment(slotId: EquipmentSlot): void {
    const item = getEquippedItem(state, slotId);
    if (!item) {
      return;
    }

    state.equipped[slotId] = null;
    commit(`已卸下${item.name}。`);
  }

  function sellEquipment(instanceId: string): void {
    const item = state.equipmentBag.find((entry) => entry.instanceId === instanceId);
    if (!item) {
      callbacks.speak("这件装备已经不在背包里了。", 2200);
      return;
    }

    if (isEquipmentEquipped(state, item.instanceId)) {
      callbacks.speak("正在装备的物品不能出售，先卸下再卖。", 2800);
      return;
    }

    const price = getEquipmentSellPrice(item, state);
    state.gold += price;
    state.equipmentBag = state.equipmentBag.filter((entry) => entry.instanceId !== instanceId);
    commit(`出售${item.name}，金币+${price}。`);
  }

  function resetForDebug(): void {
    const now = Date.now();
    if (resetArmedUntil < now) {
      resetArmedUntil = now + 10000;
      callbacks.speak("已进入重置保护：10秒内再次点击重置养成，才会弹出最终确认。", 3000);
      render();
      return;
    }
    resetArmedUntil = 0;

    const warnings = [
      "第一次确认：重置会清空等级、金币、背包、装备和探索记录，确定继续吗？",
      "第二次确认：这个操作不能撤销，真的要重置养成吗？",
      "最后确认：点确定后会立刻重置全部养成存档。"
    ];
    for (const warning of warnings) {
      if (!window.confirm(warning)) {
        callbacks.speak("已取消重置养成。", 2200);
        return;
      }
    }

    state = createInitialState();
    commit("养成存档已重置。");
  }

  function button({ label, action, disabled }: ButtonSpec): HTMLButtonElement {
    const element = document.createElement("button");
    element.type = "button";
    element.className = "cult-button";
    element.textContent = label;
    element.disabled = Boolean(disabled);
    element.addEventListener("click", action);
    return element;
  }

  function renderShopItem(item: ShopItem): HTMLElement {
    const row = document.createElement("div");
    row.className = "cult-shop-row";
    const text = document.createElement("div");
    const price = getShopItemPrice(item, state);
    const purchaseText = isGrowthItem(item) && state.inventory[item.id] > 0 ? ` · 已买${state.inventory[item.id]}次` : "";
    text.innerHTML = `<strong>${item.name}${purchaseText}</strong><span>${item.description}</span>`;
    row.append(text, button({ label: `${price}G`, action: () => buy(item.id), disabled: state.gold < price }));
    return row;
  }

  function getInventoryAction(item: ShopItem): { action?: () => void; disabled?: boolean; label: string } {
    if (item.category === "growth") {
      return { disabled: true, label: "已生效" };
    }

    if (item.category === "charms") {
      return { disabled: true, label: "自动" };
    }

    const isRevive = item.id === "reviveFeather";
    return {
      action: () => useInventoryItem(item.id),
      disabled: state.inventory[item.id] <= 0 || (isRevive ? !state.deathUntil : state.hp >= getEffectiveMaxHp(state)),
      label: "使用"
    };
  }

  function renderBagItem(item: ShopItem): HTMLElement {
    const row = document.createElement("div");
    row.className = "cult-shop-row";
    const text = document.createElement("div");
    const count = item.category === "growth" ? `已买${state.inventory[item.id]}次` : `×${state.inventory[item.id]}`;
    text.innerHTML = `<strong>${item.name} ${count}</strong><span>${item.description}</span>`;
    const action = getInventoryAction(item);
    row.append(
      text,
      button({
        label: action.label,
        action: action.action ?? (() => undefined),
        disabled: action.disabled
      })
    );
    return row;
  }

  function renderModeSwitch<T extends string>(
    className: string,
    options: Array<{ id: T; label: string }>,
    active: T,
    onSelect: (id: T) => void
  ): HTMLElement {
    const switcher = document.createElement("div");
    switcher.className = className;
    for (const option of options) {
      const tab = button({
        label: option.label,
        action: () => {
          onSelect(option.id);
          render();
        }
      });
      tab.classList.add(`${className}-button`);
      tab.classList.toggle("is-active", active === option.id);
      switcher.append(tab);
    }
    return switcher;
  }

  function renderEquipmentRow(item: EquipmentItem, mode: "bag" | "sell"): HTMLElement {
    const row = document.createElement("div");
    row.className = `cult-equipment-row ${getEquipmentQualityClass(item.quality)}`;

    const text = document.createElement("div");
    const equipped = isEquipmentEquipped(state, item.instanceId);
    const sellPrice = getEquipmentSellPrice(item, state);
    text.innerHTML = `<strong>${item.name}${equipped ? " · 已装备" : ""}</strong><span>${describeEquipment(item)} · 售价${sellPrice}G</span>`;

    const action = mode === "bag"
      ? button({ label: equipped ? "已装备" : "装备", action: () => equipEquipment(item.instanceId), disabled: equipped })
      : button({ label: `${sellPrice}G`, action: () => sellEquipment(item.instanceId), disabled: equipped });
    row.append(text, action);
    return row;
  }

  function renderEquipmentManager(): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "cult-equipment";

    const slotList = document.createElement("div");
    slotList.className = "cult-equipment-slots";
    for (const slot of EQUIPMENT_SLOTS) {
      const item = getEquippedItem(state, slot.id);
      const row = document.createElement("div");
      row.className = "cult-equipment-slot";
      if (item) {
        row.classList.add(getEquipmentQualityClass(item.quality));
      }
      row.classList.toggle("is-active", activeEquipmentSlot === slot.id);
      const text = document.createElement("div");
      text.innerHTML = item
        ? `<strong>${slot.label}：${item.name} ${renderEquipmentQualityBadge(item)}</strong><span>${describeEquipment(item)}</span>`
        : `<strong>${slot.label}：空</strong><span>这个部位还没有装备</span>`;
      row.append(text, button({
        label: "更换",
        action: () => {
          activeEquipmentSlot = slot.id;
          render();
        }
      }));
      slotList.append(row);
    }
    wrapper.append(slotList);

    const list = document.createElement("div");
    list.className = "cult-dialog-list cult-equipment-owned";
    const activeSlot = EQUIPMENT_SLOTS.find((slot) => slot.id === activeEquipmentSlot) ?? EQUIPMENT_SLOTS[0];
    const slotEquipment = getSortedEquipment(state.equipmentBag.filter((item) => item.slot === activeSlot.id));
    const heading = document.createElement("div");
    heading.className = "cult-equipment-heading";
    heading.textContent = `${activeSlot.label}装备`;
    wrapper.append(heading);
    if (slotEquipment.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cult-empty";
      empty.textContent = `暂无${activeSlot.label}装备，只有探险中的打怪环节会掉落装备。`;
      list.append(empty);
    } else {
      for (const item of slotEquipment) {
        list.append(renderEquipmentRow(item, "bag"));
      }
    }
    wrapper.append(list);
    return wrapper;
  }

  function renderSellPanel(): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "cult-sell";
    const list = document.createElement("div");
    list.className = "cult-dialog-list cult-equipment-owned";
    const sellable = getSortedEquipment(state.equipmentBag.filter((item) => !isEquipmentEquipped(state, item.instanceId)));
    if (sellable.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cult-empty";
      empty.textContent = state.equipmentBag.length === 0 ? "暂无可出售装备。" : "已装备的物品不能直接出售。";
      list.append(empty);
    } else {
      for (const item of sellable) {
        list.append(renderEquipmentRow(item, "sell"));
      }
    }
    wrapper.append(list);
    return wrapper;
  }

  function appendGuideTargetClass(element: HTMLElement, target: GuideTarget): void {
    if (guideVisible && GUIDE_STEPS[guideIndex]?.target === target) {
      element.classList.add("cult-guide-target");
    }
  }

  function renderGuide(panel: HTMLElement): void {
    if (!guideVisible) {
      return;
    }

    const step = GUIDE_STEPS[guideIndex] ?? GUIDE_STEPS[0];
    const isFirst = guideIndex === 0;
    const isLast = guideIndex === GUIDE_STEPS.length - 1;
    const overlay = document.createElement("div");
    overlay.className = "cult-guide";
    overlay.addEventListener("click", (event) => event.stopPropagation());

    const card = document.createElement("section");
    card.className = "cult-guide-card";
    applySurfacePosition("guide", card);

    const progress = document.createElement("div");
    progress.className = "cult-guide-progress";
    progress.textContent = `${guideIndex + 1}/${GUIDE_STEPS.length}`;

    const title = document.createElement("strong");
    title.className = "cult-guide-title";
    title.textContent = step.title;
    makeSurfaceDraggable(title, "guide", card);

    const body = document.createElement("div");
    body.className = "cult-guide-body";
    body.textContent = step.body;

    const actions = document.createElement("div");
    actions.className = "cult-guide-actions";
    actions.append(
      button({ label: "跳过", action: () => closeGuide(true) }),
      button({ label: "上一步", action: () => goGuideStep(-1), disabled: isFirst }),
      button({
        label: isLast ? "完成" : "下一步",
        action: () => {
          if (isLast) {
            closeGuide(true);
          } else {
            goGuideStep(1);
          }
        }
      })
    );

    card.append(progress, title, body, actions);
    overlay.append(card);
    panel.append(overlay);
  }

  function renderDialog(panel: HTMLElement): void {
    if (!activeDialog) {
      return;
    }

    const overlay = document.createElement("div");
    overlay.className = activeDialog === "log" ? "cult-dialog-float cult-dialog-float-log" : "cult-dialog-backdrop";

    const dialog = document.createElement("section");
    const surfaceId: SurfaceId = activeDialog === "log" ? "log" : activeDialog === "bag" ? "bag" : "shop";
    dialog.className = activeDialog === "log" ? "cult-dialog cult-dialog-large" : "cult-dialog";
    if (activeDialog === "bag") {
      dialog.classList.add("cult-dialog-bag");
    }
    if (activeDialog === "shop") {
      dialog.classList.add("cult-dialog-shop");
    }
    applySurfacePosition(surfaceId, dialog);
    dialog.addEventListener("click", (event) => event.stopPropagation());

    const header = document.createElement("div");
    header.className = "cult-dialog-header";
    makeSurfaceDraggable(header, surfaceId, dialog);
    const title = document.createElement("strong");
    title.textContent = activeDialog === "shop" ? "蓝晶商店" : activeDialog === "bag" ? "背包" : "探险记录";
    header.append(title, button({ label: "关闭", action: closeDialog }));
    dialog.append(header);

    if (activeDialog === "shop") {
      const shop = document.createElement("div");
      shop.className = "cult-shop";
      shop.append(renderModeSwitch<ShopMode>(
        "cult-mode-switch",
        [
          { id: "buy", label: "购买" },
          { id: "sell", label: "出售" }
        ],
        activeShopMode,
        (mode) => {
          activeShopMode = mode;
        }
      ));

      if (activeShopMode === "sell") {
        shop.append(renderSellPanel());
        dialog.append(shop);
      } else {
      const tabs = document.createElement("div");
      tabs.className = "cult-shop-tabs";
      for (const category of SHOP_CATEGORIES) {
        const itemsInCategory = getShopItemsByCategory(category.id);
        const tab = button({
          label: `${category.label} ${itemsInCategory.length}`,
          action: () => {
            activeShopCategory = category.id;
            render();
          }
        });
        tab.classList.add("cult-shop-tab");
        tab.classList.toggle("is-active", activeShopCategory === category.id);
        tabs.append(tab);
      }
      shop.append(tabs);

      const activeCategory = SHOP_CATEGORIES.find((category) => category.id === activeShopCategory) ?? SHOP_CATEGORIES[0];
      const summary = document.createElement("div");
      summary.className = "cult-shop-summary";
      summary.innerHTML = `<strong>${activeCategory.label}</strong><span>${activeCategory.description}</span>`;
      shop.append(summary);

      const list = document.createElement("div");
      list.className = "cult-dialog-list";
      for (const item of getShopItemsByCategory(activeCategory.id)) {
        list.append(renderShopItem(item));
      }
      shop.append(list);
      dialog.append(shop);
      }
    } else if (activeDialog === "bag") {
      const bagPanel = document.createElement("div");
      bagPanel.className = "cult-bag";
      bagPanel.append(renderModeSwitch<BagView>(
        "cult-mode-switch",
        [
          { id: "items", label: "道具" },
          { id: "equipment", label: `装备 ${state.equipmentBag.length}` }
        ],
        activeBagView,
        (view) => {
          activeBagView = view;
        }
      ));

      if (activeBagView === "equipment") {
        bagPanel.append(renderEquipmentManager());
      } else {
        const bag = document.createElement("div");
        bag.className = "cult-bag-list";
        for (const category of SHOP_CATEGORIES) {
          const section = document.createElement("div");
          section.className = "cult-bag-section";
          const heading = document.createElement("div");
          heading.className = "cult-bag-heading";
          heading.textContent = category.label;
          section.append(heading);
          for (const item of getShopItemsByCategory(category.id)) {
            section.append(renderBagItem(item));
          }
          bag.append(section);
        }
        bagPanel.append(bag);
      }
      dialog.append(bagPanel);
    } else {
      const area = getArea(state.selectedAreaLevel);
      const activeArea = state.activeAreaLevel ? getArea(state.activeAreaLevel) : null;
      const caveLayer = getCurrentCaveLayer(state);
      const caveLayerCount = activeArea ? getCaveLayerCount(activeArea.level) : 0;
      const shopStatus = canUseShop(state) ? "可用" : "Boss后开放";
      const dangerStatus = state.activeDangerRank ? getDangerSummary(state.activeDangerRank) : "未判定";
      const logPanel = document.createElement("div");
      logPanel.className = "cult-log-dialog";
      const effectiveMaxHp = getEffectiveMaxHp(state);
      const effectiveAttack = getEffectiveAttack(state);
      const equipmentStats = getEquipmentStats(state);

      const summary = document.createElement("div");
      summary.className = "cult-log-summary";
      const summaryItems = [
        ["Lv", String(state.level)],
        ["EXP", `${state.exp}/${expToNext(state.level)}`],
        ["金币", String(state.gold)],
        ["生命", `${state.hp}/${effectiveMaxHp}`],
        ["攻击", String(effectiveAttack)],
        ["装备", `攻+${equipmentStats.attack} 血+${equipmentStats.maxHp}`],
        ["探险", String(state.totalExplores)],
        ["当前区域", `Lv.${area.level} ${area.name}`],
        ["洞窟", activeArea ? `${activeArea.name} 第 ${caveLayer}/${caveLayerCount} 层` : "未锁定"],
        ["危险度", dangerStatus],
        ["商店", shopStatus],
        ["记录", `${state.log.length}/${LOG_ENTRY_LIMIT}`]
      ];

      for (const [name, value] of summaryItems) {
        const item = document.createElement("div");
        item.className = "cult-log-summary-item";
        const label = document.createElement("span");
        label.textContent = name;
        const content = document.createElement("strong");
        content.textContent = value;
        item.append(label, content);
        summary.append(item);
      }
      logPanel.append(summary);

      const list = document.createElement("div");
      list.className = "cult-log-list";
      for (const line of state.log) {
        const entry = document.createElement("div");
        entry.className = "cult-log-entry";
        entry.textContent = line;
        list.append(entry);
      }
      logPanel.append(list);
      dialog.append(logPanel);
    }

    overlay.append(dialog);
    panel.append(overlay);
  }

  function render(): void {
    isDeadLocked(state);
    tickOnlineRewardTime(state);
    if (!panelVisible) {
      panelRoot.replaceChildren();
      panelRoot.classList.add("is-hidden");
      saveState(state);
      saveUiState(uiState);
      return;
    }
    const area = getArea(state.selectedAreaLevel);
    const activeArea = state.activeAreaLevel ? getArea(state.activeAreaLevel) : null;
    const caveLayer = getCurrentCaveLayer(state);
    const caveLayerCount = activeArea ? getCaveLayerCount(activeArea.level) : getCaveLayerCount(area.level);
    const selectedAreaIndex = Math.max(0, AREAS.findIndex((entry) => entry.level === area.level));
    const canChangeArea = !state.activeAreaLevel || state.areaRemaining <= 0;
    const deathText = state.deathUntil ? `休养中 ${formatDuration(state.deathUntil - Date.now())}` : "可探险";
    const todayDone = state.checkedInDate === getTodayKey();
    const onlineRewardStatus = getOnlineRewardStatus(state);
    const lockedByLevel = state.selectedAreaLevel > state.level;
    const effectiveMaxHp = getEffectiveMaxHp(state);
    const effectiveAttack = getEffectiveAttack(state);
    const shopAvailable = canUseShop(state);
    const activeDangerText = state.activeDangerRank ? getDangerSummary(state.activeDangerRank) : "未判定";

    panelRoot.replaceChildren();

    const panel = document.createElement("section");
    panel.className = "cult-panel";
    applySurfacePosition("panel", panel);

    const title = document.createElement("div");
    title.className = "cult-title";
    makeSurfaceDraggable(title, "panel", panel);
    appendGuideTargetClass(title, "title");
    const titleText = document.createElement("strong");
    titleText.textContent = "魔女养成";
    title.append(titleText, button({ label: "引导", action: openGuide }));
    panel.append(title);

    const stats = document.createElement("div");
    stats.className = "cult-stats";
    appendGuideTargetClass(stats, "stats");
    const statPairs = [
      ["Lv", String(state.level)],
      ["EXP", `${state.exp}/${expToNext(state.level)}`],
      ["金币", String(state.gold)],
      ["生命", `${state.hp}/${effectiveMaxHp}`],
      ["攻击", String(effectiveAttack)],
      ["探险", String(state.totalExplores)]
    ];
    for (const [name, value] of statPairs) {
      const item = document.createElement("div");
      item.className = "cult-stat";
      item.innerHTML = `<span>${name}</span><strong>${value}</strong>`;
      stats.append(item);
    }
    panel.append(stats);

    const areaBox = document.createElement("div");
    areaBox.className = "cult-area";
    appendGuideTargetClass(areaBox, "area");
    areaBox.innerHTML = `
      <div class="cult-area-name">Lv.${area.level} ${area.name}</div>
      <div class="cult-area-sub">${activeArea ? `洞窟：${activeArea.name} 第 ${caveLayer}/${caveLayerCount} 层，剩余 ${state.areaRemaining} 层` : `未锁定洞窟 · 本区域共 ${caveLayerCount} 层`} · ${deathText}</div>
      <div class="cult-area-sub">${lockedByLevel ? "等级不足，先升级再来。" : `危险度：${activeDangerText}`}</div>
    `;
    panel.append(areaBox);

    if (pendingDangerRank) {
      const dangerConfig = getDangerConfig(pendingDangerRank);
      const dangerBox = document.createElement("div");
      dangerBox.className = `cult-danger-confirm danger-${pendingDangerRank.toLowerCase()}`;
      dangerBox.innerHTML = `
        <div class="cult-danger-rank">${dangerConfig.label}</div>
        <div class="cult-danger-detail">
          <strong>${dangerConfig.description}洞窟</strong>
          <span>难度 x${dangerConfig.difficultyMultiplier} · 奖励/装备发现 x${dangerConfig.rewardMultiplier}</span>
        </div>
      `;
      const dangerActions = document.createElement("div");
      dangerActions.className = "cult-danger-actions";
      dangerActions.append(
        button({ label: "进入", action: confirmDungeonEntry }),
        button({ label: "取消", action: cancelDungeonEntry })
      );
      dangerBox.append(dangerActions);
      panel.append(dangerBox);
    }

    if (Date.now() < dungeonEnterEffectUntil) {
      const enterEffect = document.createElement("div");
      enterEffect.className = "cult-dungeon-enter-effect";
      panel.append(enterEffect);
    }

    if (state.deathUntil) {
      const reviveBox = document.createElement("div");
      reviveBox.className = "cult-revive";
      const reviveInfo = document.createElement("div");
      reviveInfo.className = "cult-revive-info";
      reviveInfo.innerHTML = `<strong>生命归零</strong><span>金币复活至少需要 ${GOLD_REVIVE_MIN}G；也可以消耗醒梦羽，或等待 ${formatDuration(state.deathUntil - Date.now())} 后自动恢复。</span>`;
      const reviveActions = document.createElement("div");
      reviveActions.className = "cult-revive-actions";
      reviveActions.append(
        button({ label: `清空金币 ${state.gold}G`, action: reviveByGold, disabled: state.gold < GOLD_REVIVE_MIN }),
        button({
          label: `醒梦羽 ${state.inventory.reviveFeather}`,
          action: reviveByItem,
          disabled: state.inventory.reviveFeather <= 0
        })
      );
      reviveBox.append(reviveInfo, reviveActions);
      panel.append(reviveBox);
    }

    const actions = document.createElement("div");
    actions.className = "cult-actions";
    const rewardButton = todayDone
      ? button({
        label: onlineRewardStatus.nextReward
          ? onlineRewardStatus.readyReward
            ? `领取${onlineRewardStatus.nextReward.minutes}分`
            : `在线${onlineRewardStatus.elapsedMinutes}/${onlineRewardStatus.nextReward.minutes}分`
          : "奖励已领完",
        action: claimOnlineReward,
        disabled: !onlineRewardStatus.readyReward
      })
      : button({ label: "每日签到", action: checkIn });
    appendGuideTargetClass(rewardButton, "checkIn");
    const exploreButton = button({ label: "探索一层", action: explore, disabled: Boolean(state.deathUntil) || lockedByLevel });
    appendGuideTargetClass(exploreButton, "explore");
    const shopButton = button({ label: shopAvailable ? "商店" : "Boss后商店", action: () => openDialog("shop"), disabled: !shopAvailable });
    appendGuideTargetClass(shopButton, "shop");
    const bagButton = button({ label: "背包", action: () => openDialog("bag") });
    appendGuideTargetClass(bagButton, "bag");
    actions.append(
      rewardButton,
      exploreButton,
      button({ label: "上一区", action: () => selectArea(-1), disabled: !canChangeArea || selectedAreaIndex <= 0 }),
      button({ label: "下一区", action: () => selectArea(1), disabled: !canChangeArea || selectedAreaIndex >= AREA_COUNT - 1 }),
      shopButton,
      bagButton
    );
    panel.append(actions);

    const log = document.createElement("div");
    log.className = "cult-log";
    appendGuideTargetClass(log, "log");
    log.role = "button";
    log.tabIndex = 0;
    log.addEventListener("click", () => openDialog("log"));
    log.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openDialog("log");
      }
    });
    for (const line of state.log.slice(0, COMPACT_LOG_ENTRY_COUNT)) {
      const entry = document.createElement("div");
      entry.textContent = line;
      log.append(entry);
    }
    panel.append(log);

    panelRoot.append(panel);
    renderDialog(panelRoot);
    renderGuide(panelRoot);
    saveState(state);
    saveUiState(uiState);
    if (Date.now() < dungeonEnterEffectUntil) {
      window.setTimeout(render, 1450);
    }
  }

  render();
  window.setInterval(render, 30 * 1000);

  return {
    getDebugState: () => ({
      areaCount: AREA_COUNT,
      eventsPerArea: EVENTS_PER_AREA,
      totalEvents: AREA_COUNT * EVENTS_PER_AREA,
      visible: panelVisible,
      dialog: activeDialog,
      state
    }),
    requestReset: resetForDebug,
    toggleVisible
  };
}
