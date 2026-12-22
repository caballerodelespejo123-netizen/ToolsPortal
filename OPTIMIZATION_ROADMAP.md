# 前端展台（ToolsPortal）优化路线图

> 记录自研工具展台后续可推进的 12 项优化方向，按优先级分层。已完成项会同步勾出并注明实现位置。

---

## 一、内容与链接完善（高优先级）

- [x] **1. 补齐仓库与 Release 下载直链（已完成）**
  - 已为全部 7 款应用（`Vellan`、`PaperTranslation`、`KnowledgeBase`、`ProjectManagement`、`TryDress`、`DeskTranslate`、`CopyRemember`）建立独立公开 GitHub 仓库并推送当前版本纯净源码（统一作者身份）。
  - 全部 7 款应用均已发布 GitHub Releases（含 Windows 11 / Linux / Android / Web PWA 多平台发行包），展台所有下载按钮均指向固定直链。
- [x] **2. 清理详情弹窗中的本机绝对路径（已完成）**
  - 已将 `tools.json` 与 `app.js`（`FALLBACK_DATA`）中的 `quickCommand` 替换为面向所有访客可用的标准 `git clone` 通用启动命令。
- [x] **3. 确保「100% 源码公开」名副其实（已完成）**
  - 全部 7 款展示应用及独立前端 `ToolsPortal` 均已公开托管于 GitHub，源码与多平台发行包均可自由访问下载。
- [ ] **4. 统一品牌名称与元信息**
  - 已将 `tools.json` 中的站点名统一为 `POCRO LABS`；后续可按需自定义品牌名称与个人简介。

---

## 二、部署上线与分享体验

- [ ] **5. 通过 GitHub Pages 正式上线**
  - 本仓库已与 `DeskTranslate` 彻底解耦，根目录直接包含 `index.html` 与 `.nojekyll`。
  - 在 GitHub 仓库 **Settings → Pages → Build and deployment** 中选择 `Deploy from a branch` → `main` / `/ (root)`，即可零构建步骤上线为公开网址（`https://caballerodelespejo123-netizen.github.io/ToolsPortal/`）。
- [ ] **6. 独立部署资源校验与社交分享元信息**
  - [x] 已将网站图标从跨目录的 `../assets/icon.png` 解耦为仓内独立的 `assets/icon.png`。
  - [ ] 为 `index.html` 补充 `<meta name="description">`、Open Graph（`og:title` / `og:description` / `og:image`）及社交分享封面图，优化转发链接时的卡片预览效果。

---

## 三、性能与多端适配

- [x] **7. 粒子背景性能优化（已完成）**
  - **页面不可见自动暂停**：监听 `visibilitychange`，切出标签页时彻底取消 `requestAnimationFrame`（零后台 GPU/CPU 占用），切回时自动对齐时间戳、无跳帧恢复。
  - **滚出首屏 / 弹窗开启智能暂停**：当页面向下滚动超过首屏（`> 0.92 * innerHeight` 且非纯净观赏模式 `ui-hidden`）或打开详情弹窗（`modal-open`）时，自动暂停 WebGL / 2D 重绘并保留最后一帧背景供半透明卡片衬托；滚回首屏、进入纯净模式或切换主题/尺寸时即时唤醒或补绘单帧。
  - **设备分级自适应粒子密度与 DPR 限幅**：
    - `3DGS` 引擎（`app.js`）：检测移动端（`pointer: coarse` / 小屏）、低核/低内存设备（`<= 4` 核或 `<= 4GB`）及系统减弱动态（`prefers-reduced-motion`），通过 WebGL 1 原生 `Uint16Array` 等距抽样索引缓冲（`ELEMENT_ARRAY_BUFFER` + `gl.drawElements`）在保留完整构图的前提下将粒子数平滑降至 `16,200`（1/2）或 `10,800`（1/3），同步微调粒子尺寸补偿与 `dpr` 上限（`1.5` / `1.0`）。
    - `CLASSIC` 引擎（`classic_particles.js`）：按同等级别动态调整粒子数（`1050` → `700` → `480`）与 `dpr` 上限，并共享零空转暂停机制。
- [ ] **8. 移动端真机/窄屏专项巡检**
  - 在典型手机视口（如 `390×844`）下系统验收导航胶囊、首屏搜索与筛选栏、单列卡片、详情双栏折叠及手势滚动体验。

---

## 四、产品表现力与细节打磨

- [ ] **9. 详情页加入真实界面截图画廊**
  - 为每款应用在 `assets/screenshots/` 中补充 2–4 张真实运行截图，并在详情弹窗内支持左右切换或点击放大，与 3D 浮雕概念封面形成互补。
- [ ] **10. 动态版本与更新日志展示**
  - 接入 GitHub Releases API（带本地缓存与离线回退）展示最新版本号、发布时间与 Stars，或增加简洁的「最近更新」动态区。
- [ ] **11. 聚焦展台主题（评估实时速报条）**
  - 实时资讯条依赖外部 RSS/接口，在弱网或国内网络环境下偶发回退；可考虑替换为「自研应用更新动态」或做成可开关组件，让页面重心更聚焦于作品本身。
- [ ] **12. 补齐弹窗无障碍与键盘焦点管理**
  - 打开详情弹窗时将 `Tab` / `Shift+Tab` 焦点锁定在弹窗内部（Focus Trap），关闭弹窗后自动将焦点归还给触发打开的对应卡片。
