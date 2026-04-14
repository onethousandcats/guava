import { app, BrowserWindow } from "electron";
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

  void loadRenderer(window);
}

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
