import { app, BrowserWindow, ipcMain, Menu, Notification, screen } from "electron";
import path from "node:path";

let mainWindow: BrowserWindow | null = null;
let lastMenuShownAt = 0;
const gotSingleInstanceLock = app.requestSingleInstanceLock();
const COMPACT_WINDOW_WIDTH = 380;
const COMPACT_WINDOW_HEIGHT = 360;
const EXPANDED_WINDOW_WIDTH = 760;
const EXPANDED_WINDOW_HEIGHT = 420;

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

type WindowLayout = "compact" | "expanded";
let currentWindowLayout: WindowLayout = "compact";

function clamp(value: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, value));
}

function getWindowSize(layout = currentWindowLayout): [number, number] {
  return layout === "expanded"
    ? [EXPANDED_WINDOW_WIDTH, EXPANDED_WINDOW_HEIGHT]
    : [COMPACT_WINDOW_WIDTH, COMPACT_WINDOW_HEIGHT];
}

function clampWindowPosition(window: BrowserWindow, x: number, y: number, width: number, height: number): [number, number] {
  const display = screen.getDisplayMatching(window.getBounds());
  const workArea = display.workArea;
  return [
    Math.round(clamp(x, workArea.x, workArea.x + workArea.width - width)),
    Math.round(clamp(y, workArea.y, workArea.y + workArea.height - height))
  ];
}

function enforceWindowSize(window: BrowserWindow, layout = currentWindowLayout): void {
  const [width, height] = getWindowSize(layout);
  const [x, y] = clampWindowPosition(window, window.getBounds().x, window.getBounds().y, width, height);
  window.setBounds({
    x,
    y,
    width,
    height
  });
  window.webContents.setZoomFactor(1);
}

function placeNearBottomRight(window: BrowserWindow, layout = currentWindowLayout): void {
  const display = screen.getPrimaryDisplay();
  const { x, y, width, height } = display.workArea;
  const [windowWidth, windowHeight] = getWindowSize(layout);

  window.setBounds({
    x: Math.round(x + width - windowWidth - 32),
    y: Math.round(y + height - windowHeight - 48),
    width: windowWidth,
    height: windowHeight
  });
  window.webContents.setZoomFactor(1);
}

function setWindowLayout(window: BrowserWindow, layout: WindowLayout): void {
  currentWindowLayout = layout;
  const bounds = window.getBounds();
  const [width, height] = getWindowSize(layout);
  const [x, y] = clampWindowPosition(window, bounds.x + bounds.width - width, bounds.y + bounds.height - height, width, height);
  window.setBounds({ x, y, width, height });
  window.webContents.setZoomFactor(1);
}

function sendPetAction(action: PetUtilityAction): void {
  mainWindow?.webContents.send("pet:utility-action", action);
}

function showPetMenu(): void {
  if (!mainWindow) {
    return;
  }

  const now = Date.now();
  if (now - lastMenuShownAt < 250) {
    return;
  }
  lastMenuShownAt = now;

  const menu = Menu.buildFromTemplate([
    {
      label: "打开/关闭养成栏",
      click: () => sendPetAction("toggle-cultivation")
    },
    {
      label: "成就",
      click: () => sendPetAction("toggle-achievements")
    },
    {
      label: "随机表情",
      click: () => sendPetAction("random-expression")
    },
    { type: "separator" },
    {
      label: "显示时间",
      click: () => sendPetAction("show-time")
    },
    {
      label: "专注 25 分钟",
      click: () => sendPetAction("focus-25")
    },
    {
      label: "休息 5 分钟",
      click: () => sendPetAction("break-5")
    },
    {
      label: "10 分钟后提醒",
      click: () => sendPetAction("remind-10")
    },
    {
      label: "5 秒测试提醒",
      click: () => sendPetAction("test-5")
    },
    {
      label: "取消计时/提醒",
      click: () => sendPetAction("cancel-timer")
    },
    { type: "separator" },
    {
      label: "重置位置",
      click: () => {
        if (mainWindow) {
          placeNearBottomRight(mainWindow);
        }
      }
    },
    {
      label: "重置养成",
      click: () => sendPetAction("reset-cultivation")
    },
    { type: "separator" },
    {
      label: "退出",
      click: () => app.quit()
    }
  ]);

  menu.popup({ window: mainWindow });
}

function createWindow(): void {
  const [width, height] = getWindowSize("compact");
  currentWindowLayout = "compact";

  mainWindow = new BrowserWindow({
    width,
    height,
    useContentSize: true,
    show: false,
    frame: false,
    resizable: false,
    transparent: true,
    backgroundColor: "#00000000",
    hasShadow: false,
    alwaysOnTop: true,
    skipTaskbar: false,
    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: false
    }
  });

  mainWindow.setAlwaysOnTop(true, "screen-saver");
  mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
  enforceWindowSize(mainWindow, "compact");
  placeNearBottomRight(mainWindow, "compact");

  mainWindow.once("ready-to-show", () => {
    mainWindow?.show();
  });

  mainWindow.webContents.on("context-menu", () => showPetMenu());

  const devServerUrl = process.env.VITE_DEV_SERVER_URL;
  if (devServerUrl) {
    mainWindow.loadURL(devServerUrl);
  } else {
    mainWindow.loadFile(path.join(__dirname, "../dist/index.html"));
  }

  mainWindow.on("closed", () => {
    mainWindow = null;
  });
}

ipcMain.handle("cursor:get-position", () => screen.getCursorScreenPoint());

ipcMain.handle("window:move-by", (event, dx: number, dy: number) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window || !Number.isFinite(dx) || !Number.isFinite(dy)) {
    return false;
  }

  const bounds = window.getBounds();
  const [width, height] = getWindowSize();
  const [x, y] = clampWindowPosition(window, bounds.x + dx, bounds.y + dy, width, height);
  window.setBounds({ x, y, width, height });
  window.webContents.setZoomFactor(1);
  return true;
});

ipcMain.handle("window:set-layout", (event, layout: unknown) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window || (layout !== "compact" && layout !== "expanded")) {
    return false;
  }

  setWindowLayout(window, layout);
  return true;
});

ipcMain.handle("menu:show-pet", () => {
  showPetMenu();
});

ipcMain.handle("app:notify", (_event, options: { title?: unknown; body?: unknown }) => {
  if (!Notification.isSupported()) {
    return false;
  }

  const title = typeof options?.title === "string" ? options.title.slice(0, 60) : "桌宠提醒";
  const body = typeof options?.body === "string" ? options.body.slice(0, 160) : "";
  new Notification({ title, body }).show();
  return true;
});

ipcMain.handle("app:quit", () => {
  app.quit();
});

if (!gotSingleInstanceLock) {
  app.quit();
} else {
  app.on("second-instance", () => {
    if (!mainWindow) {
      return;
    }
    enforceWindowSize(mainWindow, currentWindowLayout);
    mainWindow.show();
    mainWindow.focus();
  });

  app.whenReady().then(() => {
    app.setAppUserModelId("local.chibi-blue-mage-pet");
    createWindow();

    app.on("activate", () => {
      if (BrowserWindow.getAllWindows().length === 0) {
        createWindow();
      }
    });
  });

  app.on("window-all-closed", () => {
    if (process.platform !== "darwin") {
      app.quit();
    }
  });
}
