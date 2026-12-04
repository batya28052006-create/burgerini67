const { app, BrowserWindow, Menu, shell } = require("electron");
const path = require("path");

// Только один экземпляр игры (иначе два окна перезаписывают сохранение друг друга)
if (!app.requestSingleInstanceLock()) {
  app.quit();
}

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 720,
    minWidth: 900,
    minHeight: 560,
    title: "Burgerini 67",
    icon: path.join(__dirname, "build", "icon.ico"),
    backgroundColor: "#1a0f2e",
    autoHideMenuBar: true,
    show: false,
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      backgroundThrottling: false   // доход/таймеры идут и в свёрнутом окне
    }
  });

  Menu.setApplicationMenu(null);
  win.loadFile(path.join(__dirname, "app", "menu", "index.html"));
  win.once("ready-to-show", () => win.show());

  // Внешние ссылки — в браузере, а не в окне игры
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/i.test(url)) shell.openExternal(url);
    return { action: "deny" };
  });

  // F11 — полный экран, Esc — выйти из полного экрана
  win.webContents.on("before-input-event", (event, input) => {
    if (input.type !== "keyDown") return;
    if (input.key === "F11") {
      win.setFullScreen(!win.isFullScreen());
      event.preventDefault();
    } else if (input.key === "Escape" && win.isFullScreen()) {
      win.setFullScreen(false);
    }
  });

  win.on("closed", () => { win = null; });
}

app.on("second-instance", () => {
  if (win) { if (win.isMinimized()) win.restore(); win.focus(); }
});

app.whenReady().then(createWindow);
app.on("window-all-closed", () => app.quit());
