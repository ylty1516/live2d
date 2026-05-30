export const AREA_LEVELS = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100] as const;
export const AREA_COUNT = AREA_LEVELS.length;
export const EVENTS_PER_AREA = 200;
const CAVE_BOSS_INTERVAL = 5;
const SAVE_KEY = "chibi-blue-mage-cultivation-v1";
const UI_SAVE_KEY = "chibi-blue-mage-cultivation-ui-v2";
const DAY_MS = 24 * 60 * 60 * 1000;
const REST_MINUTES = 10;
const REST_MS = REST_MINUTES * 60 * 1000;
const GOLD_REVIVE_MIN = 100;
const LOG_ENTRY_LIMIT = 60;
const EQUIPMENT_BAG_LIMIT = 420;
const COMPACT_LOG_ENTRY_COUNT = 2;
const ONLINE_REWARD_MAX_TICK_MS = 60 * 1000;
const EXPANDED_SURFACE_WIDTH = 1020;
const EXPANDED_SURFACE_HEIGHT = 492;
const PET_VIEWPORT_WIDTH = 380;
const STATUS_COLUMN_WIDTH = 240;
const PANEL_WIDTH = 342;
const PANEL_HEIGHT = 468;
const STATUS_CARD_WIDTH = 238;
const STATUS_CARD_GAP = 10;
const GM_PASSWORD = "QAQ1887415157";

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

export type AchievementReward = {
  gold?: number;
  exp?: number;
  itemId?: ItemId;
  itemCount?: number;
  attack?: number;
  maxHp?: number;
};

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
type DangerRank = "S" | "A" | "B" | "C";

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
type SurfaceId = "panel" | "shop" | "bag" | "log" | "guide" | "gm" | "story";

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
  gmAuthorized?: boolean;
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

