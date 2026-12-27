"use strict";

/**
 * macOS 适配入口（与 linux-entry.js 同一套路，加载顺序在主进程逻辑之后补差异）
 *
 * 原客户端 main.js 是 Windows 版，直接在 macOS 上跑有三个问题：
 *   1. 数据目录：macOS 上落到 ~/Library/Application Support/jianghu-desktop
 *   2. 菜单：main.js 调用 Menu.setApplicationMenu(null)，macOS 上会导致 ⌘C/⌘V/⌘Q/⌘H 全部失效
 *   3. 关闭窗口：main.js 是「关闭 = 隐藏」（非 win32 无托盘），macOS 上点击 Dock 图标需要能把窗口叫回来
 */

const path = require("node:path");
const { app, BrowserWindow, Menu } = require("electron");

if (!process.env.PORTABLE_EXECUTABLE_DIR) {
  process.env.PORTABLE_EXECUTABLE_DIR = path.join(app.getPath("appData"), "jianghu-desktop");
}

require("./main.js");

function buildMacMenu() {
  Menu.setApplicationMenu(Menu.buildFromTemplate([
    {
      label: app.name,
      submenu: [
        { role: "about", label: "关于 江湖行" },
        { type: "separator" },
        { role: "hide", label: "隐藏 江湖行" },
        { role: "hideOthers", label: "隐藏其他" },
        { role: "unhide", label: "全部显示" },
        { type: "separator" },
        { role: "quit", label: "退出 江湖行" },
      ],
    },
    {
      label: "编辑",
      submenu: [
        { role: "undo", label: "撤销" },
        { role: "redo", label: "重做" },
        { type: "separator" },
        { role: "cut", label: "剪切" },
        { role: "copy", label: "拷贝" },
        { role: "paste", label: "粘贴" },
        { role: "selectAll", label: "全选" },
      ],
    },
    {
      label: "窗口",
      submenu: [
        { role: "minimize", label: "最小化" },
        { role: "zoom", label: "缩放" },
        { type: "separator" },
        { role: "close", label: "关闭窗口" },
      ],
    },
  ]));
}

app.whenReady().then(() => {
  // 必须晚于 main.js 的 whenReady 回调执行（main.js 里会把菜单清空）
  buildMacMenu();

  // 点 Dock 图标时把隐藏/最小化的主窗口找回来
  app.on("activate", () => {
    const win = BrowserWindow.getAllWindows()[0];
    if (win && !win.isDestroyed()) {
      if (win.isMinimized()) win.restore();
      win.show();
      win.focus();
    }
  });
});
