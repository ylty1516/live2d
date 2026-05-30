const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");
const read = (...parts) => fs.readFileSync(path.join(root, ...parts), "utf8");
const failures = [];

function expect(condition, message) {
  if (!condition) {
    failures.push(message);
  }
}

const mainProcess = read("src", "electron", "main.ts");
const cultivation = read("src", "renderer", "cultivation.ts");
const rendererMain = read("src", "renderer", "main.ts");
const rendererStyle = read("src", "renderer", "style.css");
const preload = read("src", "electron", "preload.ts");
const petApi = read("src", "types", "pet-api.d.ts");
const startPet = read("start-pet.bat");
const launcher = read("启动桌宠.bat");

expect(mainProcess.includes('const EXPANDED_WINDOW_WIDTH = 1020;'), "Electron expanded window width must stay aligned with cultivation surface.");
expect(mainProcess.includes('const EXPANDED_WINDOW_HEIGHT = 492;'), "Electron expanded window height must stay aligned with cultivation surface.");
expect(cultivation.includes('const EXPANDED_SURFACE_WIDTH = 1020;'), "Cultivation expanded surface width must be 1020.");
expect(cultivation.includes('const EXPANDED_SURFACE_HEIGHT = 492;'), "Cultivation expanded surface height must be 492.");
expect(cultivation.includes('const PANEL_HEIGHT = 468;'), "Cultivation panel height must stay in sync with current CSS layout.");

expect(mainProcess.includes("function clampWindowPosition"), "Window movement must keep the pet inside the screen work area.");
expect(mainProcess.includes("function clampWindowDragPosition"), "Dragging must be clamped by the visible pet body, not the expanded transparent panel.");
expect(mainProcess.includes("currentWindowLayout === \"expanded\" ? COMPACT_WINDOW_WIDTH : width"), "Expanded drag width must use compact pet bounds.");
expect(mainProcess.includes("const DRAG_VISIBLE_MARGIN = 48;"), "Dragging should allow full-screen movement while keeping a small recoverable grab area.");
expect(mainProcess.includes("const bounds = display.bounds;"), "Drag bounds must use the full display, not the taskbar-limited work area.");
expect(mainProcess.includes("clampWindowDragPosition(window, bounds.x + dx, bounds.y + dy, width, height)"), "Drag movement must use the drag-specific clamp.");
expect(mainProcess.includes('label: "GM通道"'), "GM menu label must be readable Chinese text.");
expect(mainProcess.includes('click: () => sendPetAction("open-gm")'), "GM menu item must dispatch open-gm.");

for (const [file, content] of [
  ["src/electron/main.ts", mainProcess],
  ["src/electron/preload.ts", preload],
  ["src/renderer/main.ts", rendererMain],
  ["src/types/pet-api.d.ts", petApi]
]) {
  expect(content.includes('"open-gm"'), `${file} must include open-gm in the utility action contract.`);
}

for (const removedAction of ["show-time", "focus-25", "break-5", "remind-10", "test-5", "cancel-timer"]) {
  for (const [file, content] of [
    ["src/electron/main.ts", mainProcess],
    ["src/electron/preload.ts", preload],
    ["src/renderer/main.ts", rendererMain],
    ["src/types/pet-api.d.ts", petApi]
  ]) {
    expect(!content.includes(removedAction), `${file} must not keep removed timer action ${removedAction}.`);
  }
}
expect(!rendererMain.includes("UtilityTimer"), "Renderer must not keep removed timer state.");
expect(!rendererMain.includes("startUtilityTimer"), "Renderer must not keep removed timer helpers.");

expect(!mainProcess.includes("win-unpacked"), "Main process should not reference old packaged win-unpacked output.");
expect(startPet.includes("call npm.cmd run build"), "start-pet.bat must build current source before launching.");
expect(startPet.includes("node_modules\\electron\\dist\\electron.exe"), "start-pet.bat must launch local Electron, not stale release output.");
expect(launcher.includes("start-pet.bat"), "启动桌宠.bat must delegate to start-pet.bat.");

for (const [file, content] of [
  ["src/renderer/cultivation.ts", cultivation],
  ["src/renderer/main.ts", rendererMain]
]) {
  expect(!content.includes("innerHTML"), `${file} should avoid innerHTML for dynamic UI rendering.`);
}

