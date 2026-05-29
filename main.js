"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const electron_1 = require("electron");
const node_path_1 = __importDefault(require("node:path"));
const BASE_WINDOW_WIDTH = 760;
const BASE_WINDOW_HEIGHT = 420;
let mainWindow = null;
let lastMenuShownAt = 0;
const gotSingleInstanceLock = electron_1.app.requestSingleInstanceLock();
function getWindowSize() {
    return [BASE_WINDOW_WIDTH, BASE_WINDOW_HEIGHT];
}
function enforceWindowSize(window) {
    const [width, height] = getWindowSize();
    const [currentWidth, currentHeight] = window.getSize();
    if (currentWidth !== width || currentHeight !== height) {
        window.setSize(width, height, false);
    }
    window.webContents.setZoomFactor(1);
}
function placeNearBottomRight(window) {
    const display = electron_1.screen.getPrimaryDisplay();
    const { x, y, width, height } = display.workArea;
    const [windowWidth, windowHeight] = getWindowSize();
    window.setBounds({
        x: Math.round(x + width - windowWidth - 32),
        y: Math.round(y + height - windowHeight - 48),
        width: windowWidth,
        height: windowHeight
    });
}
function sendPetAction(action) {
    mainWindow?.webContents.send("pet:utility-action", action);
}
function showPetMenu() {
    if (!mainWindow) {
        return;
    }
    const now = Date.now();
    if (now - lastMenuShownAt < 250) {
        return;
    }
    lastMenuShownAt = now;
    const menu = electron_1.Menu.buildFromTemplate([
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
        { type: "separator" },
        {
            label: "退出",
            click: () => electron_1.app.quit()
        }
    ]);
    menu.popup({ window: mainWindow });
}
function createWindow() {
    const [width, height] = getWindowSize();
    mainWindow = new electron_1.BrowserWindow({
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
            preload: node_path_1.default.join(__dirname, "preload.js"),
            contextIsolation: true,
            nodeIntegration: false,
            sandbox: false
        }
    });
    mainWindow.setAlwaysOnTop(true, "screen-saver");
    mainWindow.setVisibleOnAllWorkspaces(true, { visibleOnFullScreen: true });
    enforceWindowSize(mainWindow);
    placeNearBottomRight(mainWindow);
    mainWindow.once("ready-to-show", () => {
        mainWindow?.show();
    });
    mainWindow.webContents.on("context-menu", () => showPetMenu());
    const devServerUrl = process.env.VITE_DEV_SERVER_URL;
    if (devServerUrl) {
        mainWindow.loadURL(devServerUrl);
    }
    else {
        mainWindow.loadFile(node_path_1.default.join(__dirname, "../dist/index.html"));
    }
    mainWindow.on("closed", () => {
        mainWindow = null;
    });
}
electron_1.ipcMain.handle("cursor:get-position", () => electron_1.screen.getCursorScreenPoint());
electron_1.ipcMain.handle("window:move-by", (event, dx, dy) => {
    const window = electron_1.BrowserWindow.fromWebContents(event.sender);
    if (!window || !Number.isFinite(dx) || !Number.isFinite(dy)) {
        return false;
    }
    const [x, y] = window.getPosition();
    const [width, height] = getWindowSize();
    window.setBounds({
        x: Math.round(x + dx),
        y: Math.round(y + dy),
        width,
        height
    });
    window.webContents.setZoomFactor(1);
    return true;
});
electron_1.ipcMain.handle("menu:show-pet", () => {
    showPetMenu();
});
electron_1.ipcMain.handle("app:notify", (_event, options) => {
    if (!electron_1.Notification.isSupported()) {
        return false;
    }
    const title = typeof options?.title === "string" ? options.title.slice(0, 60) : "桌宠提醒";
    const body = typeof options?.body === "string" ? options.body.slice(0, 160) : "";
    new electron_1.Notification({ title, body }).show();
    return true;
});
electron_1.ipcMain.handle("app:quit", () => {
    electron_1.app.quit();
});
if (!gotSingleInstanceLock) {
    electron_1.app.quit();
}
else {
    electron_1.app.on("second-instance", () => {
        if (!mainWindow) {
            return;
        }
        enforceWindowSize(mainWindow);
        mainWindow.show();
        mainWindow.focus();
    });
    electron_1.app.whenReady().then(() => {
        electron_1.app.setAppUserModelId("local.chibi-blue-mage-pet");
        createWindow();
        electron_1.app.on("activate", () => {
            if (electron_1.BrowserWindow.getAllWindows().length === 0) {
                createWindow();
            }
        });
    });
    electron_1.app.on("window-all-closed", () => {
        if (process.platform !== "darwin") {
            electron_1.app.quit();
        }
    });
}
