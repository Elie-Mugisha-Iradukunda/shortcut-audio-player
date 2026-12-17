const {app, BrowserWindow, globalShortcut} = require('electron');

let win;

function createWindow(){
    win = new BrowserWindow({
        width: 420,
        height: 220,
    });

    win.loadURL(
        'data:text/html;charset=utf-8,' +
        encodeURIComponent(
            '<h2>Electron is alive</h2><p>Toggle: Alt+Shift+A | Quit: Alt+Shift+Q</p>'
        )
    );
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
    createWindow()
    registerShortcuts()
})

app.on('will-quit', () => {
    globalShortcut.unregisterAll()
})