const {app, BrowserWindow} = require('electron');

function createWindow(){
    const win = new BrowserWindow({
        width: 320,
        height: 220,
    });

    win.loadURL('data:text/html;charset=utf-8,<h2>Electron is alive</h2>');
}

app.whenReady().then(() => {
    createWindow();
})