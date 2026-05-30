import "./style.css";
import { createCultivationPanel, type CultivationDebugState } from "./cultivation";

type PetManifest = {
  name: string;
  viewport: {
    width: number;
    height: number;
  };
  sprite: {
    image: string;
    images?: Record<SpriteImageKey, string>;
    x: number;
    y: number;
    width: number;
    height: number;
  };
  idle: {
    fps: number;
    frames: IdleFrame[];
  };
  staffTip: Point;
  hitAreas: HitArea[];
  actions: {
    sleepAfterMs: number;
    readDurationMs?: number;
    sleepDurationMs?: number;
    pageTurnEveryMs?: number;
    pageTurnFrameMs?: number;
    transitionFrameMs?: number;
  };
  dialogue: Record<"head" | "staff" | "drag" | "sleep" | "wake", string[]>;
};

type SpriteImageKey =
  | "open"
  | "half"
  | "closed"
  | "reading"
  | "readingTurn1"
  | "readingTurn2"
  | "readingTurn3"
  | "readingTurn4"
  | "readingTurn5"
  | "readingDrowsy"
  | "readingRest"
  | "exprHappy"
  | "exprShy"
  | "exprSurprised"
  | "exprAngry"
  | "exprWorried"
  | "exprSmug"
  | "exprFocused"
  | "exprSleepy"
  | "exprHurt"
  | "exprHit"
  | "exprSparkle";

type ExpressionImageKey =
  | "exprHappy"
  | "exprShy"
  | "exprSurprised"
  | "exprAngry"
  | "exprWorried"
  | "exprSmug"
  | "exprFocused"
  | "exprSleepy"
  | "exprHurt"
  | "exprHit"
  | "exprSparkle";

type IdleFrame = {
  bodyOffsetX: number;
  bodyOffsetY: number;
  rotationDeg: number;
  scaleX: number;
  scaleY: number;
  blink: number;
};

type Point = {
  x: number;
  y: number;
};

type HitArea =
  | {
      id: "head";
      shape: "ellipse";
      x: number;
      y: number;
      rx: number;
      ry: number;
    }
  | {
      id: "staff";
      shape: "rect";
      x: number;
      y: number;
      width: number;
      height: number;
    };

type PetMode = "idle" | "head" | "magic" | "read" | "readToSleep" | "sleep" | "sleepToRead";

type SpeechBubble = {
  text: string;
  until: number;
};

type WaterEffect = {
  bornAt: number;
  duration: number;
  seed: number;
};

type ExpressionState = {
  key: ExpressionImageKey | null;
  startedAt: number;
  until: number;
};

type PetUtilityAction =
  | "toggle-cultivation"
  | "toggle-achievements"
  | "random-expression"
  | "show-time"
  | "focus-25"
  | "break-5"
  | "remind-10"
  | "test-5"
  | "cancel-timer"
  | "reset-cultivation";

type UtilityTimer = {
  label: string;
  doneText: string;
  timeoutId: number;
  endsAt: number;
};

type WindowLayout = "compact" | "expanded";

type AchievementDefinition = {
  id: string;
  title: string;
  description: string;
  target: number;
  getValue: (debugState: CultivationDebugState | null) => number;
};

type AchievementProgress = {
  value: number;
  percent: number;
  unlocked: boolean;
};

type AchievementEntry = {
  definition: AchievementDefinition;
  progress: AchievementProgress;
};

type DragState = {
  active: boolean;
  moved: boolean;
  pointerId: number | null;
  lastScreenPoint: Point | null;
  startClientPoint: Point;
  frameRequested: boolean;
  updateInFlight: boolean;
  pendingWhileBusy: boolean;
};

type DebugWindow = Window & {
  __PET_DEBUG__?: {
    loaded: boolean;
    mode: PetMode;
    idleFrameCount: number;
    idleFps: number;
    imageComplete: boolean;
    waterEffectCount: number;
    expression: ExpressionImageKey | null;
    cultivation?: CultivationDebugState;
  };
};

const canvasElement = document.querySelector<HTMLCanvasElement>("#pet-canvas");
if (!canvasElement) {
  throw new Error("Missing pet canvas.");
}
const canvas: HTMLCanvasElement = canvasElement;

const achievementPanelElement = document.querySelector<HTMLElement>("#achievement-panel");
if (!achievementPanelElement) {
  throw new Error("Missing achievement panel.");
}
const achievementPanel: HTMLElement = achievementPanelElement;

const canvasContext = canvas.getContext("2d");
if (!canvasContext) {
  throw new Error("Canvas 2D context is unavailable.");
}
const ctx: CanvasRenderingContext2D = canvasContext;

const petAPI = window.petAPI ?? {
  getCursorPoint: async () => ({
    x: window.screenX + window.innerWidth / 2,
    y: window.screenY + window.innerHeight / 2
  }),
  moveWindow: async () => false,
  setWindowLayout: async (_layout: WindowLayout) => false,
  showMenu: async () => undefined,
  notify: async () => false,
  onUtilityAction: () => () => undefined,
  quit: async () => undefined
};

