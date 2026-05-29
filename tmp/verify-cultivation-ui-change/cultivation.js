"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AREAS = exports.EVENTS_PER_AREA = exports.AREA_COUNT = exports.AREA_LEVELS = void 0;
exports.buildAreaEvents = buildAreaEvents;
exports.createCultivationPanel = createCultivationPanel;
exports.AREA_LEVELS = [1, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100];
exports.AREA_COUNT = exports.AREA_LEVELS.length;
exports.EVENTS_PER_AREA = 200;
const SAVE_KEY = "chibi-blue-mage-cultivation-v1";
const DAY_MS = 24 * 60 * 60 * 1000;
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
const SHOP_ITEMS = [
    {
        id: "smallPotion",
        name: "小回复药",
        price: 45,
        description: "恢复 35 点生命。"
    },
    {
        id: "largePotion",
        name: "大回复药",
        price: 120,
        description: "恢复 90 点生命。"
    },
    {
        id: "attackScroll",
        name: "水刃卷轴",
        price: 180,
        description: "永久攻击 +2。"
    },
    {
        id: "lifeCrystal",
        name: "蓝心晶",
        price: 220,
        description: "永久生命上限 +12。"
    },
    {
        id: "travelCharm",
        name: "探险护符",
        price: 90,
        description: "下一次探险伤害降低。"
    }
];
exports.AREAS = exports.AREA_LEVELS.map((level, index) => ({
    level,
    name: AREA_NAMES[index]
}));
function getTodayKey() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
}
function makeInventory() {
    return {
        smallPotion: 1,
        largePotion: 0,
        attackScroll: 0,
        lifeCrystal: 0,
        travelCharm: 0
    };
}
function createInitialState() {
    return {
        version: 1,
        level: 1,
        exp: 0,
        gold: 80,
        hp: 120,
        maxHp: 120,
        attack: 12,
        inventory: makeInventory(),
        selectedAreaLevel: 1,
        activeAreaLevel: null,
        areaRemaining: 0,
        checkedInDate: null,
        checkInStreak: 0,
        deathUntil: null,
        totalExplores: 0,
        log: ["养成系统已启动。"]
    };
}
function normalizeState(raw) {
    const fallback = createInitialState();
    if (!raw || typeof raw !== "object") {
        return fallback;
    }
    const data = raw;
    const inventory = { ...makeInventory(), ...(data.inventory ?? {}) };
    return {
        version: 1,
        level: clampInt(data.level, 1, 999, fallback.level),
        exp: clampInt(data.exp, 0, 99999999, fallback.exp),
        gold: clampInt(data.gold, 0, 99999999, fallback.gold),
        hp: clampInt(data.hp, 0, 999999, fallback.hp),
        maxHp: clampInt(data.maxHp, 1, 999999, fallback.maxHp),
        attack: clampInt(data.attack, 1, 999999, fallback.attack),
        inventory,
        selectedAreaLevel: normalizeAreaLevel(data.selectedAreaLevel, fallback.selectedAreaLevel),
        activeAreaLevel: typeof data.activeAreaLevel === "number"
            ? normalizeAreaLevel(data.activeAreaLevel, fallback.selectedAreaLevel)
            : null,
        areaRemaining: clampInt(data.areaRemaining, 0, 5, fallback.areaRemaining),
        checkedInDate: typeof data.checkedInDate === "string" ? data.checkedInDate : null,
        checkInStreak: clampInt(data.checkInStreak, 0, 9999, fallback.checkInStreak),
        deathUntil: typeof data.deathUntil === "number" ? data.deathUntil : null,
        totalExplores: clampInt(data.totalExplores, 0, 99999999, fallback.totalExplores),
        log: Array.isArray(data.log) ? data.log.slice(0, 8).filter((line) => typeof line === "string") : fallback.log
    };
}
function clampInt(value, min, max, fallback) {
    if (!Number.isFinite(value)) {
        return fallback;
    }
    return Math.max(min, Math.min(max, Math.floor(value)));
}
function normalizeAreaLevel(value, fallback) {
    if (!Number.isFinite(value)) {
        return fallback;
    }
    const numericValue = Math.floor(value);
    let normalized = exports.AREA_LEVELS[0];
    for (const level of exports.AREA_LEVELS) {
        if (level <= numericValue) {
            normalized = level;
        }
    }
    return normalized;
}
function loadState() {
    try {
        return normalizeState(JSON.parse(localStorage.getItem(SAVE_KEY) ?? "null"));
    }
    catch {
        return createInitialState();
    }
}
function saveState(state) {
    localStorage.setItem(SAVE_KEY, JSON.stringify(state));
}
function expToNext(level) {
    return 90 + level * 35 + Math.floor(level ** 1.35 * 12);
}
function addLog(state, line) {
    state.log = [line, ...state.log].slice(0, 8);
}
function addExp(state, amount) {
    const messages = [];
    state.exp += Math.max(0, Math.floor(amount));
    while (state.exp >= expToNext(state.level)) {
        state.exp -= expToNext(state.level);
        state.level += 1;
        state.maxHp += 10 + Math.floor(state.level / 4);
        state.attack += 2 + Math.floor(state.level / 12);
        state.hp = state.maxHp;
        messages.push(`升级到 Lv.${state.level}，生命和攻击提升。`);
    }
    return messages;
}
function getArea(level) {
    const normalizedLevel = normalizeAreaLevel(level, exports.AREA_LEVELS[0]);
    return exports.AREAS.find((area) => area.level === normalizedLevel) ?? exports.AREAS[0];
}
function buildAreaEvents(areaLevel) {
    const area = getArea(areaLevel);
    return Array.from({ length: exports.EVENTS_PER_AREA }, (_, index) => createAdventureEvent(area, index));
}
function createAdventureEvent(area, index) {
    const action = EVENT_ACTIONS[index % EVENT_ACTIONS.length];
    const object = EVENT_OBJECTS[Math.floor(index / EVENT_ACTIONS.length) % EVENT_OBJECTS.length];
    const mood = EVENT_MOODS[(area.level + index) % EVENT_MOODS.length];
    const roll = (area.level * 37 + index * 19) % 100;
    const danger = area.level + (index % 11);
    const reward = area.level * 2 + (index % 17);
    const kind = index % 20;
    let hpDelta = 0;
    let expDelta = reward + 5;
    let goldDelta = Math.floor(reward / 2);
    let attackDelta = 0;
    let maxHpDelta = 0;
    let itemId = null;
    if (kind <= 5) {
        hpDelta = -Math.max(3, Math.floor(danger * (0.9 + (roll % 5) * 0.08)));
        expDelta += Math.floor(danger * 1.4);
        goldDelta += Math.floor(danger * 0.7);
    }
    else if (kind <= 9) {
        goldDelta += 12 + Math.floor(reward * 1.6);
        expDelta += Math.floor(reward * 0.6);
    }
    else if (kind <= 12) {
        hpDelta = 10 + Math.floor(area.level * 0.45) + (index % 9);
        expDelta += Math.floor(reward * 0.4);
    }
    else if (kind <= 15) {
        hpDelta = -Math.max(2, Math.floor(danger * 0.55));
        expDelta += Math.floor(reward * 1.1);
        goldDelta += Math.floor(reward * 0.8);
    }
    else if (kind === 16) {
        itemId = "smallPotion";
        goldDelta += Math.floor(reward * 0.6);
    }
    else if (kind === 17) {
        itemId = roll > 45 ? "travelCharm" : "smallPotion";
        expDelta += Math.floor(reward * 0.8);
    }
    else if (kind === 18) {
        attackDelta = roll > 70 ? 1 : 0;
        expDelta += Math.floor(reward * 1.2);
    }
    else {
        maxHpDelta = roll > 72 ? 2 : 0;
        hpDelta += maxHpDelta;
        expDelta += Math.floor(reward * 1.1);
    }
    expDelta += index * 5;
    goldDelta += index;
    return {
        id: `area-${area.level}-event-${index + 1}`,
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
function isDeadLocked(state) {
    if (!state.deathUntil) {
        return false;
    }
    if (Date.now() >= state.deathUntil) {
        state.deathUntil = null;
        state.hp = Math.max(1, Math.floor(state.maxHp * 0.6));
        addLog(state, "休养结束，已经可以继续探险。");
        return false;
    }
    return true;
}
function applyEvent(state, event) {
    let hpDelta = event.hpDelta;
    if (hpDelta < 0 && state.inventory.travelCharm > 0) {
        state.inventory.travelCharm -= 1;
        hpDelta = Math.ceil(hpDelta * 0.45);
    }
    const guardedDamage = hpDelta < 0 ? Math.min(-1, hpDelta + Math.floor(state.attack / 5)) : hpDelta;
    state.hp = Math.max(0, Math.min(state.maxHp, state.hp + guardedDamage));
    state.gold = Math.max(0, state.gold + event.goldDelta);
    state.maxHp += event.maxHpDelta;
    state.attack += event.attackDelta;
    if (event.itemId) {
        state.inventory[event.itemId] += 1;
    }
    const levelMessages = addExp(state, event.expDelta);
    const parts = [
        event.title,
        guardedDamage !== 0 ? `生命${guardedDamage > 0 ? "+" : ""}${guardedDamage}` : "",
        event.expDelta ? `经验+${event.expDelta}` : "",
        event.goldDelta ? `金币+${event.goldDelta}` : "",
        event.attackDelta ? `攻击+${event.attackDelta}` : "",
        event.maxHpDelta ? `生命上限+${event.maxHpDelta}` : "",
        event.itemId ? `获得${getItemName(event.itemId)}` : ""
    ].filter(Boolean);
    if (state.hp <= 0) {
        state.deathUntil = Date.now() + DAY_MS;
        parts.push("生命归零，必须现实 1 天后才能继续探险");
    }
    if (levelMessages.length > 0) {
        parts.push(levelMessages.join(" "));
    }
    return parts.join(" / ");
}
function getItemName(itemId) {
    return SHOP_ITEMS.find((item) => item.id === itemId)?.name ?? itemId;
}
function formatDuration(ms) {
    const totalMinutes = Math.max(0, Math.ceil(ms / 60000));
    const hours = Math.floor(totalMinutes / 60);
    const minutes = totalMinutes % 60;
    return hours > 0 ? `${hours}小时${minutes}分` : `${minutes}分钟`;
}
function createCultivationPanel(callbacks) {
    const root = document.querySelector("#cultivation-panel");
    let state = loadState();
    let panelVisible = false;
    let activeDialog = null;
    if (!root) {
        return {
            getDebugState: () => ({
                areaCount: exports.AREA_COUNT,
                eventsPerArea: exports.EVENTS_PER_AREA,
                totalEvents: exports.AREA_COUNT * exports.EVENTS_PER_AREA,
                visible: false,
                dialog: null,
                state
            }),
            toggleVisible: () => undefined
        };
    }
    const panelRoot = root;
    panelRoot.classList.add("is-hidden");
    function commit(message) {
        state.hp = Math.min(state.hp, state.maxHp);
        saveState(state);
        if (message) {
            addLog(state, message);
            callbacks.speak(message, 3800);
        }
        render();
    }
    function setPanelVisible(visible) {
        panelVisible = visible;
        if (!panelVisible) {
            activeDialog = null;
        }
        panelRoot.classList.toggle("is-hidden", !panelVisible);
        render();
    }
    function toggleVisible() {
        setPanelVisible(!panelVisible);
        callbacks.speak(panelVisible ? "养成栏打开了。" : "养成栏收起来了。", 1800);
    }
    function openDialog(dialog) {
        activeDialog = dialog;
        setPanelVisible(true);
    }
    function closeDialog() {
        activeDialog = null;
        render();
    }
    function checkIn() {
        const today = getTodayKey();
        if (state.checkedInDate === today) {
            callbacks.speak("今天已经签到过了。", 2800);
            return;
        }
        state.checkedInDate = today;
        state.checkInStreak += 1;
        const gold = 70 + state.checkInStreak * 8;
        const exp = 35 + state.level * 5;
        state.gold += gold;
        state.inventory.smallPotion += state.checkInStreak % 3 === 0 ? 1 : 0;
        const levelMessages = addExp(state, exp);
        commit(`签到成功：金币+${gold}，经验+${exp}。${levelMessages.join(" ")}`);
    }
    function selectArea(offset) {
        if (state.activeAreaLevel && state.areaRemaining > 0) {
            callbacks.speak(`当前区域还剩 ${state.areaRemaining} 次探险，完成 5 次后才能换区域。`, 3400);
            return;
        }
        const currentIndex = Math.max(0, exports.AREAS.findIndex((area) => area.level === state.selectedAreaLevel));
        const nextIndex = Math.max(0, Math.min(exports.AREA_COUNT - 1, currentIndex + offset));
        state.selectedAreaLevel = exports.AREAS[nextIndex].level;
        commit();
    }
    function explore() {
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
        if (!state.activeAreaLevel || state.areaRemaining <= 0) {
            state.activeAreaLevel = chosenLevel;
            state.areaRemaining = 5;
        }
        const area = getArea(state.activeAreaLevel);
        const events = buildAreaEvents(area.level);
        const event = events[Math.floor(Math.random() * events.length)];
        const result = applyEvent(state, event);
        state.totalExplores += 1;
        state.areaRemaining = Math.max(0, state.areaRemaining - 1);
        if (state.areaRemaining === 0) {
            state.activeAreaLevel = null;
        }
        commit(`${area.name}：${result}`);
    }
    function buy(itemId) {
        const item = SHOP_ITEMS.find((entry) => entry.id === itemId);
        if (!item) {
            return;
        }
        if (state.gold < item.price) {
            callbacks.speak("金币不够，先去探险或签到吧。", 3000);
            return;
        }
        state.gold -= item.price;
        if (item.id === "attackScroll") {
            state.attack += 2;
        }
        else if (item.id === "lifeCrystal") {
            state.maxHp += 12;
            state.hp += 12;
        }
        else {
            state.inventory[item.id] += 1;
        }
        commit(`购买${item.name}成功。`);
    }
    function usePotion(itemId) {
        if (state.inventory[itemId] <= 0) {
            callbacks.speak("背包里没有这个道具。", 2600);
            return;
        }
        if (state.hp >= state.maxHp) {
            callbacks.speak("生命已经是满的。", 2600);
            return;
        }
        state.inventory[itemId] -= 1;
        const heal = itemId === "smallPotion" ? 35 : 90;
        state.hp = Math.min(state.maxHp, state.hp + heal);
        commit(`使用${getItemName(itemId)}，生命+${heal}。`);
    }
    function resetForDebug() {
        state = createInitialState();
        commit("养成存档已重置。");
    }
    function button({ label, action, disabled }) {
        const element = document.createElement("button");
        element.type = "button";
        element.className = "cult-button";
        element.textContent = label;
        element.disabled = Boolean(disabled);
        element.addEventListener("click", action);
        return element;
    }
    function renderDialog(panel) {
        if (!activeDialog) {
            return;
        }
        const overlay = document.createElement("div");
        overlay.className = "cult-dialog-backdrop";
        overlay.addEventListener("click", closeDialog);
        const dialog = document.createElement("section");
        dialog.className = "cult-dialog";
        dialog.addEventListener("click", (event) => event.stopPropagation());
        const header = document.createElement("div");
        header.className = "cult-dialog-header";
        const title = document.createElement("strong");
        title.textContent = activeDialog === "shop" ? "蓝晶商店" : "背包";
        header.append(title, button({ label: "关闭", action: closeDialog }));
        dialog.append(header);
        if (activeDialog === "shop") {
            const shop = document.createElement("div");
            shop.className = "cult-shop cult-dialog-list";
            for (const item of SHOP_ITEMS) {
                const row = document.createElement("div");
                row.className = "cult-shop-row";
                const text = document.createElement("div");
                text.innerHTML = `<strong>${item.name}</strong><span>${item.description}</span>`;
                row.append(text, button({ label: `${item.price}G`, action: () => buy(item.id), disabled: state.gold < item.price }));
                shop.append(row);
            }
            dialog.append(shop);
        }
        else {
            const bag = document.createElement("div");
            bag.className = "cult-bag-list";
            const rows = [
                {
                    item: SHOP_ITEMS[0],
                    count: state.inventory.smallPotion,
                    action: () => usePotion("smallPotion"),
                    disabled: state.inventory.smallPotion <= 0 || state.hp >= state.maxHp,
                    actionText: "使用"
                },
                {
                    item: SHOP_ITEMS[1],
                    count: state.inventory.largePotion,
                    action: () => usePotion("largePotion"),
                    disabled: state.inventory.largePotion <= 0 || state.hp >= state.maxHp,
                    actionText: "使用"
                },
                {
                    item: SHOP_ITEMS[4],
                    count: state.inventory.travelCharm,
                    disabled: true,
                    actionText: "被动"
                },
                {
                    item: SHOP_ITEMS[2],
                    count: 0,
                    disabled: true,
                    actionText: "购买即生效"
                },
                {
                    item: SHOP_ITEMS[3],
                    count: 0,
                    disabled: true,
                    actionText: "购买即生效"
                }
            ];
            for (const rowData of rows) {
                const row = document.createElement("div");
                row.className = "cult-shop-row";
                const text = document.createElement("div");
                text.innerHTML = `<strong>${rowData.item.name} ×${rowData.count}</strong><span>${rowData.item.description}</span>`;
                row.append(text, button({
                    label: rowData.actionText,
                    action: rowData.action ?? (() => undefined),
                    disabled: rowData.disabled
                }));
                bag.append(row);
            }
            dialog.append(bag);
        }
        overlay.append(dialog);
        panel.append(overlay);
    }
    function render() {
        isDeadLocked(state);
        const area = getArea(state.selectedAreaLevel);
        const activeArea = state.activeAreaLevel ? getArea(state.activeAreaLevel) : null;
        const selectedAreaIndex = Math.max(0, exports.AREAS.findIndex((entry) => entry.level === area.level));
        const canChangeArea = !state.activeAreaLevel || state.areaRemaining <= 0;
        const deathText = state.deathUntil ? `休养中 ${formatDuration(state.deathUntil - Date.now())}` : "可探险";
        const todayDone = state.checkedInDate === getTodayKey();
        const lockedByLevel = state.selectedAreaLevel > state.level;
        panelRoot.replaceChildren();
        const panel = document.createElement("section");
        panel.className = "cult-panel";
        const title = document.createElement("div");
        title.className = "cult-title";
        title.textContent = "蓝晶养成";
        panel.append(title);
        const stats = document.createElement("div");
        stats.className = "cult-stats";
        const statPairs = [
            ["Lv", String(state.level)],
            ["EXP", `${state.exp}/${expToNext(state.level)}`],
            ["金币", String(state.gold)],
            ["生命", `${state.hp}/${state.maxHp}`],
            ["攻击", String(state.attack)],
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
        areaBox.innerHTML = `
      <div class="cult-area-name">Lv.${area.level} ${area.name}</div>
      <div class="cult-area-sub">${activeArea ? `锁定：${activeArea.name}，剩余 ${state.areaRemaining}/5 次` : "未锁定区域"} · ${deathText}</div>
      <div class="cult-area-sub">${lockedByLevel ? "等级不足，先升级再来。" : `本区域事件：${exports.EVENTS_PER_AREA} 个随机事件`}</div>
    `;
        panel.append(areaBox);
        const actions = document.createElement("div");
        actions.className = "cult-actions";
        actions.append(button({ label: todayDone ? "已签到" : "每日签到", action: checkIn, disabled: todayDone }), button({ label: "探险一次", action: explore, disabled: Boolean(state.deathUntil) || lockedByLevel }), button({ label: "上一区", action: () => selectArea(-1), disabled: !canChangeArea || selectedAreaIndex <= 0 }), button({ label: "下一区", action: () => selectArea(1), disabled: !canChangeArea || selectedAreaIndex >= exports.AREA_COUNT - 1 }), button({ label: "商店", action: () => openDialog("shop") }), button({ label: "背包", action: () => openDialog("bag") }));
        panel.append(actions);
        const log = document.createElement("div");
        log.className = "cult-log";
        for (const line of state.log) {
            const entry = document.createElement("div");
            entry.textContent = line;
            log.append(entry);
        }
        panel.append(log);
        const reset = button({ label: "重置养成", action: resetForDebug });
        reset.classList.add("cult-reset");
        panel.append(reset);
        renderDialog(panel);
        panelRoot.append(panel);
        saveState(state);
    }
    render();
    window.setInterval(render, 30 * 1000);
    return {
        getDebugState: () => ({
            areaCount: exports.AREA_COUNT,
            eventsPerArea: exports.EVENTS_PER_AREA,
            totalEvents: exports.AREA_COUNT * exports.EVENTS_PER_AREA,
            visible: panelVisible,
            dialog: activeDialog,
            state
        }),
        toggleVisible
    };
}
