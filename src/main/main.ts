import { app, BrowserWindow, ipcMain } from "electron";
import path from "node:path";

const isDev = Boolean(process.env.VITE_DEV_SERVER_URL);

async function loadRenderer(window: BrowserWindow) {
  if (isDev) {
    const devServerUrl = process.env.VITE_DEV_SERVER_URL!;

    for (let attempt = 0; attempt < 5; attempt += 1) {
      try {
        await window.loadURL(devServerUrl);
        window.webContents.openDevTools({ mode: "detach" });
        return;
      } catch (error) {
        if (attempt === 4) {
          throw error;
        }

        await new Promise((resolve) => setTimeout(resolve, 600));
      }
    }

    return;
  }

  await window.loadFile(path.join(app.getAppPath(), "dist-renderer", "index.html"));
}

function createWindow() {
  const window = new BrowserWindow({
    width: 1440,
    height: 960,
    minWidth: 1100,
    minHeight: 760,
    backgroundColor: "#fff9ec",
    title: "Guava",
    frame: false,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(app.getAppPath(), "dist-preload", "preload", "preload.js"),
      contextIsolation: true,
      nodeIntegration: false
    }
  });

  window.webContents.on("did-fail-load", (_event, errorCode, errorDescription, validatedUrl) => {
    console.error("Renderer failed to load", {
      errorCode,
      errorDescription,
      validatedUrl
    });
  });

  const sendWindowState = () => {
    window.webContents.send("window-state", { isMaximized: window.isMaximized() });
  };

  window.on("maximize", sendWindowState);
  window.on("unmaximize", sendWindowState);
  window.on("enter-full-screen", sendWindowState);
  window.on("leave-full-screen", sendWindowState);
  window.webContents.once("did-finish-load", sendWindowState);

  void loadRenderer(window);
}

ipcMain.on("window:minimize", (event) => {
  BrowserWindow.fromWebContents(event.sender)?.minimize();
});

ipcMain.on("window:toggle-maximize", (event) => {
  const window = BrowserWindow.fromWebContents(event.sender);
  if (!window) {
    return;
  }

  if (window.isMaximized()) {
    window.unmaximize();
    return;
  }

  window.maximize();
});

ipcMain.on("window:close", (event) => {
  BrowserWindow.fromWebContents(event.sender)?.close();
});

app.whenReady().then(() => {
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