const assetUrl = (fileName: string) => new URL(`./pet/${fileName}`, window.location.href).toString();
const DEFAULT_READ_DURATION_MS = 20000;
const DEFAULT_SLEEP_DURATION_MS = 14000;
const DEFAULT_PAGE_TURN_EVERY_MS = 5200;
const DEFAULT_PAGE_TURN_FRAME_MS = 120;
const DEFAULT_TRANSITION_FRAME_MS = 220;
const EXPRESSION_DURATION_MS = 3200;
const EXPRESSION_FADE_MS = 260;
const PAGE_TURN_SEQUENCE: SpriteImageKey[] = [
  "readingTurn1",
  "readingTurn2",
  "readingTurn3",
  "readingTurn4",
  "readingTurn5"
];
const READ_TO_SLEEP_SEQUENCE: SpriteImageKey[] = [
  "reading",
  "readingTurn1",
  "readingDrowsy",
  "readingRest",
  "closed"
];
const SLEEP_TO_READ_SEQUENCE: SpriteImageKey[] = ["closed", "readingRest", "readingDrowsy", "reading", "readingTurn5"];
const EXPRESSION_KEYS: ExpressionImageKey[] = [
  "exprHappy",
  "exprShy",
  "exprSurprised",
  "exprAngry",
  "exprWorried",
  "exprSmug",
  "exprFocused",
  "exprSleepy",
  "exprHurt",
  "exprSparkle"
];
const HEAD_EXPRESSION_KEYS: ExpressionImageKey[] = [
  "exprHappy",
  "exprShy",
  "exprSurprised",
  "exprSmug",
  "exprHurt"
];
const STAFF_EXPRESSION_KEYS: ExpressionImageKey[] = ["exprFocused", "exprSparkle", "exprSurprised"];

const ACHIEVEMENTS: AchievementDefinition[] = [
  {
    id: "first-step",
    title: "初入洞窟",
    description: "完成 1 次探险",
    target: 1,
    getValue: (debugState) => debugState?.state.totalExplores ?? 0
  },
  {
    id: "cave-walker",
    title: "洞窟熟客",
    description: "完成 30 次探险",
    target: 30,
    getValue: (debugState) => debugState?.state.totalExplores ?? 0
  },
  {
    id: "deep-runner",
    title: "深层行者",
    description: "完成 100 次探险",
    target: 100,
    getValue: (debugState) => debugState?.state.totalExplores ?? 0
  },
  {
    id: "novice-mage",
    title: "见习魔女",
    description: "角色达到 Lv.10",
    target: 10,
    getValue: (debugState) => debugState?.state.level ?? 1
  },
  {
    id: "blue-archmage",
    title: "蓝焰大魔女",
    description: "角色达到 Lv.50",
    target: 50,
    getValue: (debugState) => debugState?.state.level ?? 1
  },
  {
    id: "coin-pouch",
    title: "钱袋鼓鼓",
    description: "持有 1000 金币",
    target: 1000,
    getValue: (debugState) => debugState?.state.gold ?? 0
  },
  {
    id: "equipment-rack",
    title: "装备收藏家",
    description: "背包拥有 20 件装备",
    target: 20,
    getValue: (debugState) => debugState?.state.equipmentBag.length ?? 0
  },
  {
    id: "fully-equipped",
    title: "六件套",
    description: "装备满 6 个部位",
    target: 6,
    getValue: (debugState) => {
      const equipped = debugState?.state.equipped;
      return equipped ? Object.values(equipped).filter(Boolean).length : 0;
    }
  },
  {
    id: "daily-rhythm",
    title: "每日节奏",
    description: "签到连击达到 7 天",
    target: 7,
    getValue: (debugState) => debugState?.state.checkInStreak ?? 0
  }
];

const state = {
  manifest: null as PetManifest | null,
  images: null as Record<SpriteImageKey, HTMLImageElement> | null,
  mode: "idle" as PetMode,
  modeStartedAt: performance.now(),
  modeUntil: 0,
  lastInteractionAt: performance.now(),
  bubble: null as SpeechBubble | null,
  utilityTimer: null as UtilityTimer | null,
  expression: {
    key: null,
    startedAt: 0,
    until: 0
  } as ExpressionState,
  waterEffects: [] as WaterEffect[],
  drag: {
    active: false,
    moved: false,
    pointerId: null,
    lastScreenPoint: null,
    startClientPoint: { x: 0, y: 0 },
    frameRequested: false,
    updateInFlight: false,
    pendingWhileBusy: false
  } as DragState
};

let cultivationPanel: ReturnType<typeof createCultivationPanel> | null = null;
let achievementPanelVisible = false;
let achievementLastRenderedAt = 0;
let achievementLastSignature = "";
let achievementScrollTop = 0;
let cultivationPanelVisible = false;
let currentWindowLayout: WindowLayout = "compact";

const randomItem = <T>(items: readonly T[]): T | undefined => items[Math.floor(Math.random() * items.length)];

function syncWindowLayout(): void {
  const nextLayout: WindowLayout = achievementPanelVisible || cultivationPanelVisible ? "expanded" : "compact";
  if (nextLayout === currentWindowLayout) {
    return;
  }
  currentWindowLayout = nextLayout;
  void petAPI.setWindowLayout(nextLayout);
}

