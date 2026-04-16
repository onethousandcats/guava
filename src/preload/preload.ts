import { contextBridge, ipcRenderer } from "electron";
import { createHash } from "node:crypto";

contextBridge.exposeInMainWorld("guava", {
  md5: (value: string) => createHash("md5").update(value).digest("hex"),
  windowControls: {
    minimize: () => ipcRenderer.send("window:minimize"),
    toggleMaximize: () => ipcRenderer.send("window:toggle-maximize"),
    close: () => ipcRenderer.send("window:close"),
    onStateChange: (listener: (state: { isMaximized: boolean }) => void) => {
      const wrapped = (_event: unknown, state: { isMaximized: boolean }) => listener(state);
      ipcRenderer.on("window-state", wrapped);
      return () => ipcRenderer.removeListener("window-state", wrapped);
    }
  },
  platform: process.platform,
  versions: {
    chrome: process.versions.chrome,
    electron: process.versions.electron,
    node: process.versions.node
  }
});
