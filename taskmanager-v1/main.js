

const { app, BrowserWindow, Menu, ipcMain } = require('electron');
const path = require('path');

const fs = require("fs");
const dataPath = path.join(app.getPath("userData"), "tasks.json");

let win;

const gotTheLock = app.requestSingleInstanceLock();

if (!gotTheLock) {
    app.quit();
}


function createWindow() {

    win = new BrowserWindow({
    width: 450,
    height: 750,
    frame: false,
    resizable: false,
    fullscreenable: false,
    maximizable: false,
    icon: path.join(__dirname, 'favicon.ico'),
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false
    }
  });

  // removing the unnecessary navigation bar
  Menu.setApplicationMenu(null);
  win.loadFile('index.html');

}

app.whenReady().then(createWindow);

ipcMain.on("minimize", () => win.minimize());
ipcMain.on("maximize", () => {
  // if (win.isMaximized()) {
  //   win.unmaximize();
  // } else {
  //   win.maximize();
  // }
});

ipcMain.on("close", () => win.close());

ipcMain.on("save-data", (event, data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
});

ipcMain.handle("load-data", () => {
    if (fs.existsSync(dataPath)) {
        const data = fs.readFileSync(dataPath);
        return JSON.parse(data);
    }
    return { taskGroups: [] };
});