function resizeCanvas(): void {
  const viewport = state.manifest?.viewport;
  const cssWidth = viewport?.width ?? window.innerWidth;
  const cssHeight = viewport?.height ?? window.innerHeight;
  const dpr = Math.max(1, Math.min(window.devicePixelRatio || 1, 2));
  const width = Math.max(1, Math.round(cssWidth * dpr));
  const height = Math.max(1, Math.round(cssHeight * dpr));

  canvas.style.width = `${cssWidth}px`;
  canvas.style.height = `${cssHeight}px`;

  if (canvas.width !== width || canvas.height !== height) {
    canvas.width = width;
    canvas.height = height;
  }
}

function toVirtualPoint(clientX: number, clientY: number): Point {
  const manifest = state.manifest;
  if (!manifest) {
    return { x: clientX, y: clientY };
  }

  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * manifest.viewport.width,
    y: ((clientY - rect.top) / rect.height) * manifest.viewport.height
  };
}

function markInteraction(): void {
  state.lastInteractionAt = performance.now();
  if (isRestCycleMode(state.mode)) {
    const wasSleeping = state.mode === "sleep";
    setMode("idle", 0);
    if (wasSleeping) {
      say("wake");
    }
  }
}

function say(kind: keyof PetManifest["dialogue"], duration = 2200): void {
  const manifest = state.manifest;
  if (!manifest) {
    return;
  }

  const text = randomItem(manifest.dialogue[kind]);
  if (!text) {
    return;
  }

  showBubble(text, duration);
}

function showBubble(text: string, duration = 2600): void {
  state.bubble = {
    text,
    until: performance.now() + duration
  };
}

function formatClockTime(date: Date): string {
  return date.toLocaleTimeString("zh-CN", {
    hour: "2-digit",
    minute: "2-digit"
  });
}

function formatClockDate(date: Date): string {
  return date.toLocaleDateString("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short"
  });
}

