import { contextBridge, ipcRenderer } from "electron";

type CursorPoint = {
  x: number;
  y: number;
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
  | "cancel-timer";

type NotifyOptions = {
  title: string;
  body: string;
};

const api = {
  getCursorPoint: () => ipcRenderer.invoke("cursor:get-position") as Promise<CursorPoint>,
  moveWindow: (dx: number, dy: number) =>
    ipcRenderer.invoke("window:move-by", dx, dy) as Promise<boolean>,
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
