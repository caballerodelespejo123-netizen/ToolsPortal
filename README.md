# ToolsPortal — 独立桌面与跨端软件交互展台

个人自研工具合集前端展示站（已从 `DeskTranslate` 仓库彻底解耦，纯静态零构建依赖，可直接托管于 GitHub Pages）。

## 特性亮点

- **双渲染引擎 3D 交互粒子背景**：
  - **3DGS WebGL 高斯泼溅引擎**（`app.js` + `splat_scenes.js`）：32,400 粒子实时形变、黑洞引力透镜交互、左键长按慢动作，涵盖实景 3DGS 与 10+ 套原创程序化粒子艺术。
  - **Classic 清晰粒子引擎**（`classic_particles.js`）：Canvas 2D 彩虹光标交互与 20+ 套经典粒子形态。
  - **智能节能调度**：切出标签页、滚出首屏或打开详情弹窗时自动暂停渲染（零后台占用）；移动端与低配设备自动降采样粒子密度并限制 DPR。
- **自适应 3D 浮雕 Bento 展台**：
  - 收录全部 7 款自研开源软件（`Vellan`、`Paper Translation`、`KnowledgeBase`、`ProjectManagement / 序库 Folio`、`TryDress`、`DeskTranslate`、`CopyRemember`），支持 1–7 款应用齐边矩阵排版、4 层鼠标/陀螺仪 3D 浮雕视差封面、双栏详情抽屉、多平台发行包直链、深/浅色主题与中/英双语即时切换。
- **零构建配置驱动**：
  - 编辑根目录 `tools.json` 即可新增或更新任意工具的简介、特性、安装步骤与发行包直链。

## 本地运行

```bash
python3 -m http.server 8787 --bind 127.0.0.1
```

随后浏览器访问 `http://127.0.0.1:8787/`。

## GitHub Pages 一键发布

在仓库 **Settings → Pages** 中将 Source 设为 **Deploy from a branch** → `main` → `/ (root)`，保存后约 1 分钟即可在线访问。

## 后续优化规划

详见 [OPTIMIZATION_ROADMAP.md](./OPTIMIZATION_ROADMAP.md)。
