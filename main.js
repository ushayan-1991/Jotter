const { app, BrowserWindow, shell, Menu } = require('electron');
const path = require('path');

app.setAppUserModelId('com.jotter.app'); // for reminder notifications

function createWindow() {
  Menu.setApplicationMenu(null);
  const win = new BrowserWindow({ width: 1100, height: 750 });
  win.loadFile(path.join(__dirname, 'index.html'));

  // open note links in the normal browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:\/\//i.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
}

app.whenReady().then(createWindow);
app.on('window-all-closed', () => app.quit());
