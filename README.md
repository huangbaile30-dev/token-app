# Token 实时查看 App

桌面悬浮窗，实时查看 DeepSeek API Token 余额，追踪 CC / TT 各自消耗。

## 截图

启动后桌面出现一个小巧的悬浮窗，显示余额、已用量和进度条。

## 功能

- 实时查询 DeepSeek API 余额和已用 Token
- 分别追踪 CC（Claude Code）和 TT（HermesPet）的会话消耗
- 首次引导输入 Key，数据只存本地
- 关闭窗口隐藏到系统托盘，Ctrl+Shift+T 唤起
- Windows / macOS 双平台支持

## 快速开始

```bash
# 安装依赖
npm install

# 启动应用
npm start
```

## 项目结构

```
index.html    - 前端界面（引导页 + 仪表盘 + 设置）
main.js       - Electron 主进程（窗口、托盘、快捷键）
preload.js    - 安全桥接层
package.json  - 项目配置
```

## 构建安装包

```bash
npm run build:mac   # macOS → dist/Token-xxx.dmg
npm run build:win   # Windows → dist/Token Setup xxx.exe
```

## 隐私

API Key 仅存储在本地，网络请求直连 DeepSeek 官方接口，不上传任何服务器。
