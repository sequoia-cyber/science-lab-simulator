// 启动器：清除干扰环境变量后启动 Electron，并立即退出（不阻塞）
const { spawn } = require('child_process');
const path = require('path');

// 复制环境变量，移除会干扰 Electron 的变量
const env = { ...process.env };
delete env.ELECTRON_RUN_AS_NODE;
delete env.ELECTRON_NO_ATTACH_CONSOLE;

const electronBin = require('electron'); // 返回 electron.exe 路径

// 分离启动：不继承 stdio，node 启动后立即退出，避免残留命令行窗口
const child = spawn(electronBin, ['.'], {
  cwd: __dirname,
  env,
  stdio: 'ignore',
  detached: true,
  windowsHide: true
});

child.on('error', (err) => {
  console.error('启动失败:', err);
  process.exit(1);
});

// 不等待子进程，立即退出
child.unref();
