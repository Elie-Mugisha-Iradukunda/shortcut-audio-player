const {contextBridge, ipcRenderer} = require('electron');

contextBridge.exposeInMainWorld('playerApi', {
    pickFolder: () => ipcRenderer.invoke('dialog:pick-folder'),
});