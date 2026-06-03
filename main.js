const { app, BrowserWindow, Tray, Menu, nativeImage, ipcMain, globalShortcut } = require('electron');
const path = require('path');
const fs = require('fs');

const configPath = path.join(app.getPath('userData'), 'token-widget.json');
function loadConfig() { try { return JSON.parse(fs.readFileSync(configPath,'utf8')); } catch(e) { return { dsKey: '', interval: 60 }; } }
function saveConfig(data) { fs.writeFileSync(configPath, JSON.stringify(data)); }

let mainWindow, tray;
const iconPath = path.join(__dirname, 'tray-icon.png');

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 320, height: 520, resizable: true, frame: false,
    transparent: true, alwaysOnTop: true, hasShadow: true,
    webPreferences: { nodeIntegration: false, contextIsolation: true, preload: path.join(__dirname, 'preload.js') }
  });
  mainWindow.loadFile('index.html');

  mainWindow.on('close', (e) => {
    if (!app.isQuitting) { e.preventDefault(); mainWindow.hide(); }
  });
}

function createTray() {
  const icon = nativeImage.createFromPath(iconPath);
  tray = new Tray(icon.resize({ width: 16, height: 16 }));
  tray.setToolTip('Token');

  const updateMenu = () => {
    const visible = mainWindow && mainWindow.isVisible();
    const menu = Menu.buildFromTemplate([
      { label: visible ? '隐藏 Token 面板' : '显示 Token 面板', click: toggleWindow },
      { type: 'separator' },
      { label: '退出', click: () => { app.isQuitting = true; app.quit(); } }
    ]);
    tray.setContextMenu(menu);
  };

  tray.on('right-click', updateMenu);
  tray.on('click', toggleWindow);
}

function toggleWindow() {
  if (!mainWindow) return;
  if (mainWindow.isVisible()) { mainWindow.hide(); } else { mainWindow.show(); mainWindow.focus(); }
}

app.whenReady().then(() => {
  createWindow();
  createTray();
  globalShortcut.register('CommandOrControl+Shift+T', toggleWindow);
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });

app.on('before-quit', () => {
  app.isQuitting = true;
  globalShortcut.unregisterAll();
});

ipcMain.handle('store:get', (_e, key) => loadConfig()[key]);
ipcMain.handle('store:set', (_e, key, value) => { const d = loadConfig(); d[key] = value; saveConfig(d); return true; });
ipcMain.handle('window:minimize', () => mainWindow.minimize());
ipcMain.handle('window:close', () => { mainWindow.hide(); });
ipcMain.handle('window:quit', () => { app.isQuitting = true; app.quit(); });