function formatTimer(ms: number): string {
  const totalSeconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

function clearUtilityTimer(showMessage: boolean): void {
  if (!state.utilityTimer) {
    if (showMessage) {
      showBubble("现在没有正在计时的任务。");
    }
    return;
  }

  window.clearTimeout(state.utilityTimer.timeoutId);
  state.utilityTimer = null;
  if (showMessage) {
    showBubble("计时已经取消。");
  }
}

function startUtilityTimer(label: string, durationMs: number, doneText: string): void {
  clearUtilityTimer(false);
  const endsAt = performance.now() + durationMs;
  const timeoutId = window.setTimeout(() => {
    state.utilityTimer = null;
    showBubble(doneText, 6000);
    void petAPI.notify({ title: "桌宠提醒", body: doneText });
  }, durationMs);

  state.utilityTimer = {
    label,
    doneText,
    timeoutId,
    endsAt
  };
  showBubble(`${label}开始，${Math.round(durationMs / 60000)} 分钟后提醒你。`, 3600);
}

function getAchievementProgress(definition: AchievementDefinition): AchievementProgress {
  const value = Math.max(0, Math.floor(definition.getValue(cultivationPanel?.getDebugState() ?? null)));
  return {
    value,
    percent: Math.min(100, Math.floor((value / definition.target) * 100)),
    unlocked: value >= definition.target
  };
}

function getAchievementEntries(): AchievementEntry[] {
  return ACHIEVEMENTS.map((definition) => ({
    definition,
    progress: getAchievementProgress(definition)
  }));
}

function getAchievementSignature(entries: AchievementEntry[]): string {
  return entries.map((entry) => `${entry.definition.id}:${entry.progress.value}`).join("|");
}

function renderAchievementPanel(entries = getAchievementEntries()): void {
  const currentList = achievementPanel.querySelector<HTMLElement>(".achievement-list");
  achievementScrollTop = currentList?.scrollTop ?? achievementScrollTop;
  achievementLastRenderedAt = performance.now();
  achievementLastSignature = getAchievementSignature(entries);
  achievementPanel.classList.toggle("is-hidden", !achievementPanelVisible);
  achievementPanel.replaceChildren();

  if (!achievementPanelVisible) {
    achievementLastSignature = "";
    achievementScrollTop = 0;
    return;
  }

  const unlockedCount = entries.filter((entry) => entry.progress.unlocked).length;

  const panel = document.createElement("section");
  panel.className = "achievement-card";

  const header = document.createElement("div");
  header.className = "achievement-header";
  const title = document.createElement("div");
  title.innerHTML = `<strong>成就</strong><span>${unlockedCount}/${ACHIEVEMENTS.length}</span>`;
  const closeButton = document.createElement("button");
  closeButton.className = "achievement-close";
  closeButton.type = "button";
  closeButton.textContent = "关闭";
  closeButton.addEventListener("click", () => {
    achievementPanelVisible = false;
    syncWindowLayout();
    renderAchievementPanel();
  });
  header.append(title, closeButton);
  panel.append(header);

  const list = document.createElement("div");
  list.className = "achievement-list";
  for (const { definition, progress } of entries) {
    const item = document.createElement("div");
    item.className = "achievement-item";
    item.classList.toggle("is-unlocked", progress.unlocked);

    const text = document.createElement("div");
    text.className = "achievement-text";
    const cappedValue = Math.min(progress.value, definition.target);
    text.innerHTML = `<strong>${definition.title}</strong><span>${definition.description} · ${cappedValue}/${definition.target}</span>`;

    const badge = document.createElement("div");
    badge.className = "achievement-badge";
    badge.textContent = progress.unlocked ? "已达成" : `${progress.percent}%`;

    const bar = document.createElement("div");
    bar.className = "achievement-bar";
    const fill = document.createElement("div");
    fill.style.width = `${progress.percent}%`;
    bar.append(fill);

    item.append(text, badge, bar);
    list.append(item);
  }
  panel.append(list);
  achievementPanel.append(panel);
  list.scrollTop = achievementScrollTop;
}

function refreshAchievementPanelIfNeeded(now: number): void {
  if (!achievementPanelVisible || now - achievementLastRenderedAt <= 1000) {
    return;
  }

  achievementLastRenderedAt = now;
  const entries = getAchievementEntries();
  if (getAchievementSignature(entries) !== achievementLastSignature) {
    renderAchievementPanel(entries);
  }
}

function handleUtilityAction(action: PetUtilityAction): void {
  state.lastInteractionAt = performance.now();

  if (action === "toggle-cultivation") {
    cultivationPanel?.toggleVisible();
    return;
  }

  if (action === "reset-cultivation") {
    cultivationPanel?.requestReset();
    return;
  }

  if (action === "toggle-achievements") {
    achievementPanelVisible = !achievementPanelVisible;
    syncWindowLayout();
    renderAchievementPanel();
    showBubble(achievementPanelVisible ? "成就面板打开了。" : "成就面板收起来了。", 1800);
    return;
  }

  if (action === "random-expression") {
    triggerExpression();
    showBubble("随机表情启动。", 2200);
    return;
  }

  if (action === "show-time") {
    const now = new Date();
    showBubble(`${formatClockDate(now)} ${formatClockTime(now)}`, 4200);
    return;
  }

  if (action === "focus-25") {
    startUtilityTimer("专注", 25 * 60 * 1000, "25 分钟专注结束，起来活动一下吧。");
    return;
  }

  if (action === "break-5") {
    startUtilityTimer("休息", 5 * 60 * 1000, "5 分钟休息结束，可以回来继续啦。");
    return;
  }

  if (action === "remind-10") {
    startUtilityTimer("提醒", 10 * 60 * 1000, "10 分钟到了，别忘了刚才要做的事。");
    return;
  }

  if (action === "test-5") {
    startUtilityTimer("测试", 5 * 1000, "测试提醒到了，功能是通的。");
    return;
  }

  clearUtilityTimer(true);
}

function setMode(mode: PetMode, durationMs: number): void {
  const now = performance.now();
  state.mode = mode;
  state.modeStartedAt = now;
  state.modeUntil = durationMs > 0 ? now + durationMs : 0;
}

function isRestCycleMode(mode: PetMode): boolean {
  return mode === "read" || mode === "readToSleep" || mode === "sleep" || mode === "sleepToRead";
}

function readDurationMs(): number {
  return state.manifest?.actions.readDurationMs ?? DEFAULT_READ_DURATION_MS;
}

function sleepDurationMs(): number {
  return state.manifest?.actions.sleepDurationMs ?? DEFAULT_SLEEP_DURATION_MS;
}

function pageTurnEveryMs(): number {
  return state.manifest?.actions.pageTurnEveryMs ?? DEFAULT_PAGE_TURN_EVERY_MS;
}

function pageTurnFrameMs(): number {
  return state.manifest?.actions.pageTurnFrameMs ?? DEFAULT_PAGE_TURN_FRAME_MS;
}

function transitionFrameMs(): number {
  return state.manifest?.actions.transitionFrameMs ?? DEFAULT_TRANSITION_FRAME_MS;
}

function sequenceDuration(sequence: SpriteImageKey[]): number {
  return transitionFrameMs() * sequence.length;
}

function modeProgress(now: number): number {
  if (state.modeUntil <= state.modeStartedAt) {
    return 0;
  }
  return Math.max(0, Math.min(1, (now - state.modeStartedAt) / (state.modeUntil - state.modeStartedAt)));
}

function getIdleFrame(now: number): IdleFrame {
  const manifest = state.manifest;
  if (!manifest) {
    return {
      bodyOffsetX: 0,
      bodyOffsetY: 0,
      rotationDeg: 0,
      scaleX: 1,
      scaleY: 1,
      blink: 0
    };
  }

  const frameCount = manifest.idle.frames.length;
  const index = Math.floor((now / 1000) * manifest.idle.fps) % frameCount;
  return manifest.idle.frames[index];
}

function getSequenceImageKey(now: number, sequence: SpriteImageKey[], frameMs: number): SpriteImageKey {
  const elapsed = Math.max(0, now - state.modeStartedAt);
  const index = Math.min(sequence.length - 1, Math.floor(elapsed / frameMs));
  return sequence[index];
}

function getReadingImageKey(now: number): SpriteImageKey {
  const elapsed = Math.max(0, now - state.modeStartedAt);
  const turnEvery = Math.max(PAGE_TURN_SEQUENCE.length * pageTurnFrameMs() + 600, pageTurnEveryMs());
  const turnStart = 2400;
  const shifted = elapsed - turnStart;

  if (shifted >= 0) {
    const phase = shifted % turnEvery;
    const turnDuration = PAGE_TURN_SEQUENCE.length * pageTurnFrameMs();
    if (phase < turnDuration) {
      return getSequenceImageKey(state.modeStartedAt + phase, PAGE_TURN_SEQUENCE, pageTurnFrameMs());
    }
  }

  return "reading";
}

function getSpriteImageKey(frame: IdleFrame, now: number): SpriteImageKey {
  if (state.mode === "read") {
    return getReadingImageKey(now);
  }

  if (state.mode === "readToSleep") {
    return getSequenceImageKey(now, READ_TO_SLEEP_SEQUENCE, transitionFrameMs());
  }

  if (state.mode === "sleepToRead") {
    return getSequenceImageKey(now, SLEEP_TO_READ_SEQUENCE, transitionFrameMs());
  }

  if (state.mode === "sleep" || frame.blink >= 0.85) {
    return "closed";
  }

  if (frame.blink > 0) {
    return "half";
  }

  return "open";
}

type ExpressionLayer = {
  key: ExpressionImageKey;
};

type SpriteDrawImages = {
  image: HTMLImageElement;
  alpha: number;
  expressionKey: ExpressionImageKey | null;
};

function getExpressionLayer(now: number): ExpressionLayer | null {
  if (!state.expression.key) {
    return null;
  }

  if (isRestCycleMode(state.mode) || state.expression.until <= now) {
    state.expression.key = null;
    return null;
  }

  return {
    key: state.expression.key
  };
}

function easeInOut(progress: number): number {
  const clampedProgress = Math.max(0, Math.min(1, progress));
  return (
    clampedProgress *
    clampedProgress *
    clampedProgress *
    (clampedProgress * (clampedProgress * 6 - 15) + 10)
  );
}

function getExpressionAlpha(now: number): number {
  const elapsed = Math.max(0, now - state.expression.startedAt);
  const remaining = Math.max(0, state.expression.until - now);
  const fadeInAlpha = easeInOut(elapsed / EXPRESSION_FADE_MS);
  const fadeOutAlpha = easeInOut(remaining / EXPRESSION_FADE_MS);

  return Math.min(fadeInAlpha, fadeOutAlpha);
}

function getSpriteImages(frame: IdleFrame, now: number): SpriteDrawImages | null {
  const images = state.images;
  if (!images) {
    return null;
  }

  const key = getSpriteImageKey(frame, now);
  const baseImage = images[key] ?? images.reading ?? images.open;
  const expressionLayer = getExpressionLayer(now);
  const expressionImage = expressionLayer ? images[expressionLayer.key] : null;
  if (!expressionLayer || !expressionImage) {
    return {
      image: baseImage,
      alpha: 1,
      expressionKey: null
    };
  }

  const elapsed = Math.max(0, now - state.expression.startedAt);
  const remaining = Math.max(0, state.expression.until - now);

  if (elapsed < EXPRESSION_FADE_MS) {
    return {
      image: baseImage,
      alpha: 1 - easeInOut(elapsed / EXPRESSION_FADE_MS),
      expressionKey: expressionLayer.key
    };
  }

  if (elapsed < EXPRESSION_FADE_MS * 2) {
    return {
      image: expressionImage,
      alpha: easeInOut((elapsed - EXPRESSION_FADE_MS) / EXPRESSION_FADE_MS),
      expressionKey: expressionLayer.key
    };
  }

  if (remaining < EXPRESSION_FADE_MS) {
    return {
      image: baseImage,
      alpha: easeInOut(1 - remaining / EXPRESSION_FADE_MS),
      expressionKey: expressionLayer.key
    };
  }

  if (remaining < EXPRESSION_FADE_MS * 2) {
    return {
      image: expressionImage,
      alpha: easeInOut((remaining - EXPRESSION_FADE_MS) / EXPRESSION_FADE_MS),
      expressionKey: expressionLayer.key
    };
  }

  return {
    image: expressionImage,
    alpha: 1,
    expressionKey: expressionLayer.key
  };
}

function hitTest(point: Point): HitArea["id"] | null {
  const manifest = state.manifest;
  if (!manifest) {
    return null;
  }

  for (const area of manifest.hitAreas) {
    if (area.shape === "ellipse") {
      const dx = (point.x - area.x) / area.rx;
      const dy = (point.y - area.y) / area.ry;
      if (dx * dx + dy * dy <= 1) {
        return area.id;
      }
    } else if (
      point.x >= area.x &&
      point.x <= area.x + area.width &&
      point.y >= area.y &&
      point.y <= area.y + area.height
    ) {
      return area.id;
    }
  }

  return null;
}

function triggerExpression(key?: ExpressionImageKey, durationMs = EXPRESSION_DURATION_MS): void {
  const now = performance.now();
  const selectedKey = key ?? randomItem(EXPRESSION_KEYS) ?? "exprHappy";

  if (isRestCycleMode(state.mode)) {
    setMode("idle", 0);
  }

  const currentKey = state.expression.key && state.expression.until > now ? state.expression.key : null;
  const currentAlpha = currentKey ? getExpressionAlpha(now) : 0;
  if (currentKey === selectedKey && currentAlpha >= 0.999) {
    state.expression.until = now + durationMs;
    state.lastInteractionAt = now;
    return;
  }

  state.expression = {
    key: selectedKey,
    startedAt: now,
    until: now + durationMs
  };
  state.lastInteractionAt = now;
}

function triggerHeadReaction(): void {
  setMode("head", 1800);
  triggerExpression(randomItem(HEAD_EXPRESSION_KEYS), 2800);
  say("head");
}

function triggerMagic(): void {
  setMode("magic", 2400);
  triggerExpression(randomItem(STAFF_EXPRESSION_KEYS), 3000);
  say("staff");
  state.waterEffects.push({
    bornAt: performance.now(),
    duration: 1800,
    seed: Math.random() * 1000
  });
}

function continueLongIdle(): void {
  if (state.mode === "read") {
    setMode("readToSleep", sequenceDuration(READ_TO_SLEEP_SEQUENCE));
    return;
  }

  if (state.mode === "readToSleep") {
    setMode("sleep", sleepDurationMs());
    return;
  }

  if (state.mode === "sleep") {
    setMode("sleepToRead", sequenceDuration(SLEEP_TO_READ_SEQUENCE));
    return;
  }

  if (state.mode === "sleepToRead") {
    setMode("read", readDurationMs());
    return;
  }

  setMode("idle", 0);
}

function updatePetMode(now: number): void {
  const manifest = state.manifest;
  if (!manifest) {
    return;
  }

  const expiredMode = state.modeUntil > 0 && state.modeUntil <= now;
  if (expiredMode) {
    continueLongIdle();
  }

  if (!isRestCycleMode(state.mode) && now - state.lastInteractionAt > manifest.actions.sleepAfterMs) {
    setMode("read", readDurationMs());
  }
}

function drawRoundedRect(
  context: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number
): void {
  const r = Math.min(radius, width / 2, height / 2);
  context.beginPath();
  context.moveTo(x + r, y);
  context.lineTo(x + width - r, y);
  context.quadraticCurveTo(x + width, y, x + width, y + r);
  context.lineTo(x + width, y + height - r);
  context.quadraticCurveTo(x + width, y + height, x + width - r, y + height);
  context.lineTo(x + r, y + height);
  context.quadraticCurveTo(x, y + height, x, y + height - r);
  context.lineTo(x, y + r);
  context.quadraticCurveTo(x, y, x + r, y);
  context.closePath();
}

function fitTextToWidth(context: CanvasRenderingContext2D, text: string, maxWidth: number): string {
  if (context.measureText(text).width <= maxWidth) {
    return text;
  }

  const ellipsis = "...";
  const characters = Array.from(text);
  let low = 0;
  let high = characters.length;

  while (low < high) {
    const middle = Math.ceil((low + high) / 2);
    const candidate = `${characters.slice(0, middle).join("")}${ellipsis}`;
    if (context.measureText(candidate).width <= maxWidth) {
      low = middle;
    } else {
      high = middle - 1;
    }
  }

  const fittedText = `${characters.slice(0, low).join("")}${ellipsis}`;
  return context.measureText(fittedText).width <= maxWidth ? fittedText : ellipsis;
}

function drawSpeechBubble(now: number): void {
  if (!state.bubble || state.bubble.until < now) {
    state.bubble = null;
    return;
  }

  const manifest = state.manifest;
  if (!manifest) {
    return;
  }

  const text = state.bubble.text;
  const x = 34;
  const y = 16;
  const maxWidth = manifest.viewport.width - 68;
  const height = 46;

  ctx.save();
  ctx.font = "15px Microsoft YaHei, sans-serif";
  ctx.textBaseline = "middle";
  ctx.lineWidth = 2;
  ctx.shadowColor = "rgba(14, 39, 76, 0.2)";
  ctx.shadowBlur = 8;
  ctx.shadowOffsetY = 3;
  drawRoundedRect(ctx, x, y, maxWidth, height, 10);
  ctx.fillStyle = "rgba(248, 253, 255, 0.93)";
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(90, 174, 216, 0.9)";
  ctx.stroke();

  ctx.beginPath();
  ctx.moveTo(164, y + height - 1);
  ctx.lineTo(184, y + height + 14);
  ctx.lineTo(202, y + height - 1);
  ctx.closePath();
  ctx.fillStyle = "rgba(248, 253, 255, 0.93)";
  ctx.fill();
  ctx.stroke();

  const displayText = fitTextToWidth(ctx, text, maxWidth - 32);

  ctx.fillStyle = "#18324b";
  ctx.fillText(displayText, x + 16, y + height / 2 + 1);
  ctx.restore();
}

function drawUtilityTimer(now: number): void {
  const manifest = state.manifest;
  if (!manifest || !state.utilityTimer) {
    return;
  }

  const remaining = state.utilityTimer.endsAt - now;
  if (remaining <= 0) {
    return;
  }

  const text = `${state.utilityTimer.label} ${formatTimer(remaining)}`;
  const width = 96;
  const height = 28;
  const x = manifest.viewport.width - width - 28;
  const y = state.bubble ? 72 : 24;

  ctx.save();
  ctx.font = "13px Microsoft YaHei, sans-serif";
  ctx.textBaseline = "middle";
  ctx.shadowColor = "rgba(14, 39, 76, 0.18)";
  ctx.shadowBlur = 6;
  ctx.shadowOffsetY = 2;
  drawRoundedRect(ctx, x, y, width, height, 8);
  ctx.fillStyle = "rgba(238, 250, 255, 0.93)";
  ctx.fill();
  ctx.shadowColor = "transparent";
  ctx.strokeStyle = "rgba(80, 172, 215, 0.86)";
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.fillStyle = "#16324c";
  ctx.fillText(text, x + 10, y + height / 2 + 1);
  ctx.restore();
}

function drawWaterEffects(now: number): void {
  const manifest = state.manifest;
  if (!manifest) {
    return;
  }

  state.waterEffects = state.waterEffects.filter((effect) => now - effect.bornAt < effect.duration);

  for (const effect of state.waterEffects) {
    const progress = Math.min(1, (now - effect.bornAt) / effect.duration);
    const radius = 14 + progress * 54;
    const alpha = 1 - progress;
    const centerX = manifest.staffTip.x + Math.sin(effect.seed) * 4;
    const centerY = manifest.staffTip.y + Math.cos(effect.seed) * 4;

    ctx.save();
    ctx.globalAlpha = alpha;
    ctx.strokeStyle = "#6fd8ff";
    ctx.lineWidth = 3 - progress * 1.5;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius, -0.7, Math.PI * 1.35);
    ctx.stroke();

    ctx.strokeStyle = "rgba(255, 255, 255, 0.9)";
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(centerX, centerY, radius * 0.72, 0.8, Math.PI * 1.75);
    ctx.stroke();

    for (let i = 0; i < 5; i += 1) {
      const angle = effect.seed + progress * 5 + i * 1.26;
      const dropX = centerX + Math.cos(angle) * (radius * 0.8 + i * 2);
      const dropY = centerY + Math.sin(angle) * (radius * 0.55 + i * 2);
      ctx.fillStyle = i % 2 === 0 ? "#56cfff" : "#e2f8ff";
      ctx.beginPath();
      ctx.ellipse(dropX, dropY, 3.5, 5.2, angle, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }
}

function drawPet(now: number): void {
  const manifest = state.manifest;
  if (!manifest) {
    return;
  }

  updatePetMode(now);

  const frame = getIdleFrame(now);
  const spriteImages = getSpriteImages(frame, now);
  if (!spriteImages) {
    return;
  }

  resizeCanvas();
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.setTransform(
    canvas.width / manifest.viewport.width,
    0,
    0,
    canvas.height / manifest.viewport.height,
    0,
    0
  );

  const progress = modeProgress(now);
  const sleepDrop =
    state.mode === "sleep"
      ? 8 + Math.sin(now / 800) * 1.8
      : state.mode === "readToSleep"
        ? progress * 8
        : state.mode === "sleepToRead"
          ? (1 - progress) * 8
          : 0;
  const readDrop = state.mode === "read" || state.mode === "readToSleep" || state.mode === "sleepToRead"
    ? Math.sin(now / 900) * 1.2
    : 0;
  const magicLift = state.mode === "magic" ? Math.sin(now / 110) * 1.8 : 0;
  const centerX = manifest.sprite.x + manifest.sprite.width / 2;
  const centerY = manifest.sprite.y + manifest.sprite.height / 2;

  ctx.save();
  ctx.translate(
    centerX + frame.bodyOffsetX,
    centerY + frame.bodyOffsetY + sleepDrop + readDrop - magicLift
  );
  ctx.rotate((frame.rotationDeg * Math.PI) / 180);
  ctx.scale(frame.scaleX, frame.scaleY);
  ctx.globalAlpha = spriteImages.alpha;
  ctx.drawImage(
    spriteImages.image,
    -manifest.sprite.width / 2,
    -manifest.sprite.height / 2,
    manifest.sprite.width,
    manifest.sprite.height
  );
  ctx.globalAlpha = 1;
  ctx.restore();

  drawWaterEffects(now);
  drawSpeechBubble(now);
  drawUtilityTimer(now);
  refreshAchievementPanelIfNeeded(now);

  (window as DebugWindow).__PET_DEBUG__ = {
    loaded: true,
    mode: state.mode,
    idleFrameCount: manifest.idle.frames.length,
    idleFps: manifest.idle.fps,
    imageComplete: Object.values(state.images ?? {}).every((spriteImage) => spriteImage.complete),
    waterEffectCount: state.waterEffects.length,
    expression: spriteImages.expressionKey,
    cultivation: cultivationPanel?.getDebugState()
  };
  canvas.dataset.petLoaded = "true";
  canvas.dataset.petMode = state.mode;
  canvas.dataset.idleFrameCount = String(manifest.idle.frames.length);
  canvas.dataset.idleFps = String(manifest.idle.fps);
  canvas.dataset.imageComplete = String(spriteImages.image.complete);
  canvas.dataset.expression = spriteImages.expressionKey ?? "";
}

function loop(now: number): void {
  drawPet(now);
  requestAnimationFrame(loop);
}

canvas.addEventListener("contextmenu", (event) => {
  event.preventDefault();
  void petAPI.showMenu();
});

petAPI.onUtilityAction(handleUtilityAction);

cultivationPanel = createCultivationPanel({
  speak: showBubble,
  notify: (title, body) => {
    void petAPI.notify({ title, body });
  },
  react: (reaction) => {
    if (reaction === "hit") {
      triggerExpression("exprHit", 1800);
    }
  },
  syncWindowLayout: (expanded) => {
    cultivationPanelVisible = expanded;
    syncWindowLayout();
  }
});

canvas.addEventListener("pointerdown", async (event) => {
  if (event.button !== 0) {
    return;
  }

  markInteraction();
  canvas.setPointerCapture(event.pointerId);
  state.drag.active = true;
  state.drag.moved = false;
  state.drag.pointerId = event.pointerId;
  state.drag.startClientPoint = { x: event.clientX, y: event.clientY };
  state.drag.frameRequested = false;
  state.drag.updateInFlight = false;
  state.drag.pendingWhileBusy = false;
  state.drag.lastScreenPoint = await petAPI.getCursorPoint();
});

function queueDragMove(): void {
  if (!state.drag.active) {
    return;
  }

  if (state.drag.updateInFlight) {
    state.drag.pendingWhileBusy = true;
    return;
  }

  if (state.drag.frameRequested) {
    return;
  }

  state.drag.frameRequested = true;
  requestAnimationFrame(() => {
    state.drag.frameRequested = false;
    void runDragMove();
  });
}

async function runDragMove(): Promise<void> {
  if (!state.drag.active || !state.drag.moved) {
    return;
  }

  state.drag.updateInFlight = true;
  const screenPoint = await petAPI.getCursorPoint();
  if (state.drag.lastScreenPoint && state.drag.active) {
    const dx = screenPoint.x - state.drag.lastScreenPoint.x;
    const dy = screenPoint.y - state.drag.lastScreenPoint.y;
    if (dx !== 0 || dy !== 0) {
      await petAPI.moveWindow(dx, dy);
    }
  }
  state.drag.lastScreenPoint = screenPoint;
  state.drag.updateInFlight = false;

  if (state.drag.pendingWhileBusy) {
    state.drag.pendingWhileBusy = false;
    queueDragMove();
  }
}

canvas.addEventListener("pointermove", (event) => {
  if (!state.drag.active || state.drag.pointerId !== event.pointerId) {
    return;
  }

  const distance = Math.hypot(
    event.clientX - state.drag.startClientPoint.x,
    event.clientY - state.drag.startClientPoint.y
  );
  if (distance > 3 && !state.drag.moved) {
    state.drag.moved = true;
    triggerExpression("exprWorried", 2200);
    say("drag", 1800);
  }

  if (state.drag.moved) {
    queueDragMove();
  }
});

canvas.addEventListener("pointerup", (event) => {
  if (!state.drag.active || state.drag.pointerId !== event.pointerId) {
    return;
  }

  const point = toVirtualPoint(event.clientX, event.clientY);
  const wasClick = !state.drag.moved;

  state.drag.active = false;
  state.drag.pointerId = null;
  state.drag.lastScreenPoint = null;
  state.drag.frameRequested = false;
  state.drag.updateInFlight = false;
  state.drag.pendingWhileBusy = false;
  canvas.releasePointerCapture(event.pointerId);

  if (!wasClick) {
    setMode("idle", 0);
    return;
  }

  const hit = hitTest(point);
  if (hit === "head") {
    triggerHeadReaction();
  } else if (hit === "staff") {
    triggerMagic();
  }
});

canvas.addEventListener("pointercancel", (event) => {
  if (state.drag.pointerId === event.pointerId) {
    state.drag.active = false;
    state.drag.pointerId = null;
    state.drag.lastScreenPoint = null;
    state.drag.frameRequested = false;
    state.drag.updateInFlight = false;
    state.drag.pendingWhileBusy = false;
  }
});

async function loadPet(): Promise<void> {
  const response = await fetch(assetUrl("manifest.json"));
  if (!response.ok) {
    throw new Error(`Unable to load pet manifest: ${response.status}`);
  }

  const manifest = (await response.json()) as PetManifest;
  if (manifest.idle.frames.length !== 120) {
    throw new Error("The idle animation must contain exactly 120 frames.");
  }

  const defaultSpriteFiles: Record<SpriteImageKey, string> = {
    open: manifest.sprite.image,
    half: manifest.sprite.image,
    closed: manifest.sprite.image,
    reading: manifest.sprite.image,
    readingTurn1: manifest.sprite.image,
    readingTurn2: manifest.sprite.image,
    readingTurn3: manifest.sprite.image,
    readingTurn4: manifest.sprite.image,
    readingTurn5: manifest.sprite.image,
    readingDrowsy: manifest.sprite.image,
    readingRest: manifest.sprite.image,
    exprHappy: manifest.sprite.image,
    exprShy: manifest.sprite.image,
    exprSurprised: manifest.sprite.image,
    exprAngry: manifest.sprite.image,
    exprWorried: manifest.sprite.image,
    exprSmug: manifest.sprite.image,
    exprFocused: manifest.sprite.image,
    exprSleepy: manifest.sprite.image,
    exprHurt: manifest.sprite.image,
    exprHit: manifest.sprite.image,
    exprSparkle: manifest.sprite.image
  };
  const spriteFiles: Record<SpriteImageKey, string> = {
    ...defaultSpriteFiles,
    ...manifest.sprite.images
  };
  const imageEntries = await Promise.all(
    (Object.entries(spriteFiles) as Array<[SpriteImageKey, string]>).map(async ([key, fileName]) => {
      const image = new Image();
      image.decoding = "async";
      image.src = assetUrl(fileName);
      await image.decode();
      return [key, image] as const;
    })
  );

  state.manifest = manifest;
  state.images = Object.fromEntries(imageEntries) as Record<SpriteImageKey, HTMLImageElement>;
  resizeCanvas();
  requestAnimationFrame(loop);
}

loadPet().catch((error) => {
  console.error(error);
});