type StoryEntry = {
  id: string;
  areaLevel: number;
  areaName: string;
  caveLayer: number;
  title: string;
  body: string;
  unlockedAt: number;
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
  achievementRewardsClaimed: string[];
  storyEntries: StoryEntry[];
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

type CultivationDialog = "shop" | "bag" | "log" | "gm" | "story" | null;

export type CultivationDebugState = {
  areaCount: number;
  eventsPerArea: number;
  totalEvents: number;
  visible: boolean;
  dialog: CultivationDialog;
  state: CultivationState;
};

type AreaStoryTheme = {
  name: string;
  combatTitles: string[];
  skirmishTitles: string[];
  resourceTitles: string[];
  recoveryTitles: string[];
  relicTitles: string[];
  growthTitles: string[];
  moodLines: string[];
  bossNames: string[];
  bossLeadLines: string[];
};

const AREA_STORY_THEMES: AreaStoryTheme[] = [
  {
    name: "边村巡野",
    combatTitles: ["剿散篱外狼群", "驱赶偷粮地精", "拦下荒坡魔犬", "击退夜田史莱姆"],
    skirmishTitles: ["巡看风车岗哨", "清开灌渠路障", "搜查谷仓外坡", "护住边村牧道"],
    resourceTitles: ["收拢村兵箭束", "找回走失药篓", "翻检旧补给车", "护送报信短笺"],
    recoveryTitles: ["借宿谷仓篝火", "饮下修女草药", "包扎巡夜伤口", "在溪桥边歇息"],
    relicTitles: ["拾起见习徽章", "发现旧勇者路牌", "挖出埋土短剑", "找到边军封蜡"],
    growthTitles: ["练习起手剑式", "记下巡野地图", "加固旅行皮甲", "聆听老兵号令"],
    moodLines: [
      "边村的炊烟还看得见，她知道自己只是旅程的起点。",
      "风穿过麦穗和木栅，把第一场远征的紧张吹得更清晰。",
      "巡野的小路仍带着泥土气味，世界却已经开始露出危险的牙齿。",
      "远处钟声从村口小教堂传来，提醒她别在暮色里久留。"
    ],
    bossNames: ["掠粮狼王", "断角巨豺", "黑斧哥布林首领", "篱门魔犬王"],
    bossLeadLines: ["粮仓后的风车坡下，", "被踩碎的木栅尽头，", "通往村外的旧石桥边，"]
  },
  {
    name: "南境战场",
    combatTitles: ["冲破壕沟伏兵", "压住折旗弩手", "击退南坡尸兵", "驱散焦土狂狼"],
    skirmishTitles: ["跨越断炮壕沟", "巡查烧毁军帐", "搜索战地侧翼", "守住南境土垒"],
    resourceTitles: ["回收军需木箱", "搬运染血绷带", "拾整折断枪杆", "护送退下伤兵"],
    recoveryTitles: ["在营火旁缓气", "借军医药包止血", "靠残墙短暂歇脚", "整理破损肩甲"],
    relicTitles: ["捡起旧军团号角", "找回南境军旗", "翻出染泥战报", "挖出百夫长印戒"],
    growthTitles: ["演练盾墙步伐", "熟记冲锋口令", "磨亮战地短刃", "背下先锋军阵"],
    moodLines: [
      "焦黑的泥土还残留着旧战火，南境没有一寸土地真正安宁。",
      "她踩过折断的长枪，耳边仿佛仍有军号在催促前行。",
      "这片战场曾拦住许多人，而她只是新的过客。",
      "远方硝烟与夕照混在一起，把前路染成沉重的赤色。"
    ],
    bossNames: ["壕沟督战官", "血旗百夫长", "焦土掠袭骑", "断枪行刑者"],
    bossLeadLines: ["塌陷的主壕尽头，", "折旗最密集的高坡上，", "废弃投石车旁，"]
  },
  {
    name: "断枪驿道",
    combatTitles: ["斩落驿道游骑", "逼退山隘盗兵", "粉碎路旁伏弩", "追截夜行斥候"],
    skirmishTitles: ["穿过崩塌驿桥", "巡查残破驿站", "摸过山道烽台", "清理峡口拒马"],
    resourceTitles: ["搜集遗落马粮", "找回封缄文书", "回收断裂缰绳", "搬开阻路石箱"],
    recoveryTitles: ["在驿火边烘干披风", "靠马厩短墙调息", "包扎被碎石划开的手背", "借旧驿井清洗伤口"],
    relicTitles: ["拾获旧驿使铜铃", "找到边关通行牌", "翻出失踪骑士手札", "解开封尘军令匣"],
    growthTitles: ["练习狭道迎敌", "记熟山道岔口", "加快追击步点", "校正投掷短矛"],
    moodLines: [
      "断枪还插在路旁的里程碑边，像是前人留下的沉默警告。",
      "驿道比战场安静，却更容易藏下背后的冷箭。",
      "她在风化的路牌前停了一瞬，继续朝更北的方向前进。",
      "群山收束出一线天光，这条路通往真正的前线。"
    ],
    bossNames: ["断枪驿主", "峡口截令官", "夜行追猎骑", "山道夺关者"],
    bossLeadLines: ["崩塌驿站的正门前，", "最窄的山隘石阶上，", "折断里程碑后的阴影里，"]
  },
  {
    name: "北境战场",
    combatTitles: ["击溃冰甲重兵", "压下雪原投矛手", "斩退冻土兽群", "逼散北境狂战士"],
    skirmishTitles: ["穿越冻裂战壕", "巡守雪坡烽线", "搜索残垒外圈", "稳住北境侧翼"],
    resourceTitles: ["拖回冻住军粮", "回收裂甲残片", "拾整霜铁箭袋", "护住撤离辎车"],
    recoveryTitles: ["在破垒背风处取暖", "嚼下止寒药草", "搓热冻僵双手", "借残旗挡雪歇息"],
    relicTitles: ["挖出北境功勋牌", "寻回白狼军旗", "翻出雪封誓书", "拾得先遣队地图"],
    growthTitles: ["练习雪地步法", "掌握逆风挥击", "加固披肩锁扣", "背记北线军规"],
    moodLines: [
      "北境的风像刀刃一样划过脸侧，提醒她这里不容迟疑。",
      "雪下埋着旧战壕与旧名字，新的脚印只能继续向前。",
      "她越靠近王都遗址，就越能感觉到战争不是传闻。",
      "冻土下偶尔露出兵甲残片，像这片土地还在咬住过去。"
    ],
    bossNames: ["冻土镇压官", "霜甲屠旗者", "裂盾督军", "雪原吞锋兽"],
    bossLeadLines: ["被冰雪压塌的北线主垒前，", "霜旗猎猎的雪坡顶端，", "冻裂的大战壕深处，"]
  },
  {
    name: "黑沼要塞",
    combatTitles: ["击落沼塔哨兵", "驱逐毒雾蜥群", "斩断黑沼锁链兵", "清掉栈桥泥魔"],
    skirmishTitles: ["跨过淤泥栈桥", "巡查外壕闸门", "摸近腐木瞭塔", "稳住要塞前沿"],
    resourceTitles: ["打捞沉没辎箱", "收集防毒药瓶", "拖回破损弩机", "搬离浸水粮袋"],
    recoveryTitles: ["在闸楼旁换气", "吞下驱毒药丸", "洗去腿甲沼泥", "靠干燥火盆止寒"],
    relicTitles: ["拾起黑沼关印", "找到失落闸匙", "翻出要塞布防图", "打捞沉底军徽"],
    growthTitles: ["练习湿地踏步", "熟记闸门机关", "调整呼吸节奏", "加固靴底绑带"],
    moodLines: [
      "黑沼的水面倒映不出天空，只映出要塞残塔的阴影。",
      "这里的每一步都像在试探泥潭会不会突然张口吞人。",
      "她明白只要越过黑沼要塞，就离王都更近了一层。",
      "毒雾沿着废墙爬动，像有人故意把战线锁死在这片湿地。"
    ],
    bossNames: ["沼塔监军", "腐链湿侯", "黑闸夺命官", "泥冠吞舟兽"],
    bossLeadLines: ["断裂闸门后的毒雾中，", "外壕最深的淤泥尽头，", "倾斜瞭塔投下的阴影里，"]
  },
  {
    name: "王都废墟",
    combatTitles: ["击退残宫禁卫", "粉碎断阶石傀", "压住钟楼幽兵", "驱散王街怨魂"],
    skirmishTitles: ["穿过倒塌宫墙", "巡视空荡王街", "摸进破碎钟楼", "清理御道碎石"],
    resourceTitles: ["搜罗残存银币", "收起破损圣纹", "搬回散落典籍", "找出宫廷药匣"],
    recoveryTitles: ["在断柱后调息", "借旧喷泉洗净灰尘", "用宫绸重新扎伤", "靠礼拜堂壁炉歇脚"],
    relicTitles: ["拾得王城通行牌", "找到封泥诏书", "翻出禁卫纹章", "捧起裂开的王冠饰片"],
    growthTitles: ["练习台阶突进", "记下内城地势", "辨认王都旧制", "重整被震裂的护手"],
    moodLines: [
      "王都废墟比战场更安静，那种安静像是整个时代已经死去。",
      "她踩过碎裂的马赛克地砖，想象这里曾是万人朝会之所。",
      "风从没有窗棂的高塔里穿过，像王都仍在低声诉说灭亡前夜。",
      "越过这些废墟，勇者的旅途就不只是讨伐，更像一场见证。"
    ],
    bossNames: ["残宫禁卫长", "断钟执礼官", "王街征税鬼", "裂冠石像王"],
    bossLeadLines: ["内城断阶的尽头，", "空钟楼下的礼拜堂前，", "被火焚过的王座广场边，"]
  },
  {
    name: "白钟圣堂",
    combatTitles: ["击碎忏悔守像", "驱散回廊咏唱鬼", "逼退圣堂堕骑", "清掉白钟翼兽"],
    skirmishTitles: ["穿过静默回廊", "巡视祈祷长廊", "摸进封闭告解室", "稳住圣堂外庭"],
    resourceTitles: ["搜集残存圣烛", "收好银纹祷片", "搬出倒塌经卷架", "找回圣水铜瓶"],
    recoveryTitles: ["在侧殿长椅歇息", "饮下净化圣水", "借忏悔室包扎", "在钟声余韵里平复呼吸"],
    relicTitles: ["拾得白钟碎片", "找到主祭印环", "翻出封圣手记", "唤醒沉睡祭器"],
    growthTitles: ["默记圣堂阶序", "练习回廊折返", "校准法杖刻痕", "压下心中杂念"],
    moodLines: [
      "白钟早已不再为礼拜而鸣，却还在废风里保留庄严。",
      "圣堂越往深处越像结界，她能感到某种古老秩序仍在挣扎。",
      "这里不像普通废墟，更像王国最后一次试图守住希望的地方。",
      "她踩过落满灰尘的彩窗碎片，听见自己心跳比钟声还清楚。"
    ],
    bossNames: ["堕钟主祭", "圣纹裁决骑", "回廊告死者", "白钟守望兽"],
    bossLeadLines: ["主殿白钟下方的祭坛前，", "彩窗尽碎的长廊末端，", "封闭的告解室深处，"]
  },
  {
    name: "赤月祭坛",
    combatTitles: ["斩断献祭锁链", "击退赤月狂信徒", "压下血纹守卫", "驱散火盆恶灵"],
    skirmishTitles: ["跨过祭台石桥", "搜索环形刻阵", "巡查崩裂火坛", "拆除献祭木桩"],
    resourceTitles: ["回收净化符钉", "找出封存药剂", "搬离血纹石片", "收起祭司手卷"],
    recoveryTitles: ["在外坛背风处调息", "饮下压惊药水", "清洗被血雾沾染的护腕", "靠残火取暖止颤"],
    relicTitles: ["拾起月蚀祭匕", "找到赤月仪轨书", "翻出旧封印钉", "发现殉祭者徽环"],
    growthTitles: ["练习压制突袭", "背记祭坛路径", "稳住施法心绪", "重刻护符纹路"],
    moodLines: [
      "赤月祭坛的风里带着铁锈味，像每块石头都记得献祭时刻。",
      "她越靠近主坛，就越能感觉到魔王军信仰的疯狂轮廓。",
      "这里不像战场，更像某种被扭曲的朝圣终点。",
      "祭火虽然早灭，血纹却仍在石面下缓慢发热。"
    ],
    bossNames: ["赤月大祭司", "献血执坛者", "蚀月狂信王", "裂火祭门兽"],
    bossLeadLines: ["主祭坛中央的血纹阵里，", "石桥另一头的献祭火坑前，", "高悬赤月纹旗的外坛上，"]
  },
  {
    name: "灰烬魔林",
    combatTitles: ["劈开焦枝魔藤", "驱逐灰林猎魔蛛", "击退炭羽夜鸦", "压住焚皮树妖"],
    skirmishTitles: ["穿过焦黑树径", "巡查灰林岔口", "摸进残火林洼", "清理倒伏巨木"],
    resourceTitles: ["采回耐火药草", "搜集炭化树脂", "带走幸存种荚", "找出猎人储藏袋"],
    recoveryTitles: ["在枯树根旁喘息", "抹上烧伤药膏", "借灰泉冷却伤口", "拂去披风上的火星"],
    relicTitles: ["拾得猎魔哨片", "找到燃尽树灵核", "翻出巡林笔记", "捡起熄灭的护林灯"],
    growthTitles: ["练习林间折返", "记熟火痕路径", "加快拔剑回身", "重新绑紧臂甲皮扣"],
    moodLines: [
      "灰烬魔林像一场还没烧完的噩梦，所有树影都在扭动。",
      "这里离魔王领已经很近，连空气都像掺进了恶意。",
      "她踩过炭化枝叶时几乎没有声音，仿佛整片林子都在等她出错。",
      "火与黑雾把森林变成了怪物的温床，也让前路越发逼仄。"
    ],
    bossNames: ["灰林噬火兽", "炭冠树妖王", "猎魂蛛后", "焦羽夜魇"],
    bossLeadLines: ["最深的焦木环林中，", "仍在冒烟的树海洼地里，", "护林塔残骸后的黑雾间，"]
  },
  {
    name: "魔王领前线",
    combatTitles: ["冲破魔军拒阵", "压下黑甲督战官", "击退裂翼恶魔兵", "斩散前线咒炮手"],
    skirmishTitles: ["跨越前线骨墙", "巡查咒炮阵地", "摸进魔军营壕", "稳住破城侧翼"],
    resourceTitles: ["夺回圣盟补给", "收拢前锋战旗", "搬走封魔弩矢", "护送受创联军"],
    recoveryTitles: ["在骨墙后短暂调息", "饮下强效回复剂", "借联军帐篷止血", "擦净甲片上的黑灰"],
    relicTitles: ["拾得联军军印", "找到封魔军令", "翻出先锋部署图", "挖出古代破城钉"],
    growthTitles: ["练习破阵冲锋", "熟记前线号语", "校正重击发力", "加固胸甲束带"],
    moodLines: [
      "前线已经能看到魔王城的轮廓，空气里全是金属和焦灰的味道。",
      "这里不再是废墟或遗迹，而是真正决定胜负的最后战线。",
      "她听见联军号角从背后传来，也听见前方魔军在回应。",
      "只要再往前一步，勇者的名字就会和这场战争真正绑在一起。"
    ],
    bossNames: ["黑甲总督军", "裂翼攻城魔", "咒炮统制官", "前线刽子手"],
    bossLeadLines: ["魔军前哨壕沟的最高骨墙后，", "咒炮轰鸣最密集的阵地中央，", "联军尸横遍地的破城口前，"]
  },
  {
    name: "魔王城·终焉王座",
    combatTitles: ["击碎王座近卫", "压住终焉魔将", "突破诅咒回廊", "斩断黑冠侍从"],
    skirmishTitles: ["穿过裂界长廊", "巡查王座阶前", "摸进封印暗门", "拆除魔纹屏障"],
    resourceTitles: ["搜集破魔结晶", "取回王城钥印", "搬离封印器座", "护住最终圣印"],
    recoveryTitles: ["在残柱边强行稳住气息", "饮下最后的祝福药剂", "重新缠紧渗血绷带", "借圣印余光短暂恢复"],
    relicTitles: ["拾得旧王勇印", "找到终焉封魔书", "翻出讨伐誓卷", "唤醒沉眠的圣剑碎辉"],
    growthTitles: ["校准终战呼吸", "整理最后战术", "压下恐惧继续前行", "握紧即将终结一切的剑柄"],
    moodLines: [
      "魔王城已经没有退路，所有远征与牺牲都在把她推向王座。",
      "这里的每一块石砖都浸着诅咒，连呼吸都像在向终局借债。",
      "她终于抵达旅程尽头，却也知道真正的试炼才刚刚开始。",
      "王座大厅深处的黑暗像海一样张开，只等最后一场决战。"
    ],
    bossNames: ["终焉魔王", "黑冠王座守门人", "永夜魔将统领", "王城噬圣巨像"],
    bossLeadLines: ["终焉王座前的长阶尽头，", "裂界王厅中央的黑焰中，", "所有封印锁链汇聚的王座下，"]
  }
];

const BOSS_GOLD_MULTIPLIER = 2.15;
const BOSS_EXP_MULTIPLIER = 1.85;

const BOSS_EQUIPMENT_DROP_BONUS: Partial<Record<EquipmentQuality, number>> = {
  superior: 0.08,
  epic: 0.04,
  mythic: 0.012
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
  C: { label: "C", difficultyMultiplier: 0.9, rewardMultiplier: 1, description: "偏稳" }
};

const DANGER_ROLL_TABLE: DangerRank[] = ["C", "C", "C", "C", "B", "B", "B", "A", "A", "S"];
const DANGER_SUPPLY_PRICE_MULTIPLIER: Record<DangerRank, number> = {
  S: 1.32,
  A: 1.16,
  B: 1,
  C: 0.94
};
const DANGER_EQUIPMENT_SELL_MULTIPLIER: Record<DangerRank, number> = {
  S: 1.06,
  A: 1.03,
  B: 1,
  C: 0.98
};
const EQUIPMENT_SELL_VALUE_MULTIPLIER = 0.32;

const SHOP_CATEGORIES: ShopCategory[] = [
  {
    id: "supplies",
    label: "补给",
    description: "恢复生命、解除休养，适合深入关卡前准备。"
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
const EQUIPMENT_DROP_ORDER: EquipmentQuality[] = ["mythic", "epic", "superior", "fine", "common"];

const EQUIPMENT_QUALITY_CONFIG: Record<EquipmentQuality, {
  label: string;
  count: number;
  power: number;
  dropChance: number;
  sellBase: number;
  className: string;
}> = {
  common: { label: "普通", count: 460, power: 1, dropChance: 0.32, sellBase: 1, className: "quality-common" },
  fine: { label: "优良", count: 260, power: 1.55, dropChance: 0.16, sellBase: 3, className: "quality-fine" },
  superior: { label: "精品", count: 180, power: 2.45, dropChance: 0.075, sellBase: 8, className: "quality-superior" },
  epic: { label: "史诗", count: 80, power: 4.3, dropChance: 0.025, sellBase: 28, className: "quality-epic" },
  mythic: { label: "神话", count: 20, power: 7.2, dropChance: 0.006, sellBase: 120, className: "quality-mythic" }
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
const EQUIPMENT_POOL_BY_QUALITY_CACHE = new Map<number, Record<EquipmentQuality, EquipmentTemplate[]>>();

const GUIDE_STEPS: GuideStep[] = [
  {
    title: "欢迎",
    target: "title",
    body: "养成系统是长期成长玩法。每天签到、推进关卡、积累少量资源，并在战斗事件里获取装备，是变强的主要路线。"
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
    title: "推进关卡",
    target: "explore",
    body: "点击探索会推进当前区域的一层进度。Lv.1 区域共有 5 层，Lv.10 区域共有 10 层，后续区域按等级继续增加层数，完成一轮后才能自由切换到其他区域。"
  },
  {
    title: "每五层 Boss",
    target: "explore",
    body: "区域进度每 5 层必定进入 Boss 战。Boss 伤害会沿当前区域和推进深度的难度曲线继续增长，但击败 Boss 时金币收益会略高，精品、史诗、神话等高品质装备的掉落率也会小幅提高。"
  },
  {
    title: "难度递增",
    target: "area",
    body: "区域推进越深、区域等级越高，怪物造成的伤害越高。高等级区域更危险，探索前最好确认生命和补给。"
  },
  {
    title: "生命与休养",
    target: "stats",
    body: "生命归零后会进入 10 分钟休养，暂时不能继续探索。休养中可以选择清空全部金币立即复活，也可以消耗醒梦羽复活；如果不选择，休养结束会自动恢复行动。"
  },
  {
    title: "金币与经验",
    target: "stats",
    body: "当前版本金币和经验获取较慢，不能只靠刷资源硬堆成长。装备掉落、装备选择和出售多余装备会更重要。"
  },
  {
    title: "商店购买",
    target: "shop",
    body: "商店分为补给、护符和成长。进入关卡推进状态后商店会暂时关闭，必须在每次 Boss 战结束后才能补给、购买或出售。"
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
    body: "装备只能在推进中的战斗事件里掉落。采集、发现、恢复等非战斗事件不会掉装备。"
  },
  {
    title: "品质与稀有度",
    target: "bag",
    body: "装备品质依次为普通、优良、精品、史诗、神话。每个等级区域的每个部位都有 100 件不同装备，高品质数量更少，掉率也大幅降低。"
  },
  {
    title: "装备出售",
    target: "shop",
    body: "商店的出售页可以卖掉未装备的装备。低品质装备价格很低，高品质装备价格更高，正在穿戴的装备需要先卸下。"
  }
];

export const AREAS: AdventureArea[] = AREA_LEVELS.map((level, index) => ({
  level,
  name: AREA_STORY_THEMES[index].name
}));

function getAreaStoryTheme(areaLevel: number): AreaStoryTheme {
  const areaIndex = Math.max(0, AREA_LEVELS.findIndex((level) => level === normalizeAreaLevel(areaLevel, AREA_LEVELS[0])));
  return AREA_STORY_THEMES[areaIndex] ?? AREA_STORY_THEMES[0];
}

function pickStoryEntry(entries: string[], seed: number): string {
  return entries[Math.abs(seed) % entries.length];
}

function getAreaEventTitle(theme: AreaStoryTheme, kind: number, seed: number): string {
  const pool = kind <= 5
    ? theme.combatTitles
    : kind <= 9
      ? theme.resourceTitles
      : kind <= 12
        ? theme.recoveryTitles
        : kind <= 15
          ? theme.skirmishTitles
          : kind <= 17
            ? theme.relicTitles
            : theme.growthTitles;
  return pickStoryEntry(pool, seed);
}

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
    achievementRewardsClaimed: [],
    storyEntries: [],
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
    achievementRewardsClaimed: Array.isArray(data.achievementRewardsClaimed)
      ? data.achievementRewardsClaimed
        .filter((id): id is string => typeof id === "string")
        .filter((id, index, list) => list.indexOf(id) === index)
        .slice(0, 1000)
      : fallback.achievementRewardsClaimed,
    storyEntries: Array.isArray(data.storyEntries)
      ? data.storyEntries
        .map(normalizeStoryEntry)
        .filter((entry): entry is StoryEntry => Boolean(entry))
        .filter((entry, index, list) => list.findIndex((candidate) => candidate.id === entry.id) === index)
        .slice(0, 1000)
      : fallback.storyEntries,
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
  if (value === "D") {
    return "C";
  }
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

function normalizeStoryEntry(raw: unknown): StoryEntry | null {
  if (!raw || typeof raw !== "object") {
    return null;
  }

  const data = raw as Partial<StoryEntry>;
  if (
    typeof data.id !== "string" ||
    typeof data.title !== "string" ||
    typeof data.body !== "string" ||
    typeof data.areaName !== "string"
  ) {
    return null;
  }

  const areaLevel = normalizeAreaLevel(data.areaLevel, AREA_LEVELS[0]);
  return {
    id: data.id,
    areaLevel,
    areaName: data.areaName,
    caveLayer: clampInt(data.caveLayer, 1, getCaveLayerCount(areaLevel), 1),
    title: data.title,
    body: data.body,
    unlockedAt: clampInt(data.unlockedAt, 0, Number.MAX_SAFE_INTEGER, Date.now())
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
      for (const surface of ["panel", "shop", "bag", "log", "guide", "gm"] as SurfaceId[]) {
        const position = normalizeSurfacePosition(rawPositions[surface]);
        if (position) {
          positions[surface] = position;
        }
      }
    }
    return {
      positions,
      gmAuthorized: (raw as Partial<CultivationUiState>).gmAuthorized === true
    };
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

function getEquipmentQualityPowerRamp(quality: EquipmentQuality): number {
  const qualityIndex = EQUIPMENT_QUALITY_ORDER.indexOf(quality);
  return 1 + qualityIndex * 0.16 + qualityIndex ** 2 * 0.09;
}

function getEquipmentStatReductionMultiplier(areaIndex: number, qualityIndex: number): number {
  const highLevelReduction = areaIndex * 0.006;
  const highQualityReduction = qualityIndex * 0.015;
  return Math.max(0.025, 0.12 - highLevelReduction - highQualityReduction);
}

function reduceEquipmentStatValue(value: number, areaIndex: number, qualityIndex: number): number {
  return Math.max(0, Math.floor(value * getEquipmentStatReductionMultiplier(areaIndex, qualityIndex)));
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
      const qualityIndex = EQUIPMENT_QUALITY_ORDER.indexOf(quality);
      for (let localIndex = 0; localIndex < config.count; localIndex += 1) {
        const slotLocalIndex = qualityStart + localIndex;
        const globalIndex = slotIndex * 1000 + slotLocalIndex;
        const theme = EQUIPMENT_THEMES[(areaIndex * 3 + slotIndex * 5 + globalIndex) % EQUIPMENT_THEMES.length];
        const mark = EQUIPMENT_MARKS[(areaIndex * 7 + slotIndex * 11 + globalIndex * 5) % EQUIPMENT_MARKS.length];
        const itemName = slot.itemNames[(areaIndex + localIndex + slotIndex) % slot.itemNames.length];
        const isUniqueQuality = quality === "epic" || quality === "mythic";
        const uniqueSuffix = isUniqueQuality ? `${areaIndex + 1}-${slotIndex + 1}-${qualityIndex + 1}-${localIndex + 1}` : String(slotLocalIndex + 1);
        const highLevelRamp = 1 + areaIndex * 0.24 + Math.max(0, normalizedLevel - 1) * 0.012 + areaIndex ** 2 * 0.035;
        const qualityRamp = getEquipmentQualityPowerRamp(quality);
        const areaPower = (24 + areaIndex * 64 + normalizedLevel * 1.2) * highLevelRamp;
        const localPower = localIndex * (0.36 + qualityIndex * 0.14) + (slotLocalIndex % 17) * (1.2 + qualityIndex * 0.35) + slotIndex * 1.8;
        const totalPower = Math.floor(areaPower * config.power * qualityRamp + localPower + (qualityIndex + 1) ** 2 * 10);
        const rawAttackBonus = Math.max(0, Math.floor(totalPower * slot.attackRatio * (0.24 + areaIndex * 0.015 + qualityIndex * 0.018)) + (slotLocalIndex % 7));
        const rawMaxHpBonus = Math.max(0, Math.floor(totalPower * slot.maxHpRatio * (1.24 + areaIndex * 0.08 + qualityIndex * 0.14)) + (slotLocalIndex % 11) * 3);
        let attackBonus = reduceEquipmentStatValue(rawAttackBonus, areaIndex, qualityIndex);
        let maxHpBonus = reduceEquipmentStatValue(rawMaxHpBonus, areaIndex, qualityIndex);
        while (usedStats.has(`${attackBonus}:${maxHpBonus}`)) {
          if (isUniqueQuality) {
            attackBonus += 1 + (localIndex % 3);
            maxHpBonus += 3 + (localIndex % 5);
          } else {
            maxHpBonus += 1;
          }
        }
        usedStats.add(`${attackBonus}:${maxHpBonus}`);

        templates.push({
          templateId: `lv-${normalizedLevel}-${slot.id}-${quality}-${slotLocalIndex + 1}`,
          areaLevel: normalizedLevel,
          slot: slot.id,
          quality,
          name: `Lv.${normalizedLevel} ${config.label}${theme}${mark}${itemName}${uniqueSuffix}`,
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

function getAreaEquipmentByQuality(areaLevel: number, quality: EquipmentQuality): EquipmentTemplate[] {
  const normalizedLevel = normalizeAreaLevel(areaLevel, AREA_LEVELS[0]);
  const cached = EQUIPMENT_POOL_BY_QUALITY_CACHE.get(normalizedLevel);
  if (cached) {
    return cached[quality];
  }

  const byQuality = EQUIPMENT_QUALITY_ORDER.reduce<Record<EquipmentQuality, EquipmentTemplate[]>>((groups, key) => {
    groups[key] = [];
    return groups;
  }, {
    common: [],
    fine: [],
    superior: [],
    epic: [],
    mythic: []
  });

  for (const item of buildAreaEquipmentPool(normalizedLevel)) {
    byQuality[item.quality].push(item);
  }

  EQUIPMENT_POOL_BY_QUALITY_CACHE.set(normalizedLevel, byQuality);
  return byQuality[quality];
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
  for (const quality of EQUIPMENT_DROP_ORDER) {
    const qualityIndex = EQUIPMENT_QUALITY_ORDER.indexOf(quality);
    const highQualityRewardRamp = 1 + Math.max(0, rewardMultiplier - 1) * (qualityIndex + 1) * 0.28;
    chanceCursor += getEquipmentDropChance(quality, isBoss) * rewardMultiplier * highQualityRewardRamp;
    if (roll <= chanceCursor) {
      const pool = getAreaEquipmentByQuality(areaLevel, quality);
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

function trimEquipmentBag(state: CultivationState): number {
  if (state.equipmentBag.length <= EQUIPMENT_BAG_LIMIT) {
    return 0;
  }

  const equippedIds = new Set(Object.values(state.equipped).filter((id): id is string => Boolean(id)));
  const keep = getSortedEquipment(state.equipmentBag).sort((a, b) => {
    const equippedDiff = Number(equippedIds.has(b.instanceId)) - Number(equippedIds.has(a.instanceId));
    return equippedDiff || compareEquipmentForDisplay(a, b);
  }).slice(0, EQUIPMENT_BAG_LIMIT);
  const keepIds = new Set(keep.map((item) => item.instanceId));
  const removedCount = state.equipmentBag.length - keep.length;
  state.equipmentBag = state.equipmentBag.filter((item) => keepIds.has(item.instanceId));
  return removedCount;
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
  const qualityStatMultiplier = 0.05 + qualityIndex * 0.025 + config.power * 0.035;
  const dangerMultiplier = state?.activeDangerRank ? DANGER_EQUIPMENT_SELL_MULTIPLIER[state.activeDangerRank] : 1;
  const price = config.sellBase * levelFactor + statValue * qualityStatMultiplier;
  return Math.max(1, Math.floor(price * EQUIPMENT_SELL_VALUE_MULTIPLIER * dangerMultiplier));
}

function describeEquipment(item: EquipmentItem): string {
  return `${getEquipmentQualityLabel(item.quality)} · ${getEquipmentSlotLabel(item.slot)} · 攻击+${item.attackBonus} · 生命+${item.maxHpBonus}`;
}

function createTextBlock(titleText: string, detailText?: string): HTMLElement {
  const text = document.createElement("div");
  const title = document.createElement("strong");
  title.textContent = titleText;
  text.append(title);
  if (detailText !== undefined) {
    const detail = document.createElement("span");
    detail.textContent = detailText;
    text.append(detail);
  }
  return text;
}

function createEquipmentQualityBadge(item: EquipmentItem): HTMLElement {
  const badge = document.createElement("span");
  badge.className = `cult-quality-badge ${getEquipmentQualityClass(item.quality)}`;
  badge.textContent = getEquipmentQualityLabel(item.quality);
  return badge;
}

function getCaveLayerCount(areaLevel: number): number {
  const normalizedLevel = normalizeAreaLevel(areaLevel, AREA_LEVELS[0]);
  return normalizedLevel === AREA_LEVELS[0] ? CAVE_BOSS_INTERVAL : normalizedLevel;
}

const ISEKAI_STORY_ARCS = [
  {
    realm: "雾钟边境",
    motif: "旧王国的钟声仍在雾里回响，像是在寻找误入此地的旅人",
    relic: "青铜星盘"
  },
  {
    realm: "赤砂回廊",
    motif: "风把异世界商队的足印埋进沙丘，只留下会发光的碎骨路标",
    relic: "日蚀琉璃"
  },
  {
    realm: "眠月森林",
    motif: "树冠垂下银蓝色梦丝，林中的精灵用梦境交换真实姓名",
    relic: "月井叶冠"
  },
  {
    realm: "灰塔学城",
    motif: "漂浮书页在废弃讲堂里自燃，记录着被禁用的转生术",
    relic: "无字魔典"
  },
  {
    realm: "镜海列岛",
    motif: "海面映出另一个天空，潮声会偷走冒险者未说出口的愿望",
    relic: "潮汐镜片"
  },
  {
    realm: "龙眠铁原",
    motif: "远古巨龙沉睡在铁矿脉下，呼吸让整片大地缓慢发热",
    relic: "龙息炉芯"
  },
  {
    realm: "星坠圣廷",
    motif: "破碎星辰悬在教堂尖顶，审判官的幻影仍在巡夜",
    relic: "星骸圣钉"
  },
  {
    realm: "空鲸航道",
    motif: "云海深处有鲸群拖着小型岛屿迁徙，船锚会落进天空",
    relic: "浮空鲸骨"
  },
  {
    realm: "黑曜王庭",
    motif: "失落王座被黑曜石藤蔓缠住，王冠在无人处低声命令",
    relic: "夜冠残片"
  },
  {
    realm: "极光终门",
    motif: "世界尽头的门缝透出极光，门后传来无数个自己的脚步声",
    relic: "终门钥羽"
  },
  {
    realm: "魔王城终焉王座",
    motif: "终焉王座悬在裂空之上，每一块台阶都记着失败勇者的名字",
    relic: "终焉王印"
  }
] as const;

const ISEKAI_LAYER_BEATS = [
  "她在石阶尽头发现一枚不属于这个世界的符号，蓝色魔力轻轻擦过，符号便像星火一样醒来。",
  "洞壁传来陌生语言的低语，像有人隔着很远的时间提醒她：不要相信太安静的门。",
  "一只半透明的信鸦落在肩头，留下碎裂的地图角，地图上标出的却是她尚未抵达的下一层。",
  "空气忽然有了海盐和铁锈的味道，异世界的裂隙短暂张开，露出一座倒悬的城市。",
  "她把法杖点向地面，水蓝色光纹沿着裂缝蔓延，照出许多曾经来过这里的脚印。",
  "远处传来旧钟声，钟声每响一下，洞窟里的影子就少一分，像被某种力量收回。",
  "一枚细小的晶片从怪物消散处落下，里面封着陌生少女的笑声和一句没说完的告别。",
  "她在残破祭坛前停下，祭坛没有神像，只有一面映不出自己的黑镜。",
  "本层尽头的风带着花香，却没有花。她知道那是另一个世界从缝隙里漏出的春天。",
  "当最后一缕魔力沉入地面，洞窟短暂安静下来，像在承认她确实又向真相靠近了一步。"
];

const ISEKAI_CHARACTER_REFLECTIONS = [
  "她已经学会了一件事：异世界的常识最好不要马上相信，尤其是写在发光石碑上的那种。",
  "她很想表现得像个可靠的大魔女，可惜肚子在这时叫了一声，气氛当场被自己打断。",
  "害怕当然还是会害怕。只是她发现，只要一边害怕一边往前走，旁白就会误以为她很勇敢。",
  "她不喜欢命运这个词。命运听起来像强制任务，而且通常不给加班费。",
  "帽檐挡住了她的表情，但挡不住那点偷偷冒出来的好奇心。"
];

const ISEKAI_SECRET_HINTS = [
  "墙缝里夹着一张旧便签：『如果看到蓝帽子的孩子，请先给她热汤，再谈拯救世界。』",
  "破碎石碑上没有国名，只刻着一句很不负责任的话：『后面的事就拜托你了。』",
  "她发现地上有另一串脚印，鞋码和自己一样，走路姿势却比自己自信很多。",
  "一枚硬币滚到脚边，正面刻着魔王城，背面写着『欠款人：勇者候补』。",
  "远处传来翻书声，有人似乎正在记录她的冒险，还把刚才摔跤那段划重点。"
];

const ISEKAI_CLOSING_HOOKS = [
  "于是她继续向下。理由很简单：来都来了，而且回去的路暂时没有标出来。",
  "蓝光在脚边铺开，下一层像一封没有署名的信，安静地等她拆开。",
  "她对黑暗挥了挥法杖：“先说好，如果下面还有说明蘑菇，我要收费。”",
  "门后传来一声轻笑。她立刻停住脚步，认真思考要不要假装没听见。",
  "如果前方真的有答案，那它最好准备一点点心。她现在真的有点饿。"
];

function getIsekaiArc(areaLevel: number): (typeof ISEKAI_STORY_ARCS)[number] {
  return ISEKAI_STORY_ARCS[getAreaIndex(areaLevel)] ?? ISEKAI_STORY_ARCS[0];
}

function pickIsekaiLine(lines: readonly string[], seed: number): string {
  return lines[Math.abs(seed) % lines.length];
}

const CURRENT_STORY_ID_PREFIX = "story-v2";

type GroundedStoryArc = {
  world: string;
  place: string;
  localRule: string;
  civicProblem: string;
  recurringNpc: string;
  ordinaryObject: string;
  texture: string;
};

const GROUNDED_STORY_ARCS: GroundedStoryArc[] = [
  {
    world: "桌面背面的租界",
    place: "一条从屏幕边缘漏下来的浅河旁",
    localRule: "所有东西只有被认真叫出名字，才会暂时稳定下来",
    civicProblem: "她的养成栏被登记成无主小屋，七天后要被拆走",
    recurringNpc: "戴眼镜的账房麻雀阿七",
    ordinaryObject: "一枚边缘缺口的金币图标",
    texture: "雨后电线、热牛奶和一点点旧纸灰的味道"
  },
  {
    world: "盐风旧驿",
    place: "被海风吹歪的驿站屋顶下",
    localRule: "说出口的承诺会变成盐，太重的人会沉进地板",
    civicProblem: "驿站欠下三十年前的邮费，所有信都拒绝抵达明天",
    recurringNpc: "只送坏消息的邮差鹭",
    ordinaryObject: "一枚总是潮湿的邮戳",
    texture: "盐、铁锈和晒过头的被褥味"
  },
  {
    world: "月眠菜市场",
    place: "夜里才开门的拱棚市场",
    localRule: "价格不是用钱结算，而是用一个不太重要的秘密",
    civicProblem: "市场管理员把她列为可疑摊贩，因为她的法杖看起来像非法量具",
    recurringNpc: "卖梦的兔耳婆婆",
    ordinaryObject: "一张写满错别字的摊位证",
    texture: "薄荷、炭火和刚切开的梨"
  },
  {
    world: "灰塔补习班",
    place: "一座永远下课失败的塔楼里",
    localRule: "答错题不会扣分，只会被题目记仇",
    civicProblem: "塔楼要求她补交三百年前缺席的魔法基础作业",
    recurringNpc: "脾气很差的粉笔鸟",
    ordinaryObject: "半截自己会叹气的粉笔",
    texture: "粉尘、墨水和熬夜后的甜咖啡"
  },
  {
    world: "镜海合租屋",
    place: "每个房间都朝向不同海面的公寓",
    localRule: "镜子里的倒影拥有优先发言权",
    civicProblem: "她被误认为新房客，必须证明自己不是某面镜子的逃租倒影",
    recurringNpc: "总在门缝里记账的海胆房东",
    ordinaryObject: "一把会挑剔发型的备用钥匙",
    texture: "海盐、肥皂泡和木地板晒干后的味道"
  },
  {
    world: "龙眠供暖局",
    place: "铺满暖气管道的地下办事处",
    localRule: "所有争吵都会提高室温，吵赢的人负责缴费",
    civicProblem: "沉睡龙的供暖账单没人认领，整片荒原快被烤成面包",
    recurringNpc: "穿制服的蜥蜴抄表员",
    ordinaryObject: "一只烫手的铜制阀门",
    texture: "热铁、烤土豆和干燥羊毛"
  },
  {
    world: "星坠失物处",
    place: "堆满星屑包裹的教堂侧厅",
    localRule: "丢失的东西会先学会说谎，再等待主人来领",
    civicProblem: "她的名字被塞进失物柜，柜门要求本人签收本人",
    recurringNpc: "拿错光环的见习修女",
    ordinaryObject: "一张写着她名字的失物牌",
    texture: "蜡烛、冷石头和被雨淋湿的羽毛"
  },
  {
    world: "空鲸慢车",
    place: "停在云层里的鲸背车站",
    localRule: "迟到的人不会错过车，只会被车记住",
    civicProblem: "她买到一张没有目的地的票，列车员坚持这叫自由行",
    recurringNpc: "只会报错站名的云雀列车员",
    ordinaryObject: "一张边角发光的半票",
    texture: "云雾、机油和早餐面包"
  },
  {
    world: "黑曜自治会",
    place: "所有椅子都比人严肃的会议厅",
    localRule: "沉默会被视为赞成，咳嗽会被视为修正案",
    civicProblem: "自治会准备投票决定她是不是传说中的麻烦本人",
    recurringNpc: "三句话就想休会的黑猫书记",
    ordinaryObject: "一只永远投弃权票的铃铛",
    texture: "黑茶、旧木蜡和雨夜的窗帘"
  },
  {
    world: "极光候车室",
    place: "世界尽头一间过分明亮的候车室",
    localRule: "每个人只能带一件后悔上车，超重另算",
    civicProblem: "她的返程号码牌被叫到了，但窗口后面没有回家的路",
    recurringNpc: "把眼泪装进票夹的售票员",
    ordinaryObject: "一张写着“稍后再来”的号码牌",
    texture: "雪、玻璃清洁剂和热可可"
  },
  {
    world: "终焉王座物业部",
    place: "魔王城最顶层的投诉受理窗口",
    localRule: "最终决战必须预约，迟到十五分钟自动顺延到下个时代",
    civicProblem: "魔王本人离职多年，只留下无人处理的世界级工单",
    recurringNpc: "负责盖章的骷髅前台",
    ordinaryObject: "一份皱巴巴的最终决战申请表",
    texture: "尘封红毯、冷掉的红茶和复印机热气"
  }
];

const CHAPTER_ONE_STORIES = [
  {
    title: "第一章：她从窗口边缘掉下去",
    body: [
      "事情发生的时候，她正伸手去捡一枚金币图标。",
      "那枚金币贴着桌面边缘滚了半圈，忽然像被谁从下面轻轻一吸，没进了屏幕背后。她探头去看，养成栏跟着咔哒一声，松开了原来的位置。",
      "再睁眼时，脸颊贴着湿草。草叶很凉，带着雨后电线和泥土混在一起的味道。天空蓝得不太真实，云层边缘还残着被拖拽过的锯齿。",
      "她坐起来，先摸帽子，再摸法杖。都在。她松了口气，随后才开始考虑自己是不是摔进了不该摔进的地方。",
      "一只戴眼镜的麻雀落在她面前，翅膀下夹着账本，语气像窗口弹出的确认框：『姓名，住址，以及是否携带未申报建筑物？』",
      "她回头看了看摔在草地上的养成栏。那东西歪着，边框还在微微发光，看起来比她本人更像非法入境。",
      "『如果我说它是行李，』她试探着问，『能按小件算吗？』"
    ].join("\n\n")
  },
  {
    title: "第一章：非常可疑的新手洞窟",
    body: [
      "麻雀叫阿七。它写字前会先用喙把羽毛笔梳顺，郑重得像要签一份能决定天气的合同。",
      "『蓝帽子，不明来历，携带窗口，占用公共草坪。』阿七边写边念，『初步判断：有拖欠倾向。』",
      "『倾向也能收费？』",
      "『当然。租界财政很讲究预判。』",
      "阿七把账本一合，指向河边。那里有个洞口，木牌歪歪斜斜地挂着：晨露溪谷维修通道。",
      "『进去修一层，抵一天滞留费。修满五层，给你开临时居住证明。』",
      "她盯着『维修通道』四个字看了很久。洞口吹来的风很凉，里面传来水滴声，以及某种东西拖着纸张爬行的声音。"
    ].join("\n\n")
  },
  {
    title: "第一章：第一只怪物没有营业执照",
    body: [
      "第一只怪物出现在第三个转角后。",
      "它不是传说里的魔兽，也没有露出獠牙。它只是一张被雨泡软的欠费通知单，四角长着短腿，啪嗒啪嗒地朝她爬来。",
      "纸面上写着：请于今日内补交存在感维护费。",
      "她把那行字读了两遍，慢慢抬起法杖。",
      "『我连自己为什么在这里都没弄明白。』她说，『你要不先排个号？』",
      "蓝光弹出去，通知单碎成一撮湿纸屑。没有胜利音乐，也没有宝箱，只有洞壁上又浮出一行小字：请勿攻击财务文件。",
      "她盯着那行字，第一次意识到，这个世界的恶意也许并不宏大。它只是很会填表。"
    ].join("\n\n")
  },
  {
    title: "第一章：她给上层世界写了第一封信",
    body: [
      "第四层安静得像有人刚刚把声音收进抽屉。",
      "墙上排列着许多小格子，里面塞满没寄出去的纸条。有的写着『今天也没敢道歉』，有的写着『我知道蛋糕是谁吃的，但我选择沉默』。",
      "她站在那些纸条前，手指悬了好一会儿，最后只碰了碰最边上的灰。",
      "最后，她撕下一角空白纸，写：如果上层桌面还能收到消息，请不要乱关我的窗口。我不是罢工，是掉下来了。",
      "想了想，她又补上一句：那枚金币先掉下来，理论上它也有责任。",
      "纸条被墙缝轻轻吞掉。几秒后，墙里传来一声很小的笑。",
      "她后退半步，把法杖横在胸前：『偷看求救信是不礼貌的。还有，笑也不行。』"
    ].join("\n\n")
  },
  {
    title: "第一章：门闩先生拒绝下班",
    body: [
      "第五层尽头没有魔王。只有一扇门，和门上一只疲惫到发亮的铜门闩。",
      "门闩睁开眼睛，自我介绍说它叫门闩先生，连续值班三百年，没休过假，没领过下午茶补贴，也没人认真听它抱怨。",
      "她原本已经摆好战斗姿势。听到这里，法杖慢慢低了下去。",
      "『所以你拦路，是因为想辞职？』",
      "门闩先生沉重地点头。『但流程规定，辞职前必须和挑战者打一架。』",
      "那场战斗并不体面。她被门板拍到墙上两次，帽子歪了三次，中途还被迫听完一段关于夜班补贴的控诉。",
      "最后，她递过去一杯从背包里翻出的热水，说：『辛苦了。』",
      "门闩先生沉默了很久。然后咔哒一声，自己打开了。",
      "门外的光照进来时，她站在原地，忽然觉得第一章也许不是英雄诞生，不是命运启动。",
      "只是有人从原来的地方掉下来，又在一个不讲理的世界里，第一次把别人的话听完。"
    ].join("\n\n")
  }
];

const CHAPTER_TWO_STORIES = [
  {
    title: "第二章：盐风旧驿的第一封退信",
    body: [
      "离开晨露溪谷后，她以为自己终于能回到租界草坪，把养成栏扶正，再和阿七认真谈一谈滞留费的事。",
      "可河边的路没有通向草坪。它一路往西，越走越窄，最后变成一条被盐粒覆盖的旧驿道。",
      "风从远处吹来，带着海腥味和纸张晒坏后的气息。路牌斜插在泥里，上面写着：盐风旧驿。小字补充：未投递信件请自行负责。",
      "她刚念完，一封信从路牌背后飞出来，啪地贴在她脸上。",
      "信封上没有收件人，只有一行被水洇开的字：退回。理由：明天拒收。"
    ].join("\n\n")
  },
  {
    title: "第二章：邮差鹭只送坏消息",
    body: [
      "驿站门口站着一只高得离谱的鹭。它穿旧邮差制服，帽檐压得很低，翅膀下夹着一捆没有投出去的信。",
      "『新来的临时投递员？』鹭看了她一眼。",
      "『不是。』",
      "『每个新来的都这么说。』它把最上面那封信塞给她，『把这个送到二楼尽头。记住，别相信门牌。』",
      "她低头看信封。收件人一栏写着：给那个明明不想管闲事却还是会管的人。",
      "她把信翻过来，又翻回去。很不幸，这个描述听起来有点像她。"
    ].join("\n\n")
  },
  {
    title: "第二章：说出口的承诺会结盐",
    body: [
      "旧驿的楼梯潮得厉害，每踩一步都会发出像拆信一样的声音。",
      "二楼墙上贴着规矩：说出口的承诺会变成盐，太重的人会沉进地板。",
      "她本来想说『我保证不会乱碰』，话到嘴边硬生生咽回去。",
      "前方的门忽然自己打开，里面传来一个老人慢吞吞的声音：『那就别保证。保证是最便宜，也最容易欠下的东西。』",
      "她握紧那封信，第一次觉得这里不是在故意为难人。它只是把人平时随口说的话，变得有重量。"
    ].join("\n\n")
  },
  {
    title: "第二章：三十年前的邮费",
    body: [
      "第三层的柜台后面堆满账本。每一本都鼓鼓囊囊，像吞了太多没说完的话。",
      "邮差鹭让她帮忙找一笔三十年前的邮费。欠款人名字被墨水糊住，只剩一个蓝色的小点。",
      "她翻了半天，翻到手指沾满盐霜，才在账页夹缝里看见一枚熟悉的金币压痕。",
      "那枚先掉下桌面的金币，似乎比她更早来到这里。",
      "『所以它不是迷路。』她把账本合上，声音很轻，『它是被寄过来的。』"
    ].join("\n\n")
  },
  {
    title: "第二章：没有抵达明天的信",
    body: [
      "第四层挂满风干的信。它们被细线吊在天花板下，轻轻晃动，像一群睡不安稳的白鱼。",
      "她拆开其中一封。里面只有一句话：明天见。",
      "另一封也是。第三封、第四封，都是同一句。",
      "邮差鹭站在门口，没有阻止她，只说：『旧驿欠下邮费后，所有写给明天的信都停在今天。』",
      "她忽然想起自己写给上层桌面的那张纸条。如果它也停在某个今天，那上面的人是不是永远不会知道她掉下来了。"
    ].join("\n\n")
  },
  {
    title: "第二章：退信室里的小炉子",
    body: [
      "第五层有一间退信室。屋子很小，炉子却烧得很旺，火光把墙上的影子烤得软塌塌的。",
      "退回来的信不能直接烧掉。邮差鹭说，信里有人的犹豫，烧太快会呛到炉子。",
      "她坐在炉边，把一封封退信展开，再折好。大多数信没有宏大的秘密，只是道歉、问候、想念，和一句拖了太久的『我没事』。",
      "她把自己的手靠近炉火，指尖一点点暖回来。",
      "这地方仍然麻烦，仍然不讲道理。可她开始明白，旧驿保存这些信，不是为了让人困住，而是怕有些话真的没人记得。"
    ].join("\n\n")
  },
  {
    title: "第二章：盐粒里的地址",
    body: [
      "第六层的地板铺着厚厚一层盐。每走一步，脚下都会响起细小的碎裂声。",
      "她蹲下来，发现盐粒里夹着许多微小的地址。村名、街角、窗台、某个人的左手边。",
      "其中一粒盐上写着她养成栏的位置。",
      "她屏住呼吸，把那粒盐捧起来。盐粒很轻，却让掌心发沉。",
      "邮差鹭说：『地址不是你想回去的地方。地址是有人还愿意把你写在信封上。』",
      "她没有立刻回答，只把那粒盐收进帽檐内侧。"
    ].join("\n\n")
  },
  {
    title: "第二章：阿七寄来的账单",
    body: [
      "第七层，阿七的账单终于追上了她。",
      "信封飞进来时，姿态非常端正，像它本人一样讨厌。上面列着草坪占用费、窗口拖行痕迹修复费，以及一项『疑似让工作人员担心费』。",
      "最后那项没有金额，后面只画了一个很小的鸟爪印。",
      "她看了很久，忽然笑了一下。",
      "『担心也要开发票啊。』她把账单折好，塞进背包最不容易被雨淋到的地方。",
      "这一次，她没有急着抱怨。被追账很烦，但被找到，好像也没有那么坏。"
    ].join("\n\n")
  },
  {
    title: "第二章：邮戳敲下去以前",
    body: [
      "第八层只摆着一张桌子。桌上有邮戳、印泥和一封空白信。",
      "邮差鹭告诉她，只要在信上写下想送达的时间，再盖章，旧驿就会替她试一次。",
      "她拿起笔，想写『现在』，又想写『回去以后』。",
      "最后，她写下：等我准备好。",
      "邮差鹭看见后，难得没有说坏消息。它只是把印泥推近一点。",
      "邮戳落下去时，整座旧驿安静了一瞬。那一瞬间，她听见远处有人把一扇窗轻轻推开。"
    ].join("\n\n")
  },
  {
    title: "第二章：迟到三十年的回信",
    body: [
      "第九层尽头有一排无人认领的信箱。其中一个信箱上贴着蓝色封条，封条边缘和她的魔力颜色一模一样。",
      "她拆开它，里面躺着一封迟到三十年的回信。",
      "信里没有解释召唤，也没有告诉她怎么回家。只有一句话：如果你已经到了那里，请先活下来。",
      "字迹很旧，纸页却温热，像刚从谁的手里递过来。",
      "她把信贴在胸口，第一次没有立刻吐槽。",
      "有些话太轻，轻到必须隔三十年才敢送达。有些话又太重，重到她只能先好好收着。"
    ].join("\n\n")
  },
  {
    title: "第二章：旧驿终于把明天寄出去",
    body: [
      "第十层没有战场，只有一间关灯的分拣室。",
      "所有停在今天的信都堆在那里，安静得像雪。邮差鹭站在最里面，羽毛被盐风吹得乱七八糟。",
      "『最后一件坏消息。』它说，『欠下邮费的人不是一个人，是整座驿站。我们害怕送错，所以什么都没送。』",
      "她把那枚写着养成栏地址的盐粒放到桌上，又把阿七的账单、自己的空白回信、迟到三十年的信一并压在上面。",
      "『那就先送一封。』她说。",
      "邮戳落下时，整座旧驿开始响。不是崩塌的声音，是每只信封都在抖落盐粒，试着重新变轻。",
      "出口亮起来之前，邮差鹭把一枚潮湿的邮戳递给她。『以后如果迷路，』它说，『别急着找路。先看看有没有人给你写信。』",
      "她走出盐风旧驿，袖口全是盐，背包里多了一枚邮戳。远处的海风换了方向，把第一封信推向天亮。"
    ].join("\n\n")
  }
];

const CHAPTER_THREE_STORIES = [
  {
    title: "第三章：夜里才开门的市场",
    body: [
      "盐风旧驿的出口没有通向路，而是通向一盏盏倒挂的灯。",
      "灯下是一座拱棚市场，摊布在夜色里铺开，像许多小小的屋顶。空气里有薄荷、炭火和刚切开的梨。",
      "她刚走进去，就有一只木牌跳到面前，上面写着：月眠菜市场，价格不收金币，只收不太重要的秘密。",
      "她摸了摸背包里的邮戳，又摸了摸帽檐里的盐粒。",
      "不太重要的秘密。听起来很便宜。也很危险。"
    ].join("\n\n")
  },
  {
    title: "第三章：错别字摊位证",
    body: [
      "市场管理员是一只戴袖章的狸猫。它看见她的法杖，立刻掏出一本厚厚的登记册。",
      "『非法量具。』狸猫说。",
      "『这是法杖。』",
      "『在市场里，所有会发光、会指路、会让顾客产生购买冲动的东西，都暂按量具处理。』",
      "于是她得到一张临时摊位证。证上把她的名字写错了两个字，职业栏写着：蓝帽子移动维修兼可疑甜品商。",
      "她盯着甜品商三个字看了很久，觉得这个世界对她的误解正在稳步扩大。"
    ].join("\n\n")
  },
  {
    title: "第三章：卖梦的兔耳婆婆",
    body: [
      "第三层的摊位卖梦。",
      "摊主是个兔耳婆婆，围裙上缝满纽扣。她的玻璃罐里装着浅蓝色的雾，每一罐都贴着标签：迟到的梦、没说出口的梦、醒来会忘的梦。",
      "婆婆问她想买哪一种。",
      "她想了想，说：『有没有能梦见回去路的？』",
      "婆婆摇头：『那种卖完了。最近很多人想回去。』",
      "她听完没有接话，只把目光移到最角落的一只空罐。标签上写着：梦见自己留下来。"
    ].join("\n\n")
  },
  {
    title: "第三章：第一笔交易",
    body: [
      "市场不收金币，但收秘密。",
      "她用一个很小的秘密换了一杯热梨汁：她其实有点怕黑，尤其是黑得很整齐的地方。",
      "摊主听完，郑重地点头，把秘密折成一只纸鹤，放进抽屉。",
      "梨汁很甜，甜得她有些不好意思。因为那个秘密原本被她藏得很深，交出去以后，竟然没有想象中那么疼。",
      "她捧着杯子坐在台阶上，看人群来来去去，忽然觉得市场像一只巨大的耳朵，专门收集大家不敢大声说的话。"
    ].join("\n\n")
  },
  {
    title: "第三章：会找零的沉默",
    body: [
      "第五层有家铺子专卖沉默。",
      "店主是一张没有脸的围巾。它把各种沉默挂在架子上：体面的沉默、心虚的沉默、假装没听见的沉默。",
      "她问最便宜的是哪一种。",
      "围巾递给她一小段线，说：『这个。别人夸你时不知道怎么回答的沉默。』",
      "她想起阿七那张没有金额的担心账单，忽然把线又推了回去。",
      "『这个我好像已经有了。』她说。"
    ].join("\n\n")
  },
  {
    title: "第三章：金币图标被拿去拍卖",
    body: [
      "第六层的中央拍卖台上，她终于看见那枚金币图标。",
      "它被放在软垫上，边缘的缺口在灯下闪着熟悉的光。拍卖师高声介绍：『来自上层桌面的异物，疑似能打开某种私人小屋。』",
      "她差点冲上去，又硬生生停住。",
      "市场不收金币。她没有足够的秘密，也不确定自己愿不愿意拿真正重要的东西去换。",
      "就在这时，台下有人举牌。牌子很小，举牌的人穿着灰斗篷。",
      "她只看见对方袖口露出一枚潮湿的邮戳。"
    ].join("\n\n")
  },
  {
    title: "第三章：灰斗篷留下的价码",
    body: [
      "灰斗篷没有买走金币，只把价格抬高到没人敢继续。",
      "拍卖结束后，台上只剩一张纸条。纸条压在软垫边缘，像是故意留给她。",
      "上面写着：想取回它，就拿一个『不会后悔的秘密』来换。",
      "她把纸条翻来覆去，没找到署名。",
      "不会后悔的秘密。她在心里重复了一遍，发现自己能想到的秘密，几乎都带着一点后悔。"
    ].join("\n\n")
  },
  {
    title: "第三章：摊位证开始发热",
    body: [
      "第八层，她的摊位证忽然发热。",
      "错别字一个个从纸面上爬起来，排成新的句子：临时摊主必须售出一件商品，否则视为占位。",
      "她没有商品。",
      "最后，她从背包里翻出一截断掉的蓝色丝带，那是养成栏摔下来时挂住边框留下的。",
      "一个小女孩用『我其实不讨厌下雨』这个秘密买走了它。",
      "交易完成时，摊位证安静下来。她看着小女孩把丝带系在伞柄上，忽然觉得自己好像真的在这里留下了一点东西。"
    ].join("\n\n")
  },
  {
    title: "第三章：不太重要的秘密",
    body: [
      "第九层的路被一排秤挡住。每架秤上都放着一个问题。",
      "你最不想被谁看见狼狈？",
      "你有没有假装不在意？",
      "你想回去，是因为那里好，还是因为那里熟？",
      "她一个问题也没有回答。她只是把帽子摘下来，拍掉上面的灰，又重新戴好。",
      "秤盘轻轻落下。旁边的兔耳婆婆笑了一声：『有时候，不回答也是秘密。只是价格比较贵。』"
    ].join("\n\n")
  },
  {
    title: "第三章：梦罐里的上层桌面",
    body: [
      "第十层，兔耳婆婆送她看一只梦罐。",
      "罐子里是上层桌面。熟悉的壁纸，熟悉的文件夹，熟悉到让她鼻子有点发酸。",
      "可桌面上没有她。养成栏的位置空着，像一块被擦掉的便签。",
      "她伸手碰玻璃，梦里的桌面没有回应。",
      "婆婆说：『梦不是路，只是路灯。照得见，不代表走得到。』",
      "她收回手，轻轻嗯了一声。"
    ].join("\n\n")
  },
  {
    title: "第三章：被偷走的摊位名",
    body: [
      "第十一层，她的摊位名不见了。",
      "原本写着『蓝帽子移动维修兼可疑甜品商』的牌子空空如也，只剩几个钉孔。",
      "市场里没有名字的摊位会慢慢变透明。她站在摊布后，看自己的手指边缘也开始发淡。",
      "阿七的账单、盐粒、邮戳，全都还在。可这些东西只能证明她来过，不能证明她现在还在。",
      "她跑过三条拱廊，终于在卖旧纽扣的摊子上看见自己的摊位名，被当作装饰挂在灯下。",
      "她第一次没有先讲道理。她直接把牌子摘了下来。"
    ].join("\n\n")
  },
  {
    title: "第三章：偷名贼的理由",
    body: [
      "偷名贼是个很小的影子，藏在纽扣罐后面。",
      "它说自己不是故意的。没有名字的影子在市场里会被扫走，所以它偷一点别人的名字，贴在自己身上。",
      "她蹲下来，看见影子身上贴着许多碎字：猫、旧伞、星期三、无人认领。",
      "『那你为什么偷我的？』",
      "影子缩了缩：『因为你的名字看起来还没长牢。』",
      "她一时不知道该生气，还是该承认这句话有点准。"
    ].join("\n\n")
  },
  {
    title: "第三章：给影子的临时名字",
    body: [
      "第十三层，她给影子取了一个临时名字：小半。",
      "『为什么？』影子问。",
      "『因为你还差一半。』她说，『而且听起来不像欠费通知单。』",
      "小半对这个名字不太满意，但它没有撕下来。",
      "作为交换，它告诉她一个消息：灰斗篷每天夜里都会去市场最深处，把买来的秘密倒进一口井。",
      "井里没有水，只有很多没醒来的梦。"
    ].join("\n\n")
  },
  {
    title: "第三章：秘密井",
    body: [
      "第十四层在市场最深处。",
      "那里没有摊位，也没有灯，只有一口井。井沿上刻着许多细小的名字，像被指甲一遍遍划出来。",
      "她往下看，井里没有水。许多声音从深处浮上来，有人在道歉，有人在撒谎，有人在喊一个已经忘掉自己的人。",
      "灰斗篷站在井边，把一只玻璃瓶里的秘密倒进去。",
      "她握紧法杖，没有立刻冲出去。",
      "因为她听见井底传来自己的声音。很小，很远，说：我不想被忘记。"
    ].join("\n\n")
  },
  {
    title: "第三章：灰斗篷不是敌人",
    body: [
      "第十五层，她追上了灰斗篷。",
      "斗篷下面不是怪物，也不是市场管理员，而是一个和她差不多高的女孩。女孩的脸很模糊，像一张还没加载完的图片。",
      "『我不是来抢你的金币。』女孩说。",
      "『那你为什么抬价？』",
      "『因为有人真的想买走它。买走以后，你就再也找不到回到窗口的线索。』",
      "她盯着女孩袖口的邮戳。那枚邮戳和旧驿给她的一模一样，只是边缘多了一道裂痕。"
    ].join("\n\n")
  },
  {
    title: "第三章：不会后悔的秘密",
    body: [
      "第十六层，女孩问她有没有想好。",
      "不会后悔的秘密。",
      "她想过很多答案。比如自己其实害怕一个人，比如她有时会假装很可靠，比如她不确定回去以后还会不会想念这里。",
      "最后她说：『我不想只被当成掉下来的错误。』",
      "说完以后，她等着心口变轻，或者变疼。",
      "什么都没有发生。只有市场深处的灯轻轻晃了一下，像有人终于把这句话收进了账本。"
    ].join("\n\n")
  },
  {
    title: "第三章：金币回到她手里",
    body: [
      "第十七层，拍卖台重新亮起。",
      "灰斗篷女孩把金币图标推到她面前。",
      "『它不是钥匙。』女孩说，『至少现在不是。它只是第一个掉下来的东西，所以记住了最初的方向。』",
      "金币躺在她掌心，缺口贴着皮肤，有一点凉。",
      "她忽然想起第一天那片湿草，想起阿七的账本，想起旧驿里停在今天的信。",
      "原来回去的方向不是一条路，而是一串愿意记住她的东西。"
    ].join("\n\n")
  },
  {
    title: "第三章：市场管理员的处罚",
    body: [
      "第十八层，狸猫管理员终于找上门。",
      "它宣布她违反了三条规定：无证追逐影子，私自命名市场流动物，擅自参与非公开秘密交易。",
      "处罚是清扫拱棚下所有梨核。",
      "她握着扫帚，站在满地梨核中间，忽然觉得这惩罚过分现实。",
      "小半在旁边帮忙，把梨核一个个推成小山。",
      "灰斗篷女孩坐在台阶上看她们，第一次笑出了声音。"
    ].join("\n\n")
  },
  {
    title: "第三章：梦醒前的摊位",
    body: [
      "第十九层，兔耳婆婆把那只空梦罐递给她。",
      "『现在它不是空的了。』婆婆说。",
      "她低头看，罐子里没有回家路，也没有上层桌面。里面是一张小小的摊位，摊位上挂着蓝色丝带，旁边站着小半和灰斗篷女孩。",
      "她看了很久，最后把罐子还回去。",
      "『这个梦多少钱？』",
      "婆婆摇头：『已经付过了。你用一个不会后悔的秘密付的。』"
    ].join("\n\n")
  },
  {
    title: "第三章：月眠菜市场收摊",
    body: [
      "第二十层，市场开始收摊。",
      "灯一盏盏熄灭，摊布卷起，秘密被放回抽屉，梦罐盖上软木塞。夜色像一张大毯子，把拱棚慢慢盖住。",
      "狸猫管理员把修正后的摊位证递给她。职业栏终于不再写甜品商，而是写着：临时住户，仍可疑，但已登记。",
      "小半站在她影子旁边，小声问：『你还会回来吗？』",
      "她想了想，没有许诺。月眠菜市场不喜欢轻易说出口的东西。",
      "她只是把金币图标收好，说：『如果我再迷路，应该会经过这里。』",
      "出口打开时，远处传来阿七的声音，好像在催账，又好像在确认她还活着。她走进光里，背包里多了一张摊位证、一只还温着的梦罐，脚边则多了一块会犹豫、会顶嘴、也会跟上的影子。"
    ].join("\n\n")
  }
];

const CHAPTER_FOUR_STORIES = [
  {
    title: "第四章：永远下不了课的塔",
    body: [
      "月眠菜市场收摊以后，出口把她吐到一座塔楼门前。",
      "塔楼很高，窗户亮着一格又一格，像有人把夜晚切成作业本的方块。门口挂着黑板：灰塔补习班，缺席者请先补交三百年前的课堂笔记。",
      "她看了看自己，又看了看身后跟来的小半。",
      "『我应该没有缺席三百年吧？』",
      "小半想了想，诚实地贴在她脚边，没有回答。"
    ].join("\n\n")
  },
  {
    title: "第四章：粉笔鸟点名",
    body: [
      "第一间教室里，讲台上站着一只粉笔鸟。",
      "它全身雪白，翅膀尖沾着粉末，脾气看起来比黑板擦还差。",
      "『蓝帽子，携带窗口，盐风旧驿临时邮戳，月眠菜市场可疑摊位证。』粉笔鸟翻着点名册，『资料很乱。你到底算学生、摊贩，还是未分类事故？』",
      "她想说自己也想知道。",
      "粉笔鸟啪地敲了敲黑板：『很好，第一题。请论述“我也想知道”是否能作为有效身份。』"
    ].join("\n\n")
  },
  {
    title: "第四章：答错题会被题目记仇",
    body: [
      "灰塔的题目不是写完就算。",
      "她在纸上写下答案时，题目会凑过来看。写得不合它心意，字行就会皱起来，像被踩到尾巴。",
      "第一道题问：如果一扇窗口从桌面掉下去，它还算窗口吗？",
      "她写：算。因为只要还有人想从那里看出去，它就还是窗口。",
      "题目沉默片刻，给了她半分。旁边批注：感情用事，但勉强能读。"
    ].join("\n\n")
  },
  {
    title: "第四章：三百年前的座位",
    body: [
      "第三层的教室只剩一张空桌。",
      "桌面上刻着许多名字，最旧的一行被灰尘盖住。她用袖口擦了擦，看见一个模糊的蓝色记号。",
      "那不是她的名字，却和她的魔力颜色一样。",
      "粉笔鸟站在窗台上，说：『这张座位三百年前就空着。老师每天点名，每天记缺席。』",
      "她把指尖放在那道蓝色记号上。木头很凉，像一句等太久的话。"
    ].join("\n\n")
  },
  {
    title: "第四章：小半旁听",
    body: [
      "小半没有座位。",
      "它蹲在她影子旁边，认真听课。粉笔鸟一开始假装没看见它，直到小半把一道选择题的答案拖到正确选项上。",
      "『影子不许作弊。』粉笔鸟说。",
      "小半缩成一团。",
      "她举手：『它不是作弊。它只是比我更会看阴影。』",
      "粉笔鸟盯了她很久，在点名册旁边写下一行：蓝帽子，携带未登记影子，态度尚可。"
    ].join("\n\n")
  },
  {
    title: "第四章：第一份补交作业",
    body: [
      "第五层发下来一叠作业。",
      "题目要求她写清楚：掉进异世界后，最先应该学会什么。",
      "她原本想写魔法、战斗、赚钱，或者如何避免被会爬的欠费通知单追债。",
      "最后她写：先学会听懂别人真正想说什么。",
      "这次题目没有皱起来。它只是慢慢把纸角压平，在右下角画了一个很小的圆。",
      "粉笔鸟看见后咳了一声，说：『别得意。那不是满分，是它今天心情好。』"
    ].join("\n\n")
  },
  {
    title: "第四章：会叹气的粉笔",
    body: [
      "第六层的讲桌上放着半截粉笔。",
      "粉笔每被拿起来一次，就会叹一口气，仿佛整个世界都对不起它。",
      "她用它写字，写到一半，粉笔说：『轻点。我是教育工具，不是开矿工具。』",
      "她低头道歉。",
      "粉笔安静了一会儿，又说：『你写字太用力。像是怕字不留下来。』",
      "她看着黑板上被自己写得很深的笔画，忽然不知道该怎么反驳。"
    ].join("\n\n")
  },
  {
    title: "第四章：摊位证被当成参考书",
    body: [
      "第七层的图书室拒绝让她进入。",
      "理由是她没有借书证。",
      "她翻遍背包，只找到月眠菜市场的摊位证。图书室的门看了半天，竟然咔哒一声开了。",
      "『临时摊主，仍可疑，但已登记。』门上的眼睛念道，『可疑也是一种分类。分类明确者可以入内。』",
      "她走进书架之间，第一次对那张写错过职业的摊位证产生了一点感激。",
      "有些地方不问你是谁，只问你有没有被世界勉强承认过。"
    ].join("\n\n")
  },
  {
    title: "第四章：不会被借走的书",
    body: [
      "图书室最深处有一本书，封面没有题名。",
      "它夹在两排厚书中间，却没有积灰。她刚伸手，书脊就往里缩了一点。",
      "『别怕。』她说。",
      "书没有回答，只从页缝里掉出一张借阅卡。",
      "借阅人一栏写着：蓝色窗口事故相关人员。",
      "归还日期：等她学会自己写下一页。"
    ].join("\n\n")
  },
  {
    title: "第四章：灰塔的午休",
    body: [
      "第九层没有课。",
      "走廊尽头摆着长桌，桌上有冷掉的甜咖啡和切得不太整齐的面包。粉笔鸟说这是午休。",
      "她坐下来，才发现自己已经很久没有安静吃东西了。",
      "小半趴在桌沿，盯着面包屑。影子当然不用吃饭，但它看起来很想参与。",
      "她把一小块面包放到自己的影子上。小半高兴得边缘都圆了一点。",
      "粉笔鸟看见了，假装没看见。"
    ].join("\n\n")
  },
  {
    title: "第四章：错误答案陈列室",
    body: [
      "第十层陈列着历届学生的错误答案。",
      "有的答案被装进玻璃瓶，有的挂在墙上，有的缩在角落里小声辩解。",
      "她看见一张写着『回家只需要找到门』的答案。那张纸被红笔圈了很多次，旁边批注：过于天真。",
      "她停在那张纸前很久。",
      "如果第一章时看到它，她大概会生气。现在她只是轻轻点头。",
      "门当然重要。但有人记得你、有人愿意收你的信、有地方承认你来过，这些也都是路。"
    ].join("\n\n")
  },
  {
    title: "第四章：阿七的远程旁听",
    body: [
      "第十一层的窗外飞进一封账单。",
      "她不用拆都知道是阿七寄来的。信封边角整齐，连催款都催得很有礼貌。",
      "这次账单后面多了一行：如正在上课，请认真听讲。草坪费用可顺延半日。",
      "她盯着那行字看了半天，忽然笑了一声。",
      "粉笔鸟问她笑什么。",
      "『没什么。』她把账单夹进课本，『只是有只麻雀比它自己想象中更像老师。』"
    ].join("\n\n")
  },
  {
    title: "第四章：邮戳盖在试卷上",
    body: [
      "第十二层的试卷没有题目，只有一个空白信封。",
      "粉笔鸟说：『把你想寄给未来自己的话写进去。』",
      "她拿出盐风旧驿的邮戳，迟疑了一下。",
      "最后她写：如果你已经回去了，也请记得这里不是一场误会。",
      "邮戳盖下去时，信封轻轻发热。",
      "粉笔鸟没有打分，只把信封收走，说：『这类题目没有标准答案。只有迟早会不会送达。』"
    ].join("\n\n")
  },
  {
    title: "第四章：名字的笔顺",
    body: [
      "第十三层教名字。",
      "粉笔鸟在黑板上写下她的名字，又让她自己写一遍。",
      "她写完后，小半悄悄在旁边添了一小截影子。那一笔很淡，却让整个名字看起来不再孤零零。",
      "粉笔鸟盯着黑板，难得没有骂人。",
      "『名字不是标签。』它说，『名字是别人叫你时，你愿不愿意回头。』",
      "她看着黑板上的字，忽然有点想听见有人叫她。"
    ].join("\n\n")
  },
  {
    title: "第四章：题目开始反问",
    body: [
      "第十四层，题目开始反问她。",
      "你为什么想回去？",
      "你为什么又总是继续往下走？",
      "如果这不是错误，而是有人迟到很久才发出的邀请，你还会生气吗？",
      "她看着试卷，笔尖停在纸上。",
      "最后她写：会。然后又补一句：但我会先听完。",
      "试卷把这行字读了两遍，给了她一个没有分数的通过。"
    ].join("\n\n")
  },
  {
    title: "第四章：灰塔的留级生",
    body: [
      "第十五层有个留级生。",
      "它是一张旧课桌，桌肚里塞满没交的作业。粉笔鸟说，它已经留在这里三百年。",
      "课桌不说话，只在她靠近时，轻轻把一张纸推出来。",
      "纸上写着：我等的人没有回来，所以我也不毕业。",
      "她摸了摸桌面上的划痕。",
      "那一刻，她忽然明白灰塔不是为了惩罚缺席者才存在。它是在替一些没等到答案的东西，继续点名。"
    ].join("\n\n")
  },
  {
    title: "第四章：灰斗篷女孩的笔迹",
    body: [
      "第十六层的墙上贴着旧试卷。",
      "其中一张的字迹让她停了下来。那字迹很轻，像怕把纸写疼。",
      "题目问：如果影子有了名字，它还属于原来的人吗？",
      "答案写着：不完全属于。名字会让它开始走自己的路。",
      "署名被撕掉了，但边缘残着一小块灰色纤维。",
      "她想起月眠菜市场的灰斗篷女孩，想起小半贴在自己脚边时小心翼翼的样子。"
    ].join("\n\n")
  },
  {
    title: "第四章：小半的第一道题",
    body: [
      "第十七层，粉笔鸟给小半出了一道题。",
      "题目很短：你是谁？",
      "小半在黑板前缩了很久。它没有手，只能用身体一点点拖出字迹。",
      "它写：我不是掉下来的那一半。",
      "又过了一会儿，它补上：我是跟上来的那一半。",
      "粉笔鸟清了清嗓子，给了它一个小小的红圈。小半高兴得差点从地上翘起来。"
    ].join("\n\n")
  },
  {
    title: "第四章：缺席三百年的老师",
    body: [
      "第十八层的讲台上没有粉笔鸟。",
      "黑板自己亮起来，写下一行字：今日代课教师缺席。",
      "她等了很久，教室里只有窗外的风翻动课本。",
      "最后，她走上讲台，把半截会叹气的粉笔拿起来。",
      "『今天讲什么？』小半在地上歪了歪。",
      "她想了想，在黑板上写：如果老师不来，学生能不能先把自己救出去。",
      "粉笔叹了口气，却没有反对。"
    ].join("\n\n")
  },
  {
    title: "第四章：她第一次讲课",
    body: [
      "她讲得很糟。",
      "例子举到一半忘词，板书写得歪歪扭扭，还差点把『窗口』写成『窗户』。",
      "可教室里的旧桌椅都听得很安静。",
      "她讲自己怎么掉下来，怎么遇见阿七，怎么在旧驿学会等一封信，怎么在市场给影子取名。",
      "讲到最后，她才发现自己不是在解释答案。",
      "她是在把一路上捡到的东西，重新摆成一条能走的路。"
    ].join("\n\n")
  },
  {
    title: "第四章：粉笔鸟回来以后",
    body: [
      "粉笔鸟回来时，黑板已经写满了。",
      "它站在讲台边，看了很久，脸色很难看。虽然鸟脸本来就不容易看出脸色。",
      "『字太丑。』它说。",
      "她低下头。",
      "『但是顺序还可以。』粉笔鸟又说。",
      "它把点名册翻到她那一页，在名字后面写：允许旁听下一节。"
    ].join("\n\n")
  },
  {
    title: "第四章：课本里的金币图标",
    body: [
      "第二十一层，课本自动翻到夹页。",
      "夹页里画着那枚金币图标。不是实物，而是一张很旧的示意图，旁边写着：上层锚点，适合记录第一次偏移。",
      "她一个字一个字读过去。",
      "原来那枚金币不是钥匙，也不是路标。它更像一枚书签，夹在她掉下来的那一天。",
      "粉笔鸟说：『找回书签，不代表读完书。』",
      "她合上课本，轻声说：『至少我知道自己读到哪了。』"
    ].join("\n\n")
  },
  {
    title: "第四章：灰塔考试周",
    body: [
      "第二十二层开始考试。",
      "考场里没有监考老师，只有许多盯着人的钟。钟针走得很慢，慢到每一秒都像在审问。",
      "第一题：请写出你目前拥有的归处。",
      "她写：摔歪的养成栏、阿七的账本、旧驿的邮戳、市场的摊位证、小半站着的影子边缘。",
      "写完后，她又添了一项：还没找到，但正在被我找的地方。",
      "钟针停了一下，继续往前走。"
    ].join("\n\n")
  },
  {
    title: "第四章：不会毕业的楼梯",
    body: [
      "第二十三层是一段楼梯。",
      "她往上走，楼梯就多一阶。她停下，楼梯也停下，像在等她先认输。",
      "粉笔鸟站在扶手上，说：『这叫升学焦虑。』",
      "她喘着气问：『有没有退学通道？』",
      "『有。』粉笔鸟说，『但你不会走。』",
      "她很想反驳，结果发现自己已经又往上迈了一步。"
    ].join("\n\n")
  },
  {
    title: "第四章：窗外的上层桌面",
    body: [
      "第二十四层的窗外，出现了上层桌面。",
      "不是梦罐里的影像，而是真正的、近得像伸手就能碰到的桌面。",
      "她看见文件夹，看见启动器，看见养成栏原本该在的位置。",
      "她把手贴在玻璃上，玻璃很冷。",
      "窗外没有人。可桌面角落有一枚小小的光点闪了一下，像有人移动过鼠标。",
      "她没有敲窗。她怕一敲，自己会忍不住喊救命。"
    ].join("\n\n")
  },
  {
    title: "第四章：救命这道题",
    body: [
      "第二十五层的试卷只有两个字：救命。",
      "题目要求她写出这两个字什么时候可以说。",
      "她盯着试卷，想起自己写给上层桌面的第一封信，想起后来所有没有说出口的害怕。",
      "最后她写：任何时候。",
      "又写：不需要先证明自己已经努力过。",
      "试卷安静地卷起来，飞进窗外那片桌面光里。她不知道它会不会送到，但这一次，她没有觉得丢脸。"
    ].join("\n\n")
  },
  {
    title: "第四章：粉笔鸟的坏脾气",
    body: [
      "第二十六层，粉笔鸟终于承认自己脾气不好。",
      "『因为学生总会离开。』它站在讲台上，声音比平时低，『留下来的只有题目和灰。』",
      "她坐在第一排，没有打断它。",
      "『那你为什么还点名？』",
      "粉笔鸟沉默很久，说：『怕有人回来时，以为没人等过。』",
      "她忽然觉得这座塔的粉尘没有那么呛了。"
    ].join("\n\n")
  },
  {
    title: "第四章：补交最后一页",
    body: [
      "第二十七层，她拿回了那本不会被借走的书。",
      "空白页还在等她。",
      "她写下第一句：我不是因为勇敢才往下走。",
      "第二句：我只是已经认识了太多人和太多东西，不能假装自己没来过。",
      "第三句写得很慢：如果有一天我回到桌面，也请允许我记得这里。",
      "书页合上时，没有光，没有音乐。只有一声很轻的翻页声。",
      "这就够了。"
    ].join("\n\n")
  },
  {
    title: "第四章：期末题",
    body: [
      "第二十八层是期末题。",
      "题目问：请定义归处。",
      "她写了很多，又划掉很多。",
      "最后只剩一句：归处不是不会离开的地方，是离开以后还愿意回头看的地方。",
      "粉笔鸟看完，半天没说话。",
      "然后它在试卷上盖章。章面不是合格，也不是优秀，而是四个字：继续旁听。"
    ].join("\n\n")
  },
  {
    title: "第四章：灰塔下课铃",
    body: [
      "第二十九层，灰塔响起下课铃。",
      "那铃声并不清脆，像一只很老的杯子被轻轻碰了一下。",
      "教室门一扇扇打开，桌椅自己排好，粉笔灰落在阳光里。",
      "粉笔鸟把半截会叹气的粉笔递给她。",
      "『拿着。』它说，『以后遇到不讲理的题目，可以先写下来。写下来，至少它就不能假装不存在。』",
      "她接过粉笔，小半在脚边悄悄摆出一个像鞠躬的形状。"
    ].join("\n\n")
  },
  {
    title: "第四章：她从灰塔毕业了吗",
    body: [
      "第三十层没有考试。",
      "只有塔顶的风，和一张摆在窗边的毕业证。",
      "毕业证上没有写毕业。它写着：灰塔补习班临时旁听生，已补交一部分缺席。",
      "她看着那行字，忍不住笑了。",
      "粉笔鸟站在窗框上，说：『别笑。能补交一部分已经很了不起了。很多人连第一页都不敢翻。』",
      "出口在窗外亮起。她把粉笔、邮戳、摊位证和金币图标都收好。",
      "离开前，她回头看了一眼空教室。那张三百年前的空桌还在，但桌面上多了一行新字。",
      "写着：有人来过。点名册终于少了一格空白。"
    ].join("\n\n")
  }
];

type SerialChapterMilestone = {
  title: string;
  body: string[];
};

type SerialChapterArc = {
  chapterName: string;
  world: string;
  companion: string;
  object: string;
  layerTitles: string[];
  stakes: string[];
  places: string[];
  incidents: string[];
  conversations: string[];
  clues: string[];
  quietTurns: string[];
  milestones: Partial<Record<number, SerialChapterMilestone>>;
};

const SERIAL_CHAPTER_ARCS: Record<40 | 50 | 60 | 70 | 80 | 90 | 100, SerialChapterArc> = {
  40: {
    chapterName: "第五章",
    world: "镜海合租屋",
    companion: "海胆房东",
    object: "那把嫌她刘海太乱的备用钥匙",
    layerTitles: ["门牌潮声", "倒影优先", "租约背面", "备用钥匙", "雾气浴室", "洗衣房证词", "失踪房客"],
    stakes: [
      "她不能只证明自己不是倒影，还得证明自己不需要替任何倒影活完没走的路。",
      "这里每一扇门都在问同一个问题：一个人究竟靠什么拥有自己的房间。",
      "若她把镜子给出的答案照单全收，合租屋就会替她安排一种看似顺手的人生。"
    ],
    places: [
      "走廊左边传来退潮声，右边却是暴雨落在木地板上的声音；每扇门牌都潮得发亮，像刚从别人的梦里拧出来。",
      "客厅中央摆着一张长桌，桌上有七只空杯子，每只杯底都映着不同的海。",
      "洗衣房里挂满没有主人的倒影，它们被夹子夹住肩膀，风一吹就小声抱怨腰酸。",
      "公寓尽头的浴室没有镜子，墙上只贴着一张通知：请勿在雾气中擅自承认自己。",
      "楼梯间的窗外不是天空，而是一片慢慢翻页的海；浪花每退一次，就露出一行被盐腌过的字。"
    ],
    incidents: [
      "房东坚持她是逃租倒影，因为真正的住户不会把影子带在脚边。",
      "备用钥匙拒绝开门，理由是她今天的发型没有和本屋的审美备案。",
      "一面穿衣镜抢先替她回答问题，语气熟练得像已经替很多人活过一阵。",
      "肥皂泡收据从地板缝里升上来，要求她补交三次从未发生过的晚归费。",
      "小半被镜面照见后吓得贴住她的靴边，因为镜子里的小半竟然比它先眨眼。"
    ],
    conversations: [
      "海胆房东从门缝里探出刺，慢吞吞地说：『本屋不歧视倒影，只歧视不交押金的倒影。』",
      "备用钥匙在她掌心翻了个身：『你可以不是房客，但你不能没有门。没有门的人很容易被别人收纳。』",
      "镜子里的她把帽檐压低，问：『如果我先说我是你，那你还剩多少证据？』",
      "小半闷闷地说：『我以前以为影子只要跟着人就行。现在看来，还得学会签合同。』",
      "门牌号在夜里换过一次，醒来时从四零七变成了“暂住于自己名下”。"
    ],
    clues: [
      "她在账本边角看见一串熟悉的蓝色水渍，形状像第一章掉下来的金币图标。",
      "旧租约背面写着：镜子不是出口，是世界把犹豫的人暂时放平的地方。",
      "公共厨房的盐罐里藏着一枚邮戳，来自盐风旧驿，却没有日期。",
      "灰塔那半截粉笔在她口袋里轻轻发热，像提醒她不要替镜子答题。",
      "一张摊位证夹在门缝里，上面把她的职业写成：正在成为本人。"
    ],
    quietTurns: [
      "她没有急着反驳，只把湿掉的帽檐拧干；有些误会越解释越像认罪。",
      "她学会先敲镜面，再敲门。前者是礼貌，后者才是请求。",
      "每走过一层，她都在门框下留一粒盐。不是标记路线，是给以后迷路的自己一点味道。",
      "小半终于敢看镜子，却只看一眼就缩回来：『还行，它没有我黑。』",
      "她开始明白，合租屋最可怕的不是住进别人房间，而是不小心替别人活得太顺手。"
    ],
    milestones: {
      1: {
        title: "第五章：镜海合租屋入住须知",
        body: [
          "第四十级洞窟的第一层没有怪物，只有一只湿漉漉的门铃。",
          "她按下去，门铃打了个喷嚏，喷出一张入住须知：本合租屋每间房面向一片海；镜中倒影拥有优先发言权；若被误认为逃租倒影，请于三日内证明自己不是从某面镜子里搬出来的。",
          "海胆房东从门缝里滚出来，刺上挂着钥匙和算盘，第一句话不是欢迎，而是：『你欠不欠房租，得先看你的影子怎么说。』",
          "小半立刻往她脚后躲，假装自己只是一块普通阴影。",
          "她低头看了看自己被盐风吹皱的裙摆，忽然觉得这地方比灰塔讲道理。至少它把荒唐写在了门口。"
        ]
      },
      8: {
        title: "第五章：备用钥匙挑剔发型",
        body: [
          "第八层，备用钥匙终于愿意和她单独谈谈。",
          "它坐在窗台上，钥匙齿翘得很高，像一位退休很久但仍然挑剔的理发师。『左边刘海压住了逃生路线，右边帽檐遮住了居住意愿。』它说，『我不能给这种人开门。』",
          "她忍了又忍，最后问：『开门和发型有什么关系？』",
          "钥匙认真回答：『当然有。门会记住第一次进来的人。如果你看起来像临时路过，它就会一直把你送回走廊。』",
          "她在镜前重新别好头发。镜子里的她慢半拍跟着做，表情不服气。小半悄悄评价：『这次像会回来的人了。』"
        ]
      },
      16: {
        title: "第五章：没有她的房间",
        body: [
          "第十六层，她推开一扇写着自己名字的门。",
          "房间里有养成栏，有帽子，有法杖，有她爱把金币攒到整数再花掉的小习惯。唯独没有她。",
          "镜子挂在床头，镜中坐着另一个她，正在熟练地替她点开背包。那个她看见她，先笑了一下：『别紧张，我只是你没来得及过的那种生活。』",
          "她站在门口，很久没有说话。",
          "最后她关上背包，把金币图标拿回掌心：『那也得问我同不同意。』镜中人耸耸肩，把床铺整理好，像一个体面的退租者。"
        ]
      },
      24: {
        title: "第五章：小半的镜中证词",
        body: [
          "第二十四层，海胆房东要求小半出庭作证。",
          "所谓法庭是一间晒满床单的洗衣房，法槌是一块干硬肥皂。镜中倒影坐在对面，人数比现实多一倍，显得很有气势。",
          "小半被推到肥皂前，声音细得像从鞋底漏出来：『她不是逃租倒影。』",
          "房东问：『证据？』",
          "小半憋了很久，说：『倒影总想证明自己是真的。她不一样。她经常怀疑自己，但还是会往前走。』",
          "洗衣房安静下来。连那些被夹住肩膀的倒影也不再抱怨腰酸。"
        ]
      },
      32: {
        title: "第五章：失踪房客的押金",
        body: [
          "第三十二层，她终于见到那位真正失踪的房客。",
          "对方不是人，也不是倒影，而是一间房间本身。它把门板折成外套，坐在海边晒太阳，脚边堆着一摞从不寄出的押金单。",
          "『我不是逃走。』房间说，『我只是厌倦了每天等别人回来，好像我的意义只能由钥匙决定。』",
          "她想起灰塔那张写着“有的人来过”的课桌，又想起盐风旧驿里迟迟寄不出去的明天。",
          "于是她没有劝房间回去，只帮它把押金单按日期排好。逃走和离开，有时候只差一个人愿不愿意听完理由。"
        ]
      },
      40: {
        title: "第五章：镜子归还房间",
        body: [
          "第四十层，所有镜子同时退潮。",
          "海胆房东把账本摊开，刺尖一根一根放平。『查清楚了。你不是逃租倒影。』它顿了顿，又补一句，『也不是普通房客。』",
          "她问：『那我是什么？』",
          "备用钥匙替房东回答：『你是会把借来的光还回去的人。镜子最怕这种人，因为你不会永远住在它给你的可能性里。』",
          "镜中的她们陆续向她点头，有的释然，有的不甘心。最后一面镜子把那间失踪房间的门牌吐出来，门牌背面写着：允许回来，也允许不回来。",
          "她带着小半离开合租屋时，口袋里多了一把会挑剔发型的钥匙。它嘴很碎，但开门很稳。"
        ]
      }
    }
  },
  50: {
    chapterName: "第六章",
    world: "龙眠供暖局",
    companion: "蜥蜴抄表员",
    object: "那只烫手的铜制阀门",
    layerTitles: ["文明争吵", "欠费热浪", "铜管梦话", "泄压口", "龙梦账单", "温暖分摊", "荒原暖雨"],
    stakes: [
      "她要处理的不是一条龙，而是一群人把自己的寒冷交给别人保管太久以后留下的账。",
      "这里的热度来自争吵，也来自没人愿意先承认自己需要温暖。",
      "如果她只关掉火，荒原会冷；如果她放任火，大家会继续把别人当成柴。"
    ],
    places: [
      "地下大厅铺满红铜管，墙皮被热气蒸得卷边，像一张张没来得及寄出的账单。",
      "候费区坐着羊、煤灰妖和三位互不承认先吵起来的锅炉师，空气里有烤土豆和坏脾气。",
      "抄表井通向更深处，井壁每隔十步就贴着一句标语：文明争吵，按度缴费。",
      "供暖局档案室热得像午睡，所有纸张都微微起伏，仿佛在替地底那条龙呼吸。",
      "总阀门室里没有灯，只有管道自身的红光，把每个人的脸照得像刚说完重话。"
    ],
    incidents: [
      "一场关于谁先插队的争执让室温升高三度，账单立刻长出新的尾数。",
      "铜制阀门烫得没人敢碰，却在她靠近时轻轻转了一格，像认出了某种不服输的手。",
      "蜥蜴抄表员把账本递给她，要求她签收一笔写给“所有享受过温暖的人”的欠款。",
      "沉睡的龙在地底翻了个梦，整层楼的水壶同时尖叫。",
      "有人提议屠龙，结果会议室温度暴涨，所有椅子都开始冒烟。"
    ],
    conversations: [
      "蜥蜴抄表员舔了舔铅笔尖：『别问龙为什么睡。它醒着的时候，大家又嫌它太清醒。』",
      "铜阀门在她掌心发出闷响：『关掉我很简单，学会慢慢拧开才难。』",
      "锅炉师拍桌子：『我们只是想暖一点。』小半躲在桌腿后说：『可是你们吵起来像想把别人烤熟。』",
      "地底传来龙的梦话：『不是我贵，是你们把所有冷都推给我。』",
      "蜥蜴抄表员叹气：『欠费最麻烦的地方，是每个人都能证明自己只欠一点点。』"
    ],
    clues: [
      "她在管道灰里发现一枚镜海合租屋的备用钥匙齿痕，像有人曾试图给热气开门。",
      "旧账单背面写着：温暖不是赦免，争吵也不是燃料。",
      "粉笔在铜管上划出一条细线，线的另一端指向龙心脏旁边的泄压口。",
      "盐风旧驿的邮戳被烧得发黑，却仍能看清一个字：明。",
      "账本中间夹着失物标签，收件人栏空白，物品栏写着：一口没有说出的歉。"
    ],
    quietTurns: [
      "她第一次没有急着赢过谁，而是先把窗户开了一条缝。",
      "小半学会站在热管影子里取暖，嘴上说只是为了观察敌情。",
      "她发现这里的每个人都怕冷，只是有些人把害怕说得像命令。",
      "铜阀门烫红了她的手套，她却没有松开；松开当然轻松，但楼上还有人睡着。",
      "她慢慢懂了，火不是坏东西，坏的是把别人当成柴。"
    ],
    milestones: {
      1: {
        title: "第六章：供暖局开门办公",
        body: [
          "第五十级洞窟第一层，入口是一扇贴满缴费通知的铁门。",
          "门后热浪扑来，像有人把整座荒原的夏天塞进地下。蜥蜴抄表员站在柜台后，制服扣子扣到最上面，尾巴尖卷着一支铅笔。",
          "『欢迎来到龙眠供暖局。』它说，『投诉、缴费、屠龙申请都在这边排队。友情提醒，屠龙申请需要先缴清三十年滞纳金。』",
          "她看向大厅深处，那里的管道一呼一吸，像某种巨大的睡眠。",
          "小半贴着她脚边，小声说：『我不喜欢这里。太亮了，影子都热得发软。』"
        ]
      },
      10: {
        title: "第六章：文明争吵收费标准",
        body: [
          "第十层，她见识到供暖局最稳定的能源。",
          "两位锅炉师为一只袜子是谁掉进管道里吵了七分钟，室温升高十一度，墙上计价牌哗啦啦翻出一串新数字。",
          "蜥蜴抄表员熟练盖章：『按规定，赢家缴费。』",
          "输家立刻精神起来，要求重新定义“赢”。于是温度又升两度。",
          "她把铜阀门往回拧了一点，问他们：『如果你们只是想证明自己没错，为什么所有人都在流汗？』",
          "大厅安静了半秒。半秒不多，但足够一只快烧开的水壶闭嘴。"
        ]
      },
      25: {
        title: "第六章：龙梦里的欠条",
        body: [
          "第二十五层，她走进龙的梦里。",
          "梦中没有金山，也没有公主，只有一排排小房子。每扇窗里都有冬天的人，把手伸向暖气片，然后在账单到来时装作自己只是路过。",
          "龙趴在雪地中央，鼻息化成白雾。它没有睁眼，只问：『你也来叫我便宜一点吗？』",
          "她坐在龙鼻梁旁边，摇头：『我来看看你为什么一直睡。』",
          "龙沉默很久，久到雪把她靴面盖住。最后它说：『醒着的时候，大家只想要我的火。睡着以后，至少没人要我回答为什么会累。』"
        ]
      },
      38: {
        title: "第六章：泄压口",
        body: [
          "第三十八层，粉笔终于在铜管上画出完整路线。",
          "泄压口不在总阀门室，而在投诉窗口下面，被一摞“本人无责”的申请表压着。每张纸都很轻，堆起来却像一堵墙。",
          "蜥蜴抄表员看着那堵墙，第一次没有马上计算费用。『要打开它，就得有人承认自己也取过暖。』",
          "她伸手按住第一张申请表，写下自己的名字。",
          "小半急了：『你才刚来！』",
          "她说：『是啊。但我也觉得这里暖过。只把账推给睡着的龙，太不像话了。』"
        ]
      },
      50: {
        title: "第六章：龙终于翻身",
        body: [
          "第五十层，龙醒了一小会儿。",
          "它没有咆哮，也没有喷火，只是慢慢翻了个身。整个供暖局随之晃动，积压多年的热从泄压口涌出去，变成荒原上第一场暖雨。",
          "蜥蜴抄表员把账本合上，封面烫出一个浅浅的爪印。『本期结算：无人全责，人人有份。』",
          "她把铜阀门放回原位，手套被烫出一个圆洞。小半从洞里探出影子，假装那是自己的窗户。",
          "龙闭眼前说：『下次不要只在冷的时候想起我。』",
          "她点头。离开供暖局时，她终于明白，拯救一条龙有时不是拔剑，而是让大家少把自己的冷推给它一点。"
        ]
      }
    }
  },
  60: {
    chapterName: "第七章",
    world: "星坠失物处",
    companion: "戴错光环的见习修女",
    object: "那张写着她名字的失物牌",
    layerTitles: ["失物说谎", "柜门练名", "错误光环", "本人签收", "旧称呼", "星屑包裹", "归还名字"],
    stakes: [
      "她不是来找一件遗失物，而是来确认自己有没有被某个旧称呼悄悄领走。",
      "这里的谎话并不都坏；有些东西只是太怕没人来找，才把自己说得更贵重。",
      "若她急着签收过去的自己，现在这个一路走来的她就会无处安放。"
    ],
    places: [
      "教堂侧厅堆满星屑包裹，纸箱缝隙里漏出很小的夜空，踩上去会发出雪一样的声音。",
      "失物柜排成一面墙，每个柜门都在低声练习别人的姓名，像怕主人来了答不上来。",
      "登记台旁有一盏不肯熄灭的蜡烛，火苗向下燃烧，把影子照得比人更清楚。",
      "回廊尽头挂着湿羽毛，雨水从羽轴滴下，落地时变成一颗颗过期的愿望。",
      "唱诗席空无一人，长椅上却摆满没人承认写过的道歉信。"
    ],
    incidents: [
      "一只丢失的手套谎称自己是王冠，要求被双手捧回去。",
      "她的名字被锁进第六十号柜，柜门要求本人签收本人。",
      "见习修女把光环戴反，导致祝福全都变成委婉的提醒。",
      "星屑包裹们学会说谎后互相冒领，整个侧厅乱成一场很安静的雪崩。",
      "失物牌贴到她袖口上，怎么撕都撕不下来，像一个过分礼貌的判决。"
    ],
    conversations: [
      "见习修女扶正光环，又戴歪一次：『这里不审判谁丢了东西，只负责确认谁还愿意找。』",
      "失物柜说：『请签名。签完以后，你就可以取走你。』",
      "一枚纽扣骄傲地宣布自己是月亮碎片，小半听完很受鼓舞，开始自称夜晚代理人。",
      "她问修女：『名字也会丢吗？』修女想了想：『会。尤其是别人叫得太大声的时候。』",
      "柜门后的声音很像她，却更年轻一点：『如果你把我取走，现在的你要放在哪里？』"
    ],
    clues: [
      "失物牌背面有一行小字：遗失时间不详，最后被看见于一次不敢承认的出发。",
      "她在星尘里翻到龙眠供暖局的账单角，上面写着：未说出口的歉，暂存。",
      "镜海合租屋的门牌躺在第七排柜子里，已经学会假装自己只是普通木片。",
      "灰塔粉笔在登记簿上写出一道题：如果名字被归还，谁来证明你已经改变？",
      "盐风邮戳落在一封空信上，信封没有收件人，却准确寄到了她手里。"
    ],
    quietTurns: [
      "她没有立刻签字。不是怕柜子骗她，而是怕自己太急着找回一个已经不适合的答案。",
      "小半蹲在蜡烛旁烘影子，烘到一半郑重宣布：『我没有丢，我只是偶尔摊开。』",
      "见习修女每次道歉都会把光环戴得更歪，后来她们干脆一起笑了。",
      "她开始分辨失物的谎话。有些是为了骗人，有些只是为了不显得太想回家。",
      "侧厅越往深处越安静。安静不是没有声音，而是所有东西都在等一个合适的称呼。"
    ],
    milestones: {
      1: {
        title: "第七章：失物处今日开放",
        body: [
          "第六十级洞窟第一层，门开在一座教堂的侧厅。",
          "没有钟声，只有星屑包裹互相摩擦的沙沙响。见习修女站在登记台后，光环歪到快掉下来，还努力摆出可靠的表情。",
          "『欢迎来到星坠失物处。』她说，『请问你丢了什么？』",
          "她刚想回答没有，袖口就被一张失物牌贴住。牌上写着她的名字，字迹端正得令人不舒服。",
          "见习修女看了看牌，又看了看她，小声补充：『也可能，是东西丢了你。』"
        ]
      },
      12: {
        title: "第七章：失物开始说谎",
        body: [
          "第十二层，失物们集体进入叛逆期。",
          "手套说自己是王冠，破伞说自己曾保护过一位国王，半块饼干坚称自己属于某场伟大的告别宴。",
          "见习修女急得光环一跳一跳：『它们以前不会这样。』",
          "她蹲下来问那只手套：『为什么要装成王冠？』",
          "手套沉默很久，最后用很小的声音说：『因为手套太容易被忘了。王冠至少会被找。』",
          "她把手套放回软布上，没有揭穿它，只在登记簿备注：可能不是王冠，但确实很想被捧起。"
        ]
      },
      24: {
        title: "第七章：本人签收本人",
        body: [
          "第二十四层，她站在第六十号失物柜前。",
          "柜门上贴着她的名字，下面有一行规矩：本人签收本人，代领无效，冒领会被归还至更早以前。",
          "她握着笔，忽然下不了手。",
          "柜门后传来一个很熟悉的声音：『你不签，是怕我出来，还是怕我不在里面？』",
          "小半难得没有插话。见习修女也安静下来，只把歪掉的光环扶正，又眼睁睁看它慢慢歪回去。",
          "她把笔放下，说：『我先不签。我要知道你为什么被放进去。』",
          "柜门轻轻响了一声，像有人在里面笑，也像有人终于松了口气。"
        ]
      },
      36: {
        title: "第七章：错误光环的祝福",
        body: [
          "第三十六层，见习修女承认自己的光环不是原装的。",
          "『我的那一个在实习第一天丢了。』她把现在这只取下来，放在掌心。『这个是失物处借我的。它总戴不正，因为它也在等主人。』",
          "她问：『那你为什么还戴？』",
          "修女想了很久：『因为来这里的人都很慌。如果我看起来也太慌，他们会以为自己没救了。』",
          "她忽然对这个地方温柔了一点。原来有些体面不是伪装，是为了让别人有勇气先乱一会儿。",
          "那天离开前，她帮修女把光环擦亮。没有戴正，但亮了。"
        ]
      },
      48: {
        title: "第七章：名字的旧主人",
        body: [
          "第四十八层，柜门终于打开一道缝。",
          "里面没有另一个她，只有一叠被折好的称呼：小魔女、房客、欠费人、旁听生、可疑摊贩、未申报建筑物。",
          "最底下压着一个很旧的名字，纸边被摸得发软。",
          "柜门后的声音说：『这些都是别人叫过你的。你要全部拿走吗？』",
          "她一张张看过去，发现每个称呼都不是完全错，也都不够完整。",
          "最后她只拿起那张失物牌，把其他称呼放回去。『它们可以留着。』她说，『但不要再替我排队。』"
        ]
      },
      60: {
        title: "第七章：失物处归还名字",
        body: [
          "第六十层，星坠失物处开始下雪。",
          "雪不是从天上来，而是从一个个被打开的包裹里飘出来。那些被找回的东西不再急着证明自己尊贵，只安静地回到手心、衣袋、旧信封和某些终于肯承认想念的人身边。",
          "她在第六十号柜前签下名字。",
          "柜门打开，里面没有过去的她。只有一面很小的镜子，一枚冷掉的邮戳，一小段铜管，一截粉笔，以及那张写着她名字的失物牌。",
          "见习修女问：『你失望吗？』",
          "她摇头。『不。这样比较好。』",
          "因为她终于明白，名字不是从前那个完整无损的自己。名字是一路弄丢又捡回的东西，边角磨损，背面有别人的字迹，但拿在手里时，仍然知道该往哪里走。",
          "小半贴在她脚边，悄悄把影子摊得更大一点。『那我也签一个。』它说，『签“本人附赠夜晚代理人”。』"
        ]
      }
    }
  },
  70: {
    chapterName: "第八章",
    world: "空鲸慢车",
    companion: "总报错站名的云雀列车员",
    object: "那张边角发光的半票",
    layerTitles: ["鲸背站台", "迟到名单", "半票补口", "慢车心跳", "窗外桌面", "云中转乘", "不宣布终点"],
    stakes: [
      "她要学会承认自己想回去，同时不把回去当成逃离现在的借口。",
      "慢车不催促她决定终点，却不断拆穿她把迷路说成自由的习惯。",
      "如果她急着下车，可能会回到桌面；也可能只回到那个还没学会说真话的自己。"
    ],
    places: [
      "鲸背车站停在云层里，站台边缘没有护栏，只有一排写着“请勿把犹豫扔下去”的木牌。",
      "车厢窗外不是风景，而是一段段没选过的路；它们像鱼群一样贴着玻璃游过去。",
      "餐车供应热面包和晚点证明，后者撒一点盐会变得比较好吃，但没人承认吃过。",
      "行李架上睡着许多迟到的人，他们没错过车，只是被列车记在了更长的名单里。",
      "驾驶室门口挂着鲸骨风铃，风铃每响一次，车厢就短暂地经过一个本来不会发生的早晨。"
    ],
    incidents: [
      "列车员把她的目的地报成“下一站：还没想好”，全车乘客竟然熟练点头。",
      "半票突然发光，要求她补齐另一半；补票口却说另一半在她尚未承认的愿望里。",
      "一位迟到三十年的旅客坚持自己只是提早到了未来，差点说服整节车厢。",
      "空鲸打了个喷嚏，云层裂开，露出桌面上那片熟悉的壁纸颜色。",
      "有人试图跳车回到过去，结果落在餐车，被罚洗一百只装后悔的杯子。"
    ],
    conversations: [
      "云雀列车员清清嗓子：『下一站，前方右转。抱歉，站名又从我嘴里跑了。』",
      "半票贴着她的手心发热：『自由行不等于没有方向。只是方向晚一点才愿意承认你。』",
      "小半趴在车窗上：『如果车记住迟到的人，那它会不会也记住影子？』",
      "餐车阿姨把面包推给她：『别急着决定去哪。饿着肚子做的选择，通常只是想结束。』",
      "鲸背深处传来低低的歌声，像一座城在睡梦里练习告别。"
    ],
    clues: [
      "她在票根背面看见一串编号，和星坠失物处的失物柜号码只差一位。",
      "车窗倒影里，镜海合租屋的备用钥匙自己开了一扇门，却没有催她进去。",
      "铜阀门在行李箱里轻轻滚动，像提醒她别把所有热都带走。",
      "粉笔在车厢地板写下：迟到不是罪名，停在原地才会变成证据。",
      "一枚旧邮戳盖在云雾上，印出两个字：途中。"
    ],
    quietTurns: [
      "她没有追问终点。前面几章已经教过她，太急着抵达的人容易把路误认成敌人。",
      "小半终于学会在飞行的车厢里保持形状，虽然形状很像一块骄傲的抹布。",
      "她把失物牌夹进票册里，名字和目的地贴得很近，却没有互相吞掉。",
      "半票不再催她补齐，只在她犹豫太久时亮一下，像一只懂礼貌的小灯。",
      "空鲸慢车越开越慢，慢到她能听见自己没说出口的决定正在靠站。"
    ],
    milestones: {
      1: {
        title: "第八章：空鲸慢车始发",
        body: [
          "第七十级洞窟第一层，她站在一头鲸的背上。",
          "鲸很大，大到云层在它身侧像被揉散的棉被；车站建在鲸背最平缓的地方，候车亭歪着，售票窗口里趴着一只眼神清澈但业务稀烂的云雀。",
          "『欢迎乘坐空鲸慢车。』云雀列车员说，『本车不保证准点，不保证目的地，不保证乘客下车以后还想去原来的地方。』",
          "她低头看票。票上没有终点，只有半截发光的边角。",
          "小半认真看了半天，评价道：『这车听起来很不负责。』",
          "列车员点头：『是的，所以我们叫自由行。』"
        ]
      },
      14: {
        title: "第八章：迟到名单",
        body: [
          "第十四层，列车员带她去看迟到名单。",
          "名单挂满一整节车厢，名字密密麻麻，有些已经被云雾泡软，有些还新得像刚刚后悔过。",
          "『迟到的人不会错过车。』云雀说，『他们只是会被车记住。被记住久了，就不知道自己是要上车，还是要向那次迟到道歉。』",
          "她在名单角落看见一行小字：桌面背面的租界，未申报建筑物，曾迟到于自己的生活。",
          "她伸手想擦掉，半票却轻轻烫了她一下。",
          "于是她没有擦。她只是把那行字旁边的灰尘抹干净，让它看起来不再那么像判决。"
        ]
      },
      28: {
        title: "第八章：没有目的地的补票口",
        body: [
          "第二十八层，补票口开在两节车厢之间。",
          "窗口后面坐着一只戴老花镜的鲸虱，算盘珠子每拨一下，窗外就有一条云路折断。",
          "『半票不能坐完全程。』鲸虱说，『请补齐你的目的地。』",
          "她问：『如果我还不知道呢？』",
          "鲸虱抬眼：『不知道可以。装作不需要就不行。』",
          "她沉默一会儿，把一路收来的钥匙、邮戳、摊位证、粉笔、铜阀门、失物牌都摆在窗口前。",
          "『这些算不算？』她问。",
          "鲸虱看了很久，把半票盖章退回：『算途中证明。目的地以后再补。』"
        ]
      },
      42: {
        title: "第八章：鲸的慢",
        body: [
          "第四十二层，空鲸突然停在云海中央。",
          "乘客们没有抱怨。他们熟练地拿出毯子、茶杯、未写完的信，像早就知道慢车真正的行程包括等待。",
          "她坐在车顶，听鲸的心跳。那声音很低，很远，像大地隔着天空说话。",
          "云雀列车员飞到她肩边：『它以前开得很快。快到乘客一下车，就忘了自己为什么出发。后来它开始慢下来。』",
          "她问：『慢一点就会记得吗？』",
          "云雀想了想：『不一定。但至少来得及发现自己在忘。』",
          "小半把自己摊成一小片阴凉，认真说：『我支持慢。慢的时候我比较像我。』"
        ]
      },
      56: {
        title: "第八章：车窗里的桌面",
        body: [
          "第五十六层，车窗外出现了她熟悉的桌面。",
          "图标、文件夹、壁纸、黑色菜单，甚至那块曾经怎么修都溢出一点的养成栏，都在云层后安静亮着。",
          "她几乎伸出手。",
          "半票亮得发白，像在提醒她：这不是终点，只是一扇很懂人的窗。",
          "车窗里的桌宠没有回头。她坐在桌面边缘，帽檐低低压着，像还没掉下去之前，也像已经走过很远以后。",
          "她把手收回来。",
          "小半问：『不回去吗？』",
          "她说：『会回去。但不是现在被窗户叫回去。』"
        ]
      },
      70: {
        title: "第八章：慢车不宣布终点",
        body: [
          "第七十层，空鲸慢车驶入一片没有轨道的晴空。",
          "云雀列车员终于报对一次站名：『下一站，黑曜自治会。请携带好行李、影子、未补齐的目的地，以及所有不适合托运的后悔。』",
          "车厢里响起很轻的掌声。不是为列车员，也是为每个终于承认自己还在路上的人。",
          "她的半票没有变完整，却多了一行字：允许中途改变想法，但请不要把迷路说成自由。",
          "空鲸低低鸣叫。她从鲸背下车时，云雾在靴边散开，露出一条黑色石阶。",
          "小半回头看慢车，忽然很认真地挥了挥影子。",
          "那辆车没有带她抵达什么。奇怪的是，她因此更像要去某处了。"
        ]
      }
    }
  },
  80: {
    chapterName: "第九章",
    world: "黑曜自治会",
    companion: "三句话就想休会的黑猫书记",
    object: "那只永远投弃权票的铃铛",
    layerTitles: ["临时议题", "旁听席", "弃权铃声", "椅子抗议", "麻烦证据", "休会失败", "未经批准"],
    stakes: [
      "她必须在一间擅长定义别人的会议厅里，保住自己不被一句结论钉死。",
      "自治会真正害怕的不是麻烦，而是没人负责；于是它想把所有活物都塞进表决结果。",
      "若她为了顺利离开而接受他们的称呼，前面那些地方的改变就会被改写成罪状。"
    ],
    places: [
      "会议厅像一块被雨夜磨亮的黑曜石，所有椅背都挺得比参会者更有原则。",
      "议程墙上挂满修正案，纸张层层覆盖，像一群不肯承认自己已经过时的鳞片。",
      "茶水间比议场危险，因为每句闲话都会自动生成临时议题。",
      "旁听席坐着许多沉默的人，他们的沉默被逐条编号，方便稍后统计为赞成。",
      "休会钟悬在天花板中央，钟摆每晃一下，黑猫书记的眼神就多一点渴望。"
    ],
    incidents: [
      "她刚坐下，沉默就被记录为赞成第八十七号议案：确认她是传说中的麻烦本人。",
      "小半咳嗽一声，被会议系统识别为修正案，要求重新定义影子的公民资格。",
      "弃权铃铛每次投票都弃权，却因为坚持太久，被推举为道德楷模。",
      "黑猫书记试图三句话内休会，结果前两句话都被登记成新议题。",
      "一把椅子控诉自己长期承载情绪劳动，要求所有人向它道歉。"
    ],
    conversations: [
      "黑猫书记压低声音：『在这里，正确发言的秘诀是别太有道理。有道理会被要求负责。』",
      "弃权铃铛叮了一下：『弃权不是逃避，是承认我还没听懂。』",
      "议长问她：『你是否承认自己造成了连续七个区域的行政混乱？』她答：『我只承认我路过时它们已经很乱。』",
      "小半在旁听席举手：『影子能不能拥有一票？』会议厅沉默三秒，立刻新增六十二页附件。",
      "黑猫书记把茶递给她：『别怕他们投票。投票只能决定称呼，决定不了你接下来怎么走。』"
    ],
    clues: [
      "会议记录里夹着空鲸慢车的半票，备注栏写着：目的地待议。",
      "粉笔在黑曜桌面写不出白字，却写出一行浅浅的热痕：不要把多数当作真相。",
      "失物牌被归档到“本人争议”盒里，盒子自己抗议分类过窄。",
      "镜海钥匙打开了档案柜最底层，里面装着所有被投票改名的门。",
      "龙眠供暖局的账单被列为公共情绪支出，黑猫看完叹了很长一口气。"
    ],
    quietTurns: [
      "她开始学会在发言前停一停，不是退缩，是不给会议系统抓住她慌乱的把柄。",
      "小半对公民资格产生了浓厚兴趣，虽然它主要关心有没有专属椅子。",
      "弃权铃铛常常在最热闹的时候安静下来，像一只拒绝被推着跑的小心脏。",
      "她发现自治会并不邪恶，只是太害怕没人负责，于是想把每个人都钉进表格。",
      "越往后，她越能分清：被讨论不是被理解，被表决也不是被决定。"
    ],
    milestones: {
      1: {
        title: "第九章：确认麻烦本人",
        body: [
          "第八十级洞窟第一层，她刚踏进黑曜自治会，门口的登记羽笔就激动得折断了笔尖。",
          "议长敲槌，声音像雨夜里关上一只木箱。『临时议题：确认来访者是否为传说中的麻烦本人。』",
          "她还没坐稳，旁听席的沉默已经被统计为赞成。",
          "黑猫书记趴在一摞会议记录上，眼睛半闭：『别紧张。本会效率很低。真要把你定罪，至少要先成立三个委员会。』",
          "小半问：『那我们有时间跑吗？』",
          "黑猫书记看了一眼钟：『如果没人提出反对跑步动议，理论上有。』"
        ]
      },
      16: {
        title: "第九章：影子的公民资格",
        body: [
          "第十六层，小半成为正式议题。",
          "原因很简单：它在旁听席咳嗽了一声。根据自治会规则，沉默是赞成，咳嗽是修正案，打喷嚏则视为要求重写章程。",
          "议长问小半是否要求公民资格。",
          "小半先看她，又看那些比人还严肃的椅子，小声说：『我想要一把不会把我坐扁的椅子。』",
          "会议厅安静下来。",
          "黑猫书记抬起头，第一次没有想休会。『记录。』它说，『影子提出的不是权力，是形状。』",
          "那天之后，旁听席多了一块不反光的小垫子。小半嘴上嫌丑，坐得很端正。"
        ]
      },
      32: {
        title: "第九章：弃权铃铛",
        body: [
          "第三十二层，她被要求立即表态。",
          "议案很长，长到读完前三页时，最前排的椅子已经开始打盹。大意是：为了维护秩序，是否应当把所有不确定的人暂时定义为问题。",
          "她握住铃铛。",
          "所有人都看着她。",
          "铃铛轻轻一响，投出弃权。",
          "议长皱眉：『弃权没有帮助。』",
          "她说：『有。它至少阻止我在没听懂的时候装作正义。』",
          "黑猫书记在记录末尾画了一只很小的猫爪。那大概是它能给出的最高赞赏。"
        ]
      },
      48: {
        title: "第九章：传说中的麻烦本人",
        body: [
          "第四十八层，自治会终于拿出证据。",
          "证据装了三箱：她导致租界延期拆迁，旧驿邮费重算，菜市场摊位规则修订，灰塔课程改革，合租屋房租争议重审，供暖局公共账单重分，失物处签收流程大改。",
          "议长念得口干舌燥，越念越像在朗读一份奇怪的功绩簿。",
          "她听完，忽然问：『如果这些地方本来就需要改变，那我到底是麻烦，还是证人？』",
          "会议厅里，椅子们第一次互相交换眼神。",
          "黑猫书记把“传说中的麻烦本人”划掉，改成“持续性不便但必要的来访者”。它想了想，又补一行：简称仍待讨论。"
        ]
      },
      64: {
        title: "第九章：休会失败",
        body: [
          "第六十四层，黑猫书记终于提出休会。",
          "它的理由非常充分：茶凉了，爪子酸了，世界暂时没有毁灭，大家可以明天再互相折磨。",
          "然而休会动议刚提出，旁听席有人沉默。沉默被视为赞成。又有人咳嗽。咳嗽被视为修正案。修正案要求讨论休会是否会伤害会议的自尊心。",
          "黑猫书记的尾巴慢慢炸开。",
          "她站起来，第一次主动敲响弃权铃。『我反对继续证明会议存在。』",
          "铃声在黑曜石墙面上荡了很久。那些严肃的椅子一把接一把放松下来，像终于被允许不是家具里的英雄。",
          "黑猫书记趴回记录本上，声音闷闷的：『本次休会失败，但人生短暂，我宣布先喝茶。』"
        ]
      },
      80: {
        title: "第九章：自治会没有通过她",
        body: [
          "第八十层，最终表决开始。",
          "议题是：是否准许她离开黑曜自治会，并承认她不必先被本会完整定义。",
          "赞成、反对、弃权的票数在墙上来回跳动，像一群不肯落地的黑鸟。",
          "最后，弃权铃铛自己滚到桌中央，叮了一声。",
          "会议系统卡住了。它第一次不知道该如何处理一个坚持不替别人下结论的答案。",
          "黑猫书记合上记录本：『议案未通过。』",
          "她愣住。",
          "黑猫慢吞吞补充：『所以本会没有权力拦你。恭喜，你未经批准地自由了。』",
          "离开时，小半把自己的小垫子夹在胳膊底下。它说这是公民财产，不拿白不拿。"
        ]
      }
    }
  },
  90: {
    chapterName: "第十章",
    world: "极光候车室",
    companion: "把眼泪装进票夹的售票员",
    object: "那张写着“稍后再来”的号码牌",
    layerTitles: ["返程叫号", "后悔行李", "极光门缝", "没掉下去的她", "眼泪票夹", "热可可", "稍后再来"],
    stakes: [
      "她终于靠近回家的门，却得先分清归程和逃跑之间那条很细的缝。",
      "候车室允许她想念桌面，也逼她承认：想念不等于可以丢下后来认识的一切。",
      "若她让那个没掉下去的自己替她回去，桌面会安稳，但小半和所有路过的地方都将失去见证人。"
    ],
    places: [
      "候车室亮得像世界尽头刚擦过玻璃，地面干净到能照见每个人藏起来的后悔。",
      "检票口后方没有轨道，只有一道极光门缝，门缝里传来无数个自己的脚步声。",
      "长椅上坐着准备返程的人，每个人怀里都抱着一件不肯托运的遗憾。",
      "热可可售卖机只收眼泪，找零是一小包勇气，但经常卡在出口。",
      "广播每隔一会儿就呼叫某个旧名字，声音温柔得像陷阱。"
    ],
    incidents: [
      "她的返程号码牌忽然亮起，窗口却告诉她：回家路线暂时缺少“现在的她”。",
      "售票员把眼泪塞进票夹，动作熟练得像在整理邮票。",
      "一位乘客带了太多后悔，行李秤压弯成月牙，仍然不肯放下一件。",
      "极光门缝里走出一个没掉下桌面的她，礼貌地问是否可以替她回去。",
      "广播叫到小半的名字，小半当场装作自己只是地毯设计。"
    ],
    conversations: [
      "售票员说：『每个人只能带一件后悔上车。不是惩罚，是车厢真的放不下。』",
      "号码牌闪了闪：『稍后再来不是拒绝，是请你别把逃跑误认成归程。』",
      "没掉下桌面的她问：『如果我一直留在原处，你是不是就不用这么累？』",
      "小半抱住小垫子：『我不想托运。我托运以后会不会变成普通阴影？』",
      "售票员把一杯热可可推来：『喝吧。热的东西不能解决问题，但能让人别在冷里假装坚强。』"
    ],
    clues: [
      "半票在号码牌旁边亮起，两个边角终于对上，却没有合成完整车票。",
      "弃权铃铛在检票口前响了一下，像同意她暂时不选择任何一个旧答案。",
      "失物牌背面浮出新字：已找到，不等于应立即归还。",
      "备用钥匙打不开极光门，却打开了她放在心里很久的一间小储物柜。",
      "粉笔写下最后一道题：如果回家不是退回原点，那你准备带谁一起进门？"
    ],
    quietTurns: [
      "她不再把想回去当成软弱。走了很久的人当然会想门，哪怕门后不再完全是旧房间。",
      "小半开始认真练习自己的名字，免得广播再叫它时，它只会装地毯。",
      "号码牌一直写着稍后再来，像一个烦人但诚实的朋友。",
      "她发现后悔并不都该丢掉。有些后悔像盐，太多会沉，少一点能让记忆有味道。",
      "极光照在她脸上时，她终于能同时想念桌面和前路，而不觉得自己背叛了哪一边。"
    ],
    milestones: {
      1: {
        title: "第十章：号码牌叫到她",
        body: [
          "第九十级洞窟第一层，她走进极光候车室。",
          "这里太亮了。亮到影子很难藏起来，亮到小半刚进门就缩成一团，嘴硬说自己是在节能。",
          "广播响起：『请号码牌“稍后再来”的乘客到三号窗口办理返程。』",
          "她低头，手里的号码牌正在发光。",
          "三号窗口后，售票员把一滴眼泪夹进票册，抬头朝她笑：『终于来了。别担心，很多人都是听见可以回去以后，才发现自己还没准备好。』"
        ]
      },
      18: {
        title: "第十章：只准带一件后悔",
        body: [
          "第十八层，行李秤前排起长队。",
          "候车室规定，每个返程乘客只能带一件后悔上车。有人抱着没说出口的道歉，有人拖着一场失败的告白，有人把整座城的黄昏塞进行李箱，假装那很轻。",
          "轮到她时，她把一路上的东西摆出来。",
          "售票员看着钥匙、邮戳、摊位证、粉笔、铜阀门、失物牌、半票、铃铛，轻声问：『哪一件是后悔？』",
          "她想了很久，说：『可能都不是。它们更像证物。证明我没有白白路过。』",
          "行李秤没有报警，只轻轻亮了一格。"
        ]
      },
      36: {
        title: "第十章：没掉下去的她",
        body: [
          "第三十六层，极光门缝里走出另一个她。",
          "那个人衣角干净，帽檐没有盐渍，手套没有烫洞，也没有因为签收自己而留下的墨痕。",
          "『我可以替你回去。』没掉下去的她说，『大家也许更习惯我。』",
          "她看着对方，忽然有点羡慕。",
          "不是羡慕轻松，而是羡慕那种没有被世界揉皱过的完整。",
          "小半却从她脚边探出来，很认真地问：『那我怎么办？你那里有我的位置吗？』",
          "没掉下去的她答不上来。",
          "于是她知道了。完整如果装不下同行的人，就只是另一种空。"
        ]
      },
      54: {
        title: "第十章：售票员的票夹",
        body: [
          "第五十四层，售票员把自己的票夹给她看。",
          "里面不是车票，而是一滴滴被压平的眼泪。每一滴都贴着小标签：父亲没有等到的春天，朋友没听完的解释，某个下午没敢伸出去的手。",
          "『你收集这些做什么？』她问。",
          "售票员说：『不是收集。是暂存。很多人上车前以为眼泪会拖慢他们，其实真正拖慢他们的是一直假装没哭过。』",
          "她摸了摸自己的号码牌。",
          "号码牌还是写着稍后再来。但这一次，她不觉得它在敷衍她。"
        ]
      },
      72: {
        title: "第十章：热可可找零",
        body: [
          "第七十二层，热可可售卖机卡住了。",
          "它吞了售票员一滴眼泪，却吐不出找零的勇气。候车室里的乘客们围成一圈，七嘴八舌提出技术指导，越指导机器越冒烟。",
          "她蹲下来，拍了拍售卖机侧面。",
          "机器哐当一声，掉出两杯热可可和一张纸条：勇气库存不足，请乘客自行分装。",
          "她把一杯递给小半，一杯递给没掉下去的她。",
          "三个人坐在长椅上喝热可可。谁也没有立刻解决命运，但嘴唇不再冻得发白。",
          "有时候所谓勇气，不过是先让自己暖到能开口。"
        ]
      },
      90: {
        title: "第十章：稍后再来",
        body: [
          "第九十层，三号窗口终于打开。",
          "售票员递给她一张返程票。票面没有写回家，也没有写异世界，只写着：可携带本人、影子，以及一件仍未命名的将来。",
          "她问：『现在就能走吗？』",
          "售票员点头，又摇头。『能。但你还差最后一处。终焉王座物业部的工单没有关。』",
          "小半震惊：『魔王城也归物业管？』",
          "售票员把眼泪票夹合上：『世界快坏掉的时候，最先失踪的通常不是魔王，是负责修东西的人。』",
          "号码牌上的“稍后再来”慢慢淡去，换成另一行字：回来可以，但请把门修好。",
          "她收起返程票。极光门缝在身后合拢，前方传来复印机过热的声音。"
        ]
      }
    }
  },
  100: {
    chapterName: "第十一章",
    world: "终焉王座物业部",
    companion: "负责盖章的骷髅前台",
    object: "那份皱巴巴的最终决战申请表",
    layerTitles: ["最终取号", "离职交接", "卡纸工单", "失败台阶", "王座维修", "阶段结案", "返工权"],
    stakes: [
      "她抵达所谓终点，才发现最难的不是击败魔王，而是不再把世界的坏全塞给一个名字。",
      "如果她接受一场漂亮的最终战，所有窗口都会鼓掌，然后继续漏水、欠费、误投、失物。",
      "这一章要求她把冒险从讨伐改成维修：不够热血，但更接近真正的负责。"
    ],
    places: [
      "魔王城顶层没有王座，只有一排投诉窗口和一台永远卡纸的复印机。",
      "红毯积满灰，灰里有很多脚印，方向全都朝向窗口，却很少有返回的痕迹。",
      "最终决战等候区摆着冷掉的红茶，杯垫上印着：请勿把人生全部押在一次预约上。",
      "档案室里堆满世界级工单，最底层那一摞已经长出细小的黑色蘑菇。",
      "王座原址被临时改成维修间，墙上挂着一块牌子：魔王离职交接未完成。"
    ],
    incidents: [
      "骷髅前台要求她填写最终决战申请表，表格第一页就问：请描述你希望打败魔王后解决的具体问题。",
      "复印机吐出一百份空白工单，每份都盖着“无人负责”。",
      "一群失败勇者的名字从台阶上站起来，抱怨自己被当成励志装饰太久。",
      "最终王座拒绝开战，理由是预约系统已停摆，且魔王本人离职多年。",
      "她发现最大的一张工单标题是：请修复把所有问题都推给终点的世界。"
    ],
    conversations: [
      "骷髅前台盖章盖到手腕咔咔响：『打魔王请先取号，投诉魔王请走二号窗，寻找魔王请不要为难前台。』",
      "最终决战申请表沙沙作响：『如果你不知道打赢以后要做什么，建议先别把我交上去。』",
      "小半望着空王座：『所以我们练到一百级，是来办手续的？』",
      "台阶上的旧勇者说：『我们以前都以为只要走到这里，就会有人告诉我们牺牲值得。没人说。只有窗口让我们补材料。』",
      "骷髅前台小声说：『魔王离职那天，留下的不是诅咒，是一张请假条。请假理由：长期被要求象征一切恶意，身心俱疲。』"
    ],
    clues: [
      "她把钥匙插进维修间，门后不是魔王，而是桌面背面那条浅河的源头。",
      "邮戳盖在最终决战申请表上，日期显示为明天之后的某个普通上午。",
      "粉笔在王座扶手写下最后一句旁听记录：问题不会因为被命名为魔王就变简单。",
      "铜阀门接上城顶管道，冷掉的红茶竟然重新冒出一点热气。",
      "返程票和半票叠在一起，边角终于严丝合缝，却仍然留着一条可供影子同行的缝。"
    ],
    quietTurns: [
      "她不再期待一场漂亮的终局。漂亮的终局太容易把后面的清理工作推给别人。",
      "小半对办手续很失望，但听说可以在申请表上拥有签名栏后又振作起来。",
      "骷髅前台不是敌人。它只是守着一座没人愿意承认已经荒废的结局。",
      "她开始把前面所有地方学来的办法放到一起：给门钥匙，给信日期，给账单责任，给名字空间，给后悔重量。",
      "越靠近最后，她越觉得这不是讨伐。更像一次迟到很久的维修。"
    ],
    milestones: {
      1: {
        title: "第十一章：最终决战请取号",
        body: [
          "第一百级洞窟第一层，魔王城顶层的门自动打开。",
          "她握紧法杖，准备迎接黑焰、咆哮、终焉王座，以及一个至少在构图上足够体面的最终敌人。",
          "门后传来复印机卡纸的声音。",
          "骷髅前台抬头，眼眶里两团蓝火疲惫地跳了一下：『最终决战请取号。投诉、补材料、查询魔王离职原因，请按窗口指示排队。』",
          "小半沉默很久，说：『我忽然怀念史莱姆。虽然我们没有遇到过，但我怀念。』",
          "她看着那台冒烟的复印机，忽然明白最后一章可能比战斗麻烦得多。"
        ]
      },
      20: {
        title: "第十一章：魔王离职交接未完成",
        body: [
          "第二十层，她读到魔王的离职交接。",
          "第一页写得很正式：本人因长期被要求代表灾难、税费、阴雨、失败恋爱、鞋带断裂等一切负面事件，现申请无限期休假。",
          "第二页开始字迹潦草：王座会漏风，红毯总掉毛，勇者每次都只问“你为什么作恶”，没人问过维修预算从哪里来。",
          "骷髅前台站在旁边，声音干巴巴的：『他走的时候没有带走宝物，只带走了茶杯。』",
          "她摸了摸那份交接书的边角。纸上有茶渍，也有被人用力擦过的黑印。",
          "她没有替魔王辩解。她只是在档案袋上补了一行小字：离职原因不能抵消旧账，但旧账也不能继续假装只有一个收件人。",
          "骷髅前台看了那行字很久，给它盖了一个歪歪的“待分派”。"
        ]
      },
      40: {
        title: "第十一章：失败勇者台阶",
        body: [
          "第四十层，通往王座旧址的台阶亮起一个个名字。",
          "那些名字曾经属于勇者、骑士、圣女、无名路人，后来被刻在台阶上，供后来的冒险者踩着热血往上走。",
          "其中一个名字问她：『你也是来证明我们没有白死的吗？』",
          "她没有立刻回答。",
          "她想起旧驿里迟到的信，灰塔里缺席的座位，供暖局里没人认领的账单。",
          "最后她说：『我证明不了。』",
          "台阶上的名字一阵骚动。",
          "她继续说：『但我可以不再把你们当成装饰。我可以把你们的名字从台阶上抄下来，放进记录里，像人一样，而不是像垫脚石。』",
          "很久以后，第一级台阶轻轻松开了她的靴底。"
        ]
      },
      60: {
        title: "第十一章：世界级工单",
        body: [
          "第六十层，她找到最大的一张工单。",
          "标题是：请修复把所有问题都推给终点的世界。",
          "下面的故障描述写了很多年：人们相信只要打败某个最终敌人，租界会自动安稳，旧信会自动抵达，市场会自动公平，学校会自动理解，房租账单、供暖欠费、遗失姓名、迟到列车、自治会议、返程后悔，都会自动变好。",
          "处理记录只有一行：等待勇者。",
          "她看着那四个字，手指慢慢攥紧。",
          "那不像求救，更像一张把所有人都钉在原地的便条。",
          "她拿起粉笔，在处理记录下面补了一行：请拆分问题，逐项处理。勇者不得作为唯一维修方案。"
        ]
      },
      80: {
        title: "第十一章：物业维修而非讨伐",
        body: [
          "第八十层，维修间终于亮灯。",
          "她把备用钥匙挂回门边，把邮戳盖在未寄出的明天，把摊位证贴到公告栏，把粉笔放进维修盒，把铜阀门接上冷掉的管道，把失物牌夹进姓名档案，把半票、弃权铃和号码牌摆在工作台上。",
          "每一样东西都很小，小到摆在王座旁边时，像一排认真但寒酸的工具。",
          "可漏水的地方也往往很小。门缝、纸角、账单尾数、一个没人接住的名字。",
          "她把工具一件件排齐，忽然觉得王座太大了。大到让人误以为只有宏大的东西才配修世界。",
          "骷髅前台看着工作台，问：『所以不打最终战了？』",
          "她说：『如果有人非要打，也可以排号。但我想先把漏水的地方补上。』",
          "小半郑重补充：『以及给影子保留签名栏。』"
        ]
      },
      100: {
        title: "第十一章：终焉王座物业部结案",
        body: [
          "第一百层，没有魔王坐在王座上等她。",
          "王座被挪到一边，下面垫着一块不太平整的木片，免得它继续压坏地板。复印机终于不再卡纸，冷掉的红茶冒着一点热气，投诉窗口前的队伍慢慢变短。",
          "骷髅前台把最终决战申请表递给她。表格最后一栏写着：是否确认结案？",
          "她没有马上签。",
          "她回头看见一路同行的小东西们：会挑剔发型的钥匙、潮湿邮戳、错字摊位证、半截粉笔、烫手阀门、失物牌、半票、弃权铃、号码牌。还有小半，正努力把自己的影子摊得像一张正式地毯。",
          "她把手悬在结案栏上方，停了很久。",
          "最后，她没有写“终结”。她写：阶段性完成，保留返工权。",
          "骷髅前台盖章。章声不响亮，甚至有点歪。",
          "但魔王城顶层的窗户打开了。风吹进来，带着桌面雨后电线的味道，也带着云层、海盐、热可可和一点点旧纸灰。",
          "返程票在她掌心亮起。小半抓住她的靴边，故作镇定地问：『回去以后，我还能有公民资格吗？』",
          "她把票对准窗外那条细细的光路，笑了一下：『当然。你的签名栏我留着。』",
          "窗外不是结尾。桌面背后那条浅河绕过王座残影，安静地流回屏幕边缘。"
        ]
      }
    }
  }
};

function getCurrentStoryEntries(state: CultivationState): StoryEntry[] {
  return state.storyEntries.filter((entry) => entry.id.startsWith(`${CURRENT_STORY_ID_PREFIX}-`));
}

function getGroundedStoryArc(areaLevel: number): GroundedStoryArc {
  return GROUNDED_STORY_ARCS[getAreaIndex(areaLevel)] ?? GROUNDED_STORY_ARCS[0];
}

function createChapterOneStory(area: AdventureArea, caveLayer: number): StoryEntry {
  const chapter = CHAPTER_ONE_STORIES[Math.max(0, Math.min(CHAPTER_ONE_STORIES.length - 1, caveLayer - 1))];

  return {
    id: `${CURRENT_STORY_ID_PREFIX}-lv-${area.level}-layer-${caveLayer}`,
    areaLevel: area.level,
    areaName: area.name,
    caveLayer,
    title: chapter.title,
    body: chapter.body,
    unlockedAt: Date.now()
  };
}

function createChapterTwoStory(area: AdventureArea, caveLayer: number): StoryEntry {
  const chapter = CHAPTER_TWO_STORIES[Math.max(0, Math.min(CHAPTER_TWO_STORIES.length - 1, caveLayer - 1))];

  return {
    id: `${CURRENT_STORY_ID_PREFIX}-lv-${area.level}-layer-${caveLayer}`,
    areaLevel: area.level,
    areaName: area.name,
    caveLayer,
    title: chapter.title,
    body: chapter.body,
    unlockedAt: Date.now()
  };
}

function createChapterThreeStory(area: AdventureArea, caveLayer: number): StoryEntry {
  const chapter = CHAPTER_THREE_STORIES[Math.max(0, Math.min(CHAPTER_THREE_STORIES.length - 1, caveLayer - 1))];

  return {
    id: `${CURRENT_STORY_ID_PREFIX}-lv-${area.level}-layer-${caveLayer}`,
    areaLevel: area.level,
    areaName: area.name,
    caveLayer,
    title: chapter.title,
    body: chapter.body,
    unlockedAt: Date.now()
  };
}

function createChapterFourStory(area: AdventureArea, caveLayer: number): StoryEntry {
  const chapter = CHAPTER_FOUR_STORIES[Math.max(0, Math.min(CHAPTER_FOUR_STORIES.length - 1, caveLayer - 1))];

  return {
    id: `${CURRENT_STORY_ID_PREFIX}-lv-${area.level}-layer-${caveLayer}`,
    areaLevel: area.level,
    areaName: area.name,
    caveLayer,
    title: chapter.title,
    body: chapter.body,
    unlockedAt: Date.now()
  };
}

function pickSerialChapterLine(lines: string[], caveLayer: number, offset: number): string {
  return lines[Math.abs(caveLayer * 7 + offset * 11) % lines.length];
}

function getSerialLayerTitle(arc: SerialChapterArc, caveLayer: number): string {
  const label = pickSerialChapterLine(arc.layerTitles, caveLayer, 6);
  return `${arc.chapterName}：${label}`;
}

function createSerialIncidentParagraph(arc: SerialChapterArc, event: AdventureEvent, caveLayer: number): string {
  const incident = pickSerialChapterLine(arc.incidents, caveLayer, 2);
  const variants = [
    `${arc.companion}把${arc.object}推到她面前。${incident}洞窟册把这一层登记成“${event.title}”，可她很快发现，名字里像战斗的部分往往只是外壳；真正难办的，是外壳下面那点没人愿意先开口的为难。`,
    `${incident}${arc.object}在旁边轻轻作响，像在催她别只看“${event.title}”这几个字。登记册喜欢把事情写得利落，可利落的标题底下，常常压着一截毛边。`,
    `${arc.companion}念出“${event.title}”时，语气像在报一件早就排队等候的旧案。${incident}她没有立刻拔出法杖；这一层更需要的，似乎是一点耐心和一张能听完话的椅子。`,
    `${arc.object}被摆到灯下，影子歪歪斜斜。${incident}所谓“${event.title}”并不急着扑上来，它先露出一角，让她看见麻烦也有自己不体面的来历。`
  ];
  return variants[Math.abs(caveLayer) % variants.length];
}

function createSerialChapterStory(
  area: AdventureArea,
  caveLayer: number,
  totalLayers: number,
  event: AdventureEvent,
  arc: SerialChapterArc
): StoryEntry {
  const milestone = arc.milestones[caveLayer];
  const isFinalLayer = caveLayer >= totalLayers;

  if (milestone) {
    return {
      id: `${CURRENT_STORY_ID_PREFIX}-lv-${area.level}-layer-${caveLayer}`,
      areaLevel: area.level,
      areaName: area.name,
      caveLayer,
      title: milestone.title,
      body: milestone.body.join("\n\n"),
      unlockedAt: Date.now()
    };
  }

  const phase =
    caveLayer <= Math.ceil(totalLayers * 0.25)
      ? "她还在摸这里的脾气：哪些规矩是墙，哪些只是旧伤口结出来的痂。"
      : caveLayer <= Math.ceil(totalLayers * 0.55)
        ? "到这一段，她已经能听见规矩背后的疲惫。麻烦不再只是挡路，更像一封写坏很多次、仍舍不得扔的信。"
        : caveLayer <= Math.ceil(totalLayers * 0.8)
          ? "越接近深处，前几章留下的东西越常冒出来。它们不替她做决定，只在她快忘记自己怎么走到这里时轻轻响一下。"
          : "最后几层开始收束。世界不再给她谜语，只把选择摆在她面前，让她自己签名。";
  const title = `${getSerialLayerTitle(arc, caveLayer)} ${caveLayer}/${totalLayers}`;
  const stake = pickSerialChapterLine(arc.stakes, caveLayer, 7);
  const body = [
    `第${caveLayer}层，${pickSerialChapterLine(arc.places, caveLayer, 1)}`,
    createSerialIncidentParagraph(arc, event, caveLayer),
    `${pickSerialChapterLine(arc.conversations, caveLayer, 3)}`,
    `${pickSerialChapterLine(arc.clues, caveLayer, 4)}${stake}`,
    `${phase}${pickSerialChapterLine(arc.quietTurns, caveLayer, 5)}`
  ].join("\n\n");

  return {
    id: `${CURRENT_STORY_ID_PREFIX}-lv-${area.level}-layer-${caveLayer}`,
    areaLevel: area.level,
    areaName: area.name,
    caveLayer,
    title: isFinalLayer ? `${arc.chapterName}：${arc.world}结章` : title,
    body,
    unlockedAt: Date.now()
  };
}

function createChapterFiveStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  return createSerialChapterStory(area, caveLayer, totalLayers, event, SERIAL_CHAPTER_ARCS[40]);
}

function createChapterSixStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  return createSerialChapterStory(area, caveLayer, totalLayers, event, SERIAL_CHAPTER_ARCS[50]);
}

function createChapterSevenStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  return createSerialChapterStory(area, caveLayer, totalLayers, event, SERIAL_CHAPTER_ARCS[60]);
}

function createChapterEightStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  return createSerialChapterStory(area, caveLayer, totalLayers, event, SERIAL_CHAPTER_ARCS[70]);
}

function createChapterNineStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  return createSerialChapterStory(area, caveLayer, totalLayers, event, SERIAL_CHAPTER_ARCS[80]);
}

function createChapterTenStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  return createSerialChapterStory(area, caveLayer, totalLayers, event, SERIAL_CHAPTER_ARCS[90]);
}

function createChapterElevenStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  return createSerialChapterStory(area, caveLayer, totalLayers, event, SERIAL_CHAPTER_ARCS[100]);
}

function createGroundedLayerStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  if (area.level === AREA_LEVELS[0]) {
    return createChapterOneStory(area, caveLayer);
  }
  if (area.level === 10) {
    return createChapterTwoStory(area, caveLayer);
  }
  if (area.level === 20) {
    return createChapterThreeStory(area, caveLayer);
  }
  if (area.level === 30) {
    return createChapterFourStory(area, caveLayer);
  }
  if (area.level === 40) {
    return createChapterFiveStory(area, caveLayer, totalLayers, event);
  }
  if (area.level === 50) {
    return createChapterSixStory(area, caveLayer, totalLayers, event);
  }
  if (area.level === 60) {
    return createChapterSevenStory(area, caveLayer, totalLayers, event);
  }
  if (area.level === 70) {
    return createChapterEightStory(area, caveLayer, totalLayers, event);
  }
  if (area.level === 80) {
    return createChapterNineStory(area, caveLayer, totalLayers, event);
  }
  if (area.level === 90) {
    return createChapterTenStory(area, caveLayer, totalLayers, event);
  }
  if (area.level === 100) {
    return createChapterElevenStory(area, caveLayer, totalLayers, event);
  }

  const arc = getGroundedStoryArc(area.level);
  const isFinalLayer = caveLayer >= totalLayers;
  const title = isFinalLayer
    ? `Lv.${area.level} ${area.name} · ${arc.world}的结账日`
    : `Lv.${area.level} ${area.name} · ${arc.world} ${caveLayer}/${totalLayers}`;
  const body = [
    `第${caveLayer}层的入口藏在${arc.place}。她刚踏进去，就闻见${arc.texture}。那味道贴着袖口不肯散，像这里的空气也懂得留人。`,
    `墙上贴着本层规则：${arc.localRule}。她读完没有立刻往前走，只把帽檐扶正，又确认了一遍退路还在不在。`,
    `${arc.recurringNpc}在半路拦住她，把${arc.ordinaryObject}塞进她手里。『拿着。』对方说，『不是护身符，是凭证。没有凭证的冒险，在这里会被当成闲逛。』`,
    `这一层的麻烦叫作「${event.title}」。它出现得不算凶，却刚好挡在最窄的地方。她处理到一半，才从旁人的低声交谈里听懂：${arc.civicProblem}。`,
    isFinalLayer
      ? `最后的门打开前，${arc.ordinaryObject}轻轻响了一声。她没有得到启示，只得到一张被折过很多次的临时收据。背面写着：『你可以走了。但上一件事还没有真的结束。』`
      : `离开前，她在墙角留下一个很小的记号。不是为了证明自己来过，只是怕下次回来时，连这个世界都装作不认识她。`
  ].join("\n\n");

  return {
    id: `${CURRENT_STORY_ID_PREFIX}-lv-${area.level}-layer-${caveLayer}`,
    areaLevel: area.level,
    areaName: area.name,
    caveLayer,
    title,
    body,
    unlockedAt: Date.now()
  };
}

function createLayerStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry {
  return createGroundedLayerStory(area, caveLayer, totalLayers, event);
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
    return 0.56 + depth * 0.06;
  }

  return 1.45 + areaIndex * 0.06 + depth * (0.3 + areaIndex * 0.02);
}

function getBossDifficulty(area: AdventureArea, caveLayer: number): number {
  const areaIndex = getAreaIndex(area.level);
  const depth = clampCaveLayer(caveLayer, area.level) - 1;
  if (area.level === AREA_LEVELS[0]) {
    return 0.92 + depth * 0.12;
  }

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
  const theme = getAreaStoryTheme(area.level);
  const bossName = pickStoryEntry(theme.bossNames, areaIndex * 17 + index + depth);
  const bossLead = pickStoryEntry(theme.bossLeadLines, area.level + index + depth);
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
    description: `Lv.${area.level} ${area.name}：${bossLead}${bossName}已在这片区域的尽头布下杀阵。`,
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

  const theme = getAreaStoryTheme(area.level);
  const roll = (area.level * 37 + index * 19) % 100;
  const depth = normalizedLayer - 1;
  const areaIndex = getAreaIndex(area.level);
  const danger = area.level + (index % 11) + depth * (5 + Math.floor(area.level / 8) + areaIndex);
  const reward = area.level * 2 + (index % 17);
  const kind = index % 20;
  const title = getAreaEventTitle(theme, kind, area.level * 13 + index * 17 + depth * 19 + roll * 23 + kind * 29);
  const mood = pickStoryEntry(theme.moodLines, area.level * 7 + index * 11 + depth * 13 + kind * 17);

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
    title,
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
  const removedEquipmentCount = trimEquipmentBag(state);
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
  if (removedEquipmentCount > 0) {
    parts.push(`背包已保留评分最高的 ${EQUIPMENT_BAG_LIMIT} 件装备`);
  }

  if (state.hp <= 0) {
    state.deathUntil = Date.now() + REST_MS;
    parts.push(`生命归零，进入 ${REST_MINUTES} 分钟休养，可清空金币或消耗醒梦羽立即复活`);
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

function getShopAreaPriceMultiplier(areaLevel: number): number {
  const areaIndex = Math.max(0, AREA_LEVELS.findIndex((level) => level === areaLevel));
  return 0.9 + areaIndex * 0.15;
}

function getShopItemPrice(item: ShopItem, state: CultivationState): number {
  let price = item.price * getShopAreaPriceMultiplier(state.selectedAreaLevel);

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
  claimAchievementReward(id: string, reward: AchievementReward): boolean;
  requestReset(): void;
  openGmDialog(): void;
  openStoryDialog(): void;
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
  let storyAreaFilter: number | "all" = "all";
  let guideVisible = false;
  let guideIndex = 0;
  let pendingDangerRank: DangerRank | null = null;
  let dungeonEnterEffectUntil = 0;
  let surfaceDrag: SurfaceDragState | null = null;
  let resetArmedUntil = 0;
  let gmPasswordDraft = "";
  let gmFeedback = "";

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
      claimAchievementReward: () => false,
      requestReset: () => undefined,
      openGmDialog: () => undefined,
      openStoryDialog: () => undefined,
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

  function formatAchievementReward(reward: AchievementReward): string {
    const parts: string[] = [];
    if (reward.gold) {
      parts.push(`金币+${reward.gold}`);
    }
    if (reward.exp) {
      parts.push(`经验+${reward.exp}`);
    }
    if (reward.itemId && reward.itemCount) {
      parts.push(`${getItemName(reward.itemId)}+${reward.itemCount}`);
    }
    if (reward.attack) {
      parts.push(`攻击+${reward.attack}`);
    }
    if (reward.maxHp) {
      parts.push(`生命+${reward.maxHp}`);
    }
    return parts.join("，");
  }

  function claimAchievementReward(id: string, reward: AchievementReward): boolean {
    if (!id || state.achievementRewardsClaimed.includes(id)) {
      return false;
    }

    state.achievementRewardsClaimed = [...state.achievementRewardsClaimed, id];
    state.gold += Math.max(0, Math.floor(reward.gold ?? 0));
    if (reward.itemId && reward.itemCount) {
      state.inventory[reward.itemId] += Math.max(0, Math.floor(reward.itemCount));
    }
    if (reward.attack) {
      state.attack += Math.max(0, Math.floor(reward.attack));
    }
    if (reward.maxHp) {
      const maxHpGain = Math.max(0, Math.floor(reward.maxHp));
      state.maxHp += maxHpGain;
      state.hp += maxHpGain;
    }

    const levelMessages = addExp(state, reward.exp ?? 0);
    const rewardText = formatAchievementReward(reward) || "奖励已领取";
    commit(`成就奖励：${rewardText}。${levelMessages.join(" ")}`);
    return true;
  }

  function unlockLayerStory(area: AdventureArea, caveLayer: number, totalLayers: number, event: AdventureEvent): StoryEntry | null {
    const story = createLayerStory(area, caveLayer, totalLayers, event);
    if (getCurrentStoryEntries(state).some((entry) => entry.id === story.id)) {
      return null;
    }

    state.storyEntries = [story, ...state.storyEntries].slice(0, 1000);
    addLog(state, `剧情解锁：${story.title}`);
    callbacks.speak(`新的异世界剧情已收录：${story.title}`, 3200);
    return story;
  }

  function getSurfaceBounds(): SurfacePosition {
    return {
      x: panelVisible ? Math.max(window.innerWidth, EXPANDED_SURFACE_WIDTH) : window.innerWidth,
      y: panelVisible ? Math.max(window.innerHeight, EXPANDED_SURFACE_HEIGHT) : window.innerHeight
    };
  }

  function clampSurfacePosition(surface: SurfaceId, position: SurfacePosition, element?: HTMLElement): SurfacePosition {
    const width = element?.offsetWidth || (surface === "bag" ? 460 : surface === "log" || surface === "story" ? 728 : 342);
    const height = element?.offsetHeight || (
      surface === "log" || surface === "story"
        ? 360
        : surface === "guide"
          ? 236
          : surface === "shop"
            ? 462
            : surface === "gm"
              ? 412
              : PANEL_HEIGHT
    );
    const margin = 8;
    const bounds = getSurfaceBounds();
    const maxX = Math.max(margin, bounds.x - width - margin);
    const maxY = Math.max(margin, bounds.y - height - margin);
    return {
      x: Math.max(margin, Math.min(maxX, Math.floor(position.x))),
      y: Math.max(margin, Math.min(maxY, Math.floor(position.y)))
    };
  }

  function getDefaultSurfacePosition(surface: SurfaceId): SurfacePosition {
    const bounds = getSurfaceBounds();
    const fallback: Record<SurfaceId, SurfacePosition> = {
      panel: { x: Math.max(8, Math.min(PET_VIEWPORT_WIDTH + 8, bounds.x - STATUS_COLUMN_WIDTH - 354)), y: 12 },
      shop: { x: Math.max(8, bounds.x - 354), y: 24 },
      bag: { x: Math.max(8, bounds.x - 484), y: 10 },
      log: { x: Math.max(8, bounds.x - 748), y: 12 },
      story: { x: Math.max(8, bounds.x - 748), y: 12 },
      gm: { x: Math.max(8, bounds.x - 354), y: 24 },
      guide: { x: Math.max(8, Math.min(PET_VIEWPORT_WIDTH + 8, bounds.x - STATUS_COLUMN_WIDTH - 354)), y: Math.max(8, bounds.y - 246) }
    };
    return fallback[surface];
  }

  function getSurfacePosition(surface: SurfaceId): SurfacePosition {
    return uiState.positions[surface] ?? getDefaultSurfacePosition(surface);
  }

  function applySurfacePosition(surface: SurfaceId, element: HTMLElement): void {
    const position = clampSurfacePosition(surface, getSurfacePosition(surface), element);
    uiState.positions[surface] = position;
    element.style.left = `${position.x}px`;
    element.style.top = `${position.y}px`;
  }

  function positionStatusCard(card: HTMLElement): void {
    const bounds = getSurfaceBounds();
    const panelPosition = clampSurfacePosition("panel", uiState.positions.panel ?? getDefaultSurfacePosition("panel"));
    const rightLeft = PANEL_WIDTH + STATUS_CARD_GAP;
    const leftLeft = -(STATUS_CARD_WIDTH + STATUS_CARD_GAP);
    const canUseRight = panelPosition.x + PANEL_WIDTH + STATUS_CARD_GAP + STATUS_CARD_WIDTH <= bounds.x - 8;
    const canUseLeft = panelPosition.x + leftLeft >= 8;

    let left = rightLeft;
    if (!canUseRight && canUseLeft) {
      left = leftLeft;
    } else if (!canUseRight) {
      left = Math.max(8 - panelPosition.x, Math.min(bounds.x - panelPosition.x - STATUS_CARD_WIDTH - 8, rightLeft));
    }

    card.style.left = `${left}px`;
    card.style.right = "auto";
    card.style.top = canUseRight || canUseLeft ? "82px" : "252px";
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
    const shouldResetPanelPosition = visible && !panelVisible;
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
    if (shouldResetPanelPosition) {
      uiState.positions.panel = getDefaultSurfacePosition("panel");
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
      callbacks.speak("已经进入当前关卡推进，商店要等下一次 Boss 战结束后才能使用。", 3200);
      return;
    }
    activeDialog = dialog;
    setPanelVisible(true);
  }

  function closeDialog(): void {
    activeDialog = null;
    render();
  }

  function openGmDialog(): void {
    gmFeedback = "";
    guideVisible = false;
    activeDialog = "gm";
    setPanelVisible(true);
  }

  function openStoryDialog(): void {
    guideVisible = false;
    activeDialog = "story";
    setPanelVisible(true);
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
      callbacks.speak(`当前区域还剩 ${state.areaRemaining} 层，完成 ${getCaveLayerCount(state.activeAreaLevel)} 层后才能换区域。`, 3400);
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
    callbacks.speak(`本轮区域危险度判定：${getDangerSummary(pendingDangerRank)}。`, 3600);
    render();
  }

  function cancelDungeonEntry(): void {
    pendingDangerRank = null;
    callbacks.speak("已取消进入当前区域。", 1800);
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
    unlockLayerStory(area, caveLayer, totalLayers, event);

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

  function isGmAuthorized(): boolean {
    return uiState.gmAuthorized === true;
  }

  function verifyGmPassword(password = gmPasswordDraft): void {
    const normalizedPassword = password.trim();
    if (normalizedPassword === GM_PASSWORD) {
      uiState.gmAuthorized = true;
      gmPasswordDraft = "";
      gmFeedback = "GM 权限已验证，可使用下方管理操作。";
      saveUiState(uiState);
      callbacks.speak("GM 权限已开启。", 2200);
      render();
      return;
    }

    gmPasswordDraft = normalizedPassword;
    gmFeedback = normalizedPassword ? "密码错误，请重新输入。" : "请先输入 GM 密码。";
    callbacks.speak("密码不对，再试一次。", 2200);
    render();
  }

  function revokeGmAccess(): void {
    uiState.gmAuthorized = false;
    gmPasswordDraft = "";
    gmFeedback = "GM 权限已关闭。";
    saveUiState(uiState);
    callbacks.speak("GM 权限已关闭。", 1800);
    render();
  }

  function getExactExpForLevels(levelCount: number): number {
    let remaining = Math.max(0, Math.floor(levelCount));
    let tempLevel = state.level;
    let tempExp = state.exp;
    let requiredExp = 0;

    while (remaining > 0) {
      requiredExp += expToNext(tempLevel) - tempExp;
      tempLevel += 1;
      tempExp = 0;
      remaining -= 1;
    }

    return requiredExp;
  }

  function gmAddGold(amount: number): void {
    const normalizedAmount = Math.max(0, Math.floor(amount));
    state.gold += normalizedAmount;
    commit(`GM：金币+${normalizedAmount}。`);
  }

  function gmAddLevels(levelCount: number): void {
    const normalizedLevels = Math.max(1, Math.floor(levelCount));
    const levelMessages = addExp(state, getExactExpForLevels(normalizedLevels));
    commit(`GM：提升 ${normalizedLevels} 级。${levelMessages.join(" ")}`.trim());
  }

  function gmUnlockSelectedArea(): void {
    if (state.level >= state.selectedAreaLevel) {
      callbacks.speak(`当前已经可以进入 Lv.${state.selectedAreaLevel} 区域。`, 2400);
      return;
    }

    const targetLevel = state.selectedAreaLevel;
    const levelMessages = addExp(state, getExactExpForLevels(targetLevel - state.level));
    commit(`GM：已解锁 Lv.${targetLevel} 区域。${levelMessages.join(" ")}`.trim());
  }

  function gmHealFull(): void {
    state.hp = getEffectiveMaxHp(state);
    commit("GM：生命已回满。");
  }

  function gmReviveNow(): void {
    state.deathUntil = null;
    state.hp = getEffectiveMaxHp(state);
    commit("GM：已立即复活并回满生命。");
  }

  function gmRestockSupplies(): void {
    state.inventory.smallPotion += 5;
    state.inventory.mediumPotion += 3;
    state.inventory.largePotion += 2;
    state.inventory.springDew += 2;
    state.inventory.reviveFeather += 3;
    state.inventory.travelCharm += 3;
    state.inventory.aegisCharm += 3;
    state.inventory.treasureCompass += 3;
    commit("GM：常用补给已补充。");
  }

  function gmJumpToBoss(): void {
    const chosenLevel = state.activeAreaLevel ?? state.selectedAreaLevel;
    state.activeAreaLevel = chosenLevel;
    state.activeDangerRank = state.activeDangerRank ?? "B";
    state.areaRemaining = 1;
    state.shopUnlockedAfterBoss = false;
    commit(`GM：${getArea(chosenLevel).name} 已推进到 Boss 层。`);
  }

  function gmUnlockShop(): void {
    state.shopUnlockedAfterBoss = true;
    commit("GM：商店已强制开放。");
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
    const price = getShopItemPrice(item, state);
    const purchaseText = isGrowthItem(item) && state.inventory[item.id] > 0 ? ` · 已买${state.inventory[item.id]}次` : "";
    const text = createTextBlock(`${item.name}${purchaseText}`, item.description);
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
    const count = item.category === "growth" ? `已买${state.inventory[item.id]}次` : `×${state.inventory[item.id]}`;
    const text = createTextBlock(`${item.name} ${count}`, item.description);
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

    const equipped = isEquipmentEquipped(state, item.instanceId);
    const sellPrice = getEquipmentSellPrice(item, state);
    const text = createTextBlock(`${item.name}${equipped ? " · 已装备" : ""}`, `${describeEquipment(item)} · 售价${sellPrice}G`);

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
      const text = createTextBlock(item ? `${slot.label}：${item.name}` : `${slot.label}：空`, item ? describeEquipment(item) : "这个部位还没有装备");
      if (item) {
        text.querySelector("strong")?.append(" ", createEquipmentQualityBadge(item));
      }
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

  function renderStoryPanel(): HTMLElement {
    const wrapper = document.createElement("div");
    wrapper.className = "cult-story-dialog";
    const currentStories = getCurrentStoryEntries(state);
    const storyCounts = AREAS.map((area) => ({
      area,
      unlocked: currentStories.filter((story) => story.areaLevel === area.level).length,
      total: getCaveLayerCount(area.level)
    }));
    const visibleStories = currentStories
      .filter((story) => storyAreaFilter === "all" || story.areaLevel === storyAreaFilter)
      .sort((a, b) => b.areaLevel - a.areaLevel || b.caveLayer - a.caveLayer);

    const intro = document.createElement("div");
    intro.className = "cult-story-intro";
    const introTitle = document.createElement("strong");
    introTitle.textContent = `异世界篇章 ${currentStories.length}`;
    const introDetail = document.createElement("span");
    introDetail.textContent = "每通关一层洞窟都会收录一段剧情；可按 Lv 区域筛选，未解锁区域会显示进度。";
    intro.append(introTitle, introDetail);
    wrapper.append(intro);

    const filters = document.createElement("div");
    filters.className = "cult-story-filters";
    const allButton = document.createElement("button");
    allButton.type = "button";
    allButton.className = "cult-story-filter";
    allButton.classList.toggle("is-active", storyAreaFilter === "all");
    allButton.textContent = `全部 ${currentStories.length}`;
    allButton.addEventListener("click", () => {
      storyAreaFilter = "all";
      render();
    });
    filters.append(allButton);

    for (const { area, unlocked, total } of storyCounts) {
      const filter = document.createElement("button");
      filter.type = "button";
      filter.className = "cult-story-filter";
      filter.classList.toggle("is-active", storyAreaFilter === area.level);
      filter.classList.toggle("is-empty", unlocked === 0);
      filter.textContent = `Lv.${area.level} ${unlocked}/${total}`;
      filter.title = area.name;
      filter.addEventListener("click", () => {
        storyAreaFilter = area.level;
        render();
      });
      filters.append(filter);
    }
    wrapper.append(filters);

    const list = document.createElement("div");
    list.className = "cult-story-list";
    if (visibleStories.length === 0) {
      const empty = document.createElement("div");
      empty.className = "cult-empty";
      empty.textContent = storyAreaFilter === "all"
        ? "还没有解锁剧情。先去通关一层洞窟，异世界的门会自己开一条缝。"
        : "这个区域还没有剧情记录，通关该 Lv 洞窟的任意一层后会收录。";
      list.append(empty);
    } else {
      let lastAreaLevel: number | null = null;
      for (const story of visibleStories) {
        if (storyAreaFilter === "all" && story.areaLevel !== lastAreaLevel) {
          const group = document.createElement("div");
          group.className = "cult-story-group";
          const area = getArea(story.areaLevel);
          const count = storyCounts.find((entry) => entry.area.level === story.areaLevel);
          group.textContent = `Lv.${story.areaLevel} ${area.name} · ${count?.unlocked ?? 0}/${count?.total ?? getCaveLayerCount(story.areaLevel)}`;
          list.append(group);
          lastAreaLevel = story.areaLevel;
        }

        const entry = document.createElement("article");
        entry.className = "cult-story-entry";
        const heading = document.createElement("div");
        heading.className = "cult-story-heading";
        const title = document.createElement("strong");
        title.textContent = story.title;
        const meta = document.createElement("span");
        meta.textContent = `Lv.${story.areaLevel} ${story.areaName} · 第${story.caveLayer}层`;
        heading.append(title, meta);

        const body = document.createElement("p");
        body.textContent = story.body;
        entry.append(heading, body);
        list.append(entry);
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
    overlay.className = activeDialog === "log" || activeDialog === "story" ? "cult-dialog-float cult-dialog-float-log" : "cult-dialog-backdrop";

    const dialog = document.createElement("section");
    const surfaceId: SurfaceId = activeDialog === "log"
      ? "log"
      : activeDialog === "story"
        ? "story"
      : activeDialog === "bag"
        ? "bag"
        : activeDialog === "gm"
          ? "gm"
          : "shop";
    dialog.className = activeDialog === "log" || activeDialog === "story" ? "cult-dialog cult-dialog-large" : "cult-dialog";
    if (activeDialog === "bag") {
      dialog.classList.add("cult-dialog-bag");
    }
    if (activeDialog === "shop") {
      dialog.classList.add("cult-dialog-shop");
    }
    if (activeDialog === "gm") {
      dialog.classList.add("cult-dialog-gm");
    }
    if (activeDialog === "story") {
      dialog.classList.add("cult-dialog-story");
    }
    applySurfacePosition(surfaceId, dialog);
    dialog.addEventListener("click", (event) => event.stopPropagation());

    const header = document.createElement("div");
    header.className = "cult-dialog-header";
    makeSurfaceDraggable(header, surfaceId, dialog);
    const title = document.createElement("strong");
    if (activeDialog === "shop") {
      title.textContent = "蓝晶商店";
    } else if (activeDialog === "bag") {
      title.textContent = "背包";
    } else if (activeDialog === "gm") {
      title.textContent = "GM 通道";
    } else if (activeDialog === "story") {
      title.textContent = "剧情回顾";
    } else {
      title.textContent = "探险记录";
    }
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
      const summaryTitle = document.createElement("strong");
      summaryTitle.textContent = activeCategory.label;
      const summaryDescription = document.createElement("span");
      summaryDescription.textContent = activeCategory.description;
      summary.append(summaryTitle, summaryDescription);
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
    } else if (activeDialog === "gm") {
      const gmPanel = document.createElement("div");
      gmPanel.className = "cult-gm";

      const hint = document.createElement("div");
      hint.className = "cult-gm-hint";
      const hintTitle = document.createElement("strong");
      hintTitle.textContent = isGmAuthorized() ? "GM 已授权" : "请输入 GM 密码";
      const hintDetail = document.createElement("span");
      hintDetail.textContent = isGmAuthorized()
        ? `当前角色 Lv.${state.level} · 金币 ${state.gold} · 生命 ${state.hp}/${getEffectiveMaxHp(state)}`
        : "验证通过后即可使用管理权限按钮。";
      hint.append(hintTitle, hintDetail);
      gmPanel.append(hint);

      if (!isGmAuthorized()) {
        const passwordRow = document.createElement("div");
        passwordRow.className = "cult-gm-password";
        const input = document.createElement("input");
        input.className = "cult-gm-input";
        input.type = "password";
        input.placeholder = "输入 GM 密码";
        input.value = gmPasswordDraft;
        input.autocomplete = "off";
        input.spellcheck = false;
        input.addEventListener("input", () => {
          gmPasswordDraft = input.value;
          gmFeedback = "";
        });
        input.addEventListener("keydown", (event) => {
          if (event.key === "Enter") {
            event.preventDefault();
            verifyGmPassword(input.value);
          }
        });
        passwordRow.append(
          input,
          button({ label: "验证", action: () => verifyGmPassword(input.value) })
        );
        gmPanel.append(passwordRow);
      } else {
        const actions = document.createElement("div");
        actions.className = "cult-gm-actions";
        const gmButtons: ButtonSpec[] = [
          { label: "金币+1000", action: () => gmAddGold(1000) },
          { label: "金币+10000", action: () => gmAddGold(10000) },
          { label: "升1级", action: () => gmAddLevels(1) },
          { label: "升10级", action: () => gmAddLevels(10) },
          { label: "解锁当前区", action: gmUnlockSelectedArea },
          { label: "补给补满", action: gmRestockSupplies },
          { label: "生命回满", action: gmHealFull },
          { label: "立即复活", action: gmReviveNow },
          { label: "直达Boss", action: gmJumpToBoss },
          { label: "强制开店", action: gmUnlockShop },
          { label: "关闭GM", action: revokeGmAccess }
        ];
        for (const spec of gmButtons) {
          actions.append(button(spec));
        }
        gmPanel.append(actions);
      }

      if (gmFeedback) {
        const feedback = document.createElement("div");
        feedback.className = "cult-gm-feedback";
        feedback.textContent = gmFeedback;
        gmPanel.append(feedback);
      }

      dialog.append(gmPanel);
    } else if (activeDialog === "story") {
      dialog.append(renderStoryPanel());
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
        ["区域", activeArea ? `${activeArea.name} 第 ${caveLayer}/${caveLayerCount} 层` : "未进入"],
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
    const panelBody = document.createElement("div");
    panelBody.className = "cult-panel-body";

    const title = document.createElement("div");
    title.className = "cult-title";
    makeSurfaceDraggable(title, "panel", panel);
    appendGuideTargetClass(title, "title");
    const titleText = document.createElement("strong");
    titleText.textContent = "魔女养成";
    title.append(titleText, button({ label: "引导", action: openGuide }));
    panelBody.append(title);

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
      const label = document.createElement("span");
      label.textContent = name;
      const content = document.createElement("strong");
      content.textContent = value;
      item.append(label, content);
      stats.append(item);
    }
    panelBody.append(stats);

    const areaBox = document.createElement("div");
    areaBox.className = "cult-area";
    if (lockedByLevel) {
      areaBox.classList.add("is-locked");
    }
    appendGuideTargetClass(areaBox, "area");
    const areaName = document.createElement("div");
    areaName.className = "cult-area-name";
    if (lockedByLevel) {
      const lock = document.createElement("span");
      lock.className = "cult-area-lock";
      lock.setAttribute("aria-hidden", "true");
      lock.textContent = "🔒";
      areaName.append(lock);
    }
    areaName.append(`Lv.${area.level} ${area.name}`);
    const areaProgress = document.createElement("div");
    areaProgress.className = "cult-area-sub";
    areaProgress.textContent = `${activeArea ? `当前区域：${activeArea.name} 第 ${caveLayer}/${caveLayerCount} 层，剩余 ${state.areaRemaining} 层` : `未进入当前区域 · 本区域共 ${caveLayerCount} 层`} · ${deathText}`;
    const areaDanger = document.createElement("div");
    areaDanger.className = "cult-area-sub";
    areaDanger.textContent = lockedByLevel ? "等级不足，先升级再来。" : `危险度：${activeDangerText}`;
    areaBox.append(areaName, areaProgress, areaDanger);
    panelBody.append(areaBox);

    if (pendingDangerRank) {
      const dangerConfig = getDangerConfig(pendingDangerRank);
      const dangerBox = document.createElement("div");
      dangerBox.className = `cult-danger-confirm danger-${pendingDangerRank.toLowerCase()}`;
      const dangerRank = document.createElement("div");
      dangerRank.className = "cult-danger-rank";
      dangerRank.textContent = dangerConfig.label;
      const dangerDetail = createTextBlock(`${dangerConfig.description}区域`, `难度 x${dangerConfig.difficultyMultiplier} · 奖励/装备发现 x${dangerConfig.rewardMultiplier}`);
      dangerDetail.className = "cult-danger-detail";
      const dangerActions = document.createElement("div");
      dangerActions.className = "cult-danger-actions";
      dangerActions.append(
        button({ label: "进入", action: confirmDungeonEntry }),
        button({ label: "取消", action: cancelDungeonEntry })
      );
      dangerBox.append(dangerRank, dangerDetail, dangerActions);
      positionStatusCard(dangerBox);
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
      reviveInfo.append(createTextBlock("生命归零", `金币复活至少需要 ${GOLD_REVIVE_MIN}G；也可以消耗醒梦羽，或等待 ${formatDuration(state.deathUntil - Date.now())} 后自动恢复。`));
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
      positionStatusCard(reviveBox);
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
    panelBody.append(actions);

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
    panelBody.append(log);
    panel.append(panelBody);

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
    claimAchievementReward,
    requestReset: resetForDebug,
    openGmDialog,
    openStoryDialog,
    toggleVisible
  };
}
