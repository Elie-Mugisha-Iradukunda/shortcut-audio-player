const {contextBridge, ipcRenderer} = require('electron');

contextBridge.exposeInMainWorld('playerApi', {
    pickFolder: () => ipcRenderer.invoke('dialog:pick-folder'),
    scanFolder: (folderPath) => ipcRenderer.invoke('media:scan-folder', folderPath)
});