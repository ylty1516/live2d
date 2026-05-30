import { contextBridge, ipcRenderer } from "electron";

type CursorPoint = {
  x: number;
  y: number;
};

type PetUtilityAction =
  | "toggle-cultivation"
  | "toggle-achievements"
  | "random-expression"
  | "reset-cultivation"
  | "open-gm"
  | "open-story";

type NotifyOptions = {
  title: string;
  body: string;
};

type WindowLayout = "compact" | "expanded";

const api = {
  getCursorPoint: () => ipcRenderer.invoke("cursor:get-position") as Promise<CursorPoint>,
  moveWindow: (dx: number, dy: number) =>
    ipcRenderer.invoke("window:move-by", dx, dy) as Promise<boolean>,
  setWindowLayout: (layout: WindowLayout) =>
    ipcRenderer.invoke("window:set-layout", layout) as Promise<boolean>,
  showMenu: () => ipcRenderer.invoke("menu:show-pet") as Promise<void>,
  notify: (options: NotifyOptions) => ipcRenderer.invoke("app:notify", options) as Promise<boolean>,
  onUtilityAction: (listener: (action: PetUtilityAction) => void) => {
    const handler = (_event: Electron.IpcRendererEvent, action: PetUtilityAction) => listener(action);
    ipcRenderer.on("pet:utility-action", handler);
    return () => ipcRenderer.off("pet:utility-action", handler);
  },
  quit: () => ipcRenderer.invoke("app:quit") as Promise<void>
};

contextBridge.exposeInMainWorld("petAPI", api);

if (process.env.PET_E2E === "1") {
  contextBridge.exposeInMainWorld("petTestAPI", {
    sendUtilityAction: (action: PetUtilityAction) => ipcRenderer.invoke("pet:e2e-action", action) as Promise<boolean>
  });
}
