const path = require('node:path');
const fs = require('node:fs/promises');
const {app, BrowserWindow, globalShortcut, ipcMain, dialog} = require('electron');

let win;

function createWindow(){
    win = new BrowserWindow({
        width: 420,
        height: 220,
        webPreferences: {
            preload: path.join(__dirname, 'preload.js'),
            contextIsolation: true,
            nodeIntegration: false,
        }
    });

    win.loadFile('index.html');
}

function registerIpcHandlers() {
    ipcMain.handle('dialog:pick-folder', async () => {
        if(!win || win.isDestroyed()) return null;

        const result = await dialog.showOpenDialog(win, {
            properties: ["openDirectory"]
        });

        if(result.canceled || result.filePaths.length === 0){
            return null;
        }

        return result.filePaths[0];
    })
}

function registerShortcuts() {
    globalShortcut.register('Alt+Shift+A', () => {
        if(!win || win.isDestroyed()) return;

        if(win.isVisible()){
            win.hide();
        }else{
            win.show();
            win.focus();
        }
    });

    globalShortcut.register('Alt+Shift+Q', () => {
        app.quit();
    });
}

app.whenReady().then(() => {
    registerIpcHandlers();
    createWindow()
    registerShortcuts()
})

app.on('will-quit', () => {
    globalShortcut.unregisterAll()
})