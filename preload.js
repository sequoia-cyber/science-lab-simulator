const { contextBridge } = require('electron');

// 暴露给渲染进程的极小 API（当前沙盒模拟器纯本地，无需系统能力，预留）
contextBridge.exposeInMainWorld('desktopAPI', {
  platform: process.platform,
  versions: {
    electron: process.versions.electron,
    chrome: process.versions.chrome,
    node: process.versions.node
  }
});