expect(cultivation.includes("const EQUIPMENT_BAG_LIMIT = 420;"), "Equipment bag must have a performance guard limit.");
expect(cultivation.includes("function trimEquipmentBag"), "Equipment bag trimming must be present.");
expect(cultivation.includes("const EQUIPMENT_DROP_ORDER"), "Equipment drops must use explicit quality order.");
expect(cultivation.includes("const EQUIPMENT_POOL_BY_QUALITY_CACHE"), "Equipment drops must use quality cache after pool expansion.");
expect(cultivation.includes("const EQUIPMENT_SELL_VALUE_MULTIPLIER = 0.32;"), "Equipment sell value must stay heavily discounted after drop-rate expansion.");
expect(cultivation.includes("function reduceEquipmentStatValue"), "Equipment stats must pass through a dedicated reduction function.");
expect(rendererMain.includes("const MIN_ACHIEVEMENT_COUNT = 100;"), "Achievement catalog must guard the 100+ achievement requirement.");
expect(rendererMain.includes("const STAGE_ACHIEVEMENTS"), "Achievement catalog must include generated staged achievements.");
expect(rendererMain.includes('type AchievementFilter = "claimable" | "active" | "claimed" | "all";'), "Achievement panel must keep 100+ achievements readable with filters.");
expect(cultivation.includes("achievementRewardsClaimed"), "Achievement rewards must persist claimed state.");
expect(cultivation.includes("claimAchievementReward"), "Achievement rewards must be claimable from the achievement panel.");
expect(mainProcess.includes('label: "剧情回顾"'), "Desktop menu must expose story review.");
expect(mainProcess.includes('"open-story"'), "Main process must dispatch story review action.");
expect(rendererMain.includes('"open-story"'), "Renderer must handle story review action.");
expect(cultivation.includes("storyEntries"), "Cultivation save must persist unlocked story entries.");
expect(cultivation.includes("function createLayerStory"), "Layer completion must generate isekai story text.");
expect(cultivation.includes("unlockLayerStory(area, caveLayer, totalLayers, event)"), "Every cleared dungeon layer must unlock story review content.");
expect(cultivation.includes("function renderStoryPanel"), "Story review dialog must render unlocked story content.");
expect(cultivation.includes('const CURRENT_STORY_ID_PREFIX = "story-v2";'), "Story review must version new story canon and hide stale prose.");
expect(cultivation.includes("const GROUNDED_STORY_ARCS"), "Isekai story must use grounded original civic settings.");
expect(cultivation.includes("function createChapterOneStory"), "Isekai story must include a hand-written chapter one opening.");
expect(cultivation.includes("const CHAPTER_TWO_STORIES"), "Isekai story must include hand-written chapter two entries.");
expect(cultivation.includes("function createChapterTwoStory"), "Lv.10 story must use hand-written chapter two prose.");
expect(cultivation.includes("if (area.level === 10)"), "Lv.10 must route to the chapter two story instead of the generic template.");
expect(cultivation.includes("盐风旧驿"), "Chapter two must cover the salt-wind post station arc.");
expect(cultivation.includes("旧驿终于把明天寄出去"), "Chapter two must include its closing chapter.");
expect(cultivation.includes("const CHAPTER_THREE_STORIES"), "Isekai story must include hand-written chapter three entries.");
expect(cultivation.includes("function createChapterThreeStory"), "Lv.20 story must use hand-written chapter three prose.");
expect(cultivation.includes("if (area.level === 20)"), "Lv.20 must route to the chapter three story instead of the generic template.");
expect(cultivation.includes("月眠菜市场"), "Chapter three must cover the night market arc.");
expect(cultivation.includes("月眠菜市场收摊"), "Chapter three must include its closing chapter.");
expect(cultivation.includes("const CHAPTER_FOUR_STORIES"), "Isekai story must include hand-written chapter four entries.");
expect(cultivation.includes("function createChapterFourStory"), "Lv.30 story must use hand-written chapter four prose.");
expect(cultivation.includes("if (area.level === 30)"), "Lv.30 must route to the chapter four story instead of the generic template.");
expect(cultivation.includes("灰塔补习班"), "Chapter four must cover the gray tower school arc.");
expect(cultivation.includes("她从灰塔毕业了吗"), "Chapter four must include its closing chapter.");
expect(cultivation.includes("const SERIAL_CHAPTER_ARCS"), "Isekai story must include serial chapter arcs for later long chapters.");
expect(cultivation.includes("function createChapterFiveStory"), "Lv.40 story must use a dedicated chapter five prose engine.");
expect(cultivation.includes("if (area.level === 40)"), "Lv.40 must route to chapter five instead of the generic template.");
expect(cultivation.includes("镜海合租屋"), "Chapter five must cover the mirror-sea shared apartment arc.");
expect(cultivation.includes("镜子归还房间"), "Chapter five must include its closing chapter.");
expect(cultivation.includes("function createChapterSixStory"), "Lv.50 story must use a dedicated chapter six prose engine.");
expect(cultivation.includes("if (area.level === 50)"), "Lv.50 must route to chapter six instead of the generic template.");
expect(cultivation.includes("龙眠供暖局"), "Chapter six must cover the sleeping dragon heating bureau arc.");
expect(cultivation.includes("龙终于翻身"), "Chapter six must include its closing chapter.");
expect(cultivation.includes("function createChapterSevenStory"), "Lv.60 story must use a dedicated chapter seven prose engine.");
expect(cultivation.includes("if (area.level === 60)"), "Lv.60 must route to chapter seven instead of the generic template.");
expect(cultivation.includes("星坠失物处"), "Chapter seven must cover the starfall lost-and-found arc.");
expect(cultivation.includes("失物处归还名字"), "Chapter seven must include its closing chapter.");
expect(cultivation.includes("function createChapterEightStory"), "Lv.70 story must use a dedicated chapter eight prose engine.");
expect(cultivation.includes("if (area.level === 70)"), "Lv.70 must route to chapter eight instead of the generic template.");
expect(cultivation.includes("空鲸慢车"), "Chapter eight must cover the sky whale slow train arc.");
expect(cultivation.includes("慢车不宣布终点"), "Chapter eight must include its closing chapter.");
expect(cultivation.includes("function createChapterNineStory"), "Lv.80 story must use a dedicated chapter nine prose engine.");
expect(cultivation.includes("if (area.level === 80)"), "Lv.80 must route to chapter nine instead of the generic template.");
expect(cultivation.includes("黑曜自治会"), "Chapter nine must cover the obsidian council arc.");
expect(cultivation.includes("自治会没有通过她"), "Chapter nine must include its closing chapter.");
expect(cultivation.includes("function createChapterTenStory"), "Lv.90 story must use a dedicated chapter ten prose engine.");
expect(cultivation.includes("if (area.level === 90)"), "Lv.90 must route to chapter ten instead of the generic template.");
expect(cultivation.includes("极光候车室"), "Chapter ten must cover the aurora waiting room arc.");
expect(cultivation.includes("稍后再来"), "Chapter ten must include its closing chapter.");
expect(cultivation.includes("function createChapterElevenStory"), "Lv.100 story must use a dedicated chapter eleven prose engine.");
expect(cultivation.includes("if (area.level === 100)"), "Lv.100 must route to chapter eleven instead of the generic template.");
expect(cultivation.includes("终焉王座物业部"), "Chapter eleven must cover the final throne property office arc.");
expect(cultivation.includes("终焉王座物业部结案"), "Chapter eleven must include its closing chapter.");
expect(cultivation.includes("她从窗口边缘掉下去"), "Chapter one must start from the desktop-pet premise.");
expect(cultivation.includes("金币图标"), "Chapter one must start from a desktop-native accident.");
expect(cultivation.includes("未申报建筑物"), "Chapter one must ground conflict in the new civic-fantasy premise.");
expect(!cultivation.includes("第一只史莱姆没有想象中可爱"), "Story canon must not keep generic slime chapter text.");
expect(!cultivation.includes("被召唤者啊，请踏上拯救世界的旅途"), "Story canon must avoid generic chosen-hero prophecy text.");
expect(cultivation.includes('].join("\\n\\n")'), "Isekai story chapters must render as multi-paragraph prose.");
expect(cultivation.includes('let storyAreaFilter: number | "all" = "all";'), "Story review must support area filtering.");
expect(cultivation.includes("cult-story-filters"), "Story review must render area filter controls.");
expect(rendererStyle.includes(".cult-story-group"), "Story review must visually group chapters by area.");

if (failures.length > 0) {
  console.error(failures.join("\n"));
  process.exit(1);
}

console.log("Project verification passed: window, launcher, GM, rendering safety, and equipment guards are aligned.");
