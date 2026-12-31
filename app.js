// POCRO LABS — WebGL GPU 3D Gaussian Splatting Engine (32,400 Splats) + Live Tool Deck
// Copyright (c) 2026 caballerodelespejo123-netizen. All Rights Reserved.

const FALLBACK_DATA = {
  site: {
    brand: "POCRO LABS",
    tagline: "独立开发的轻量桌面与跨端效率小工具合集",
    author: "caballerodelespejo123-netizen",
    github: "https://github.com/caballerodelespejo123-netizen",
  },
  tools: [
    {
      id: "desk-translate",
      name: "DeskTranslate",
      subtitle: "全平台极简翻译工作台 · 划词右键浮窗「译」 · 汉字权威读音 · 47 种古文字 · 自选大模型",
      version: "v1.4.3",
      updatedAt: "2026-12-31",
      category: "桌面翻译",
      group: "productivity",
      accent: "#3B82F6",
      accentSecondary: "#6366F1",
      iconText: "译",
      badge: "推荐",
      platforms: ["Windows 11", "Linux", "Android / iOS"],
      description:
        "后台常驻的跨平台极简双栏翻译与查词工作台。支持桌面全应用划词右键浮窗「译」（无闪烁 Wayland/Win11 支持）、双按 Ctrl+C 与全局快捷键；内置免费翻译源及 DeepSeek / GPT / Gemini / Qwen / 本地 Ollama 大模型，聚合汉字权威读音词典、47 种古文字音标发音与本地 SQLite 查词库。",
      highlights: [
        "桌面全应用划词右键浮窗「译」+ Win11 低延迟全局监听 + 浏览器右键扩展",
        "汉字多音字权威词典释义 + 全语种来源标注与多语种 IPA 音标朗读",
        "47 种古文字与古典语言自动识别（古汉语、拉丁、西夏、楔形文字、亚述语等）",
        "覆盖 Windows 11 / Linux (.deb & .tar.gz) / Android APK / iOS 全平台发行包",
      ],
      downloads: [
        {
          label: "下载 Windows 11 完整包 (.zip · 41MB)",
          platform: "Windows 11 x64",
          primary: true,
          url: "https://github.com/caballerodelespejo123-netizen/DeskTranslate/releases/download/v1.4.3/DeskTranslate-Win11.zip",
          note: "含 DeskTranslate.exe 与 Chrome / Edge 右键插件",
        },
        {
          label: "下载 Linux 便携包 (.tar.gz) / Ubuntu .deb",
          platform: "Linux x64",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/DeskTranslate/releases/download/v1.4.3/DeskTranslate-Linux-1.4.3.tar.gz",
          note: "另于 Releases 提供 .deb 与免依赖 standalone 独立包",
        },
        {
          label: "下载 Android 安装包 (.apk · 3.7MB)",
          platform: "Android",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/DeskTranslate/releases/download/v1.4.3/DeskTranslate-Android.apk",
          note: "移动端霜白工作台与本地 IndexedDB 查词库（Releases 另含 iOS IPA / Xcode 工程）",
        },
        {
          label: "GitHub 仓库 / 全部 7 个发行包",
          platform: "GitHub Repo",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/DeskTranslate",
          note: "完整源码与 Win11 / Linux / Android / iOS 全平台发行包",
        },
      ],
      installGuide: [
        "Windows 11：下载并解压 DeskTranslate-Win11.zip 后直接双击 DeskTranslate.exe 即可在右下角托盘运行。",
        "Linux：下载 DeskTranslate-Linux-1.4.3.tar.gz 或在 Releases 安装 desktranslate_1.4.3_all.deb / standalone 免依赖包。",
        "Android / iOS：直接安装 DeskTranslate-Android.apk，或从 Releases 获取 iOS IPA / Xcode 工程。",
      ],
      quickCommand:
        "git clone https://github.com/caballerodelespejo123-netizen/DeskTranslate.git && cd DeskTranslate && python3 main.py --show",
    },
    {
      id: "vellan",
      name: "Vellan",
      subtitle: "跨端阅读与笔记伴侣 · 离线多格式文档 · Windows 11 / Android / iOS / 离线单文件",
      version: "v1.1.0",
      updatedAt: "2026-12-29",
      category: "阅读笔记",
      group: "study",
      accent: "#06B6D4",
      accentSecondary: "#8B5CF6",
      iconText: "V",
      badge: "旗舰",
      platforms: ["Windows 11", "Android", "iOS / Web / 离线版"],
      description:
        "跨端轻量阅读器与笔记包工具，v1.1.0 新增离线 EPUB / MOBI / DOCX / HTML / RTF / FB2 多格式文档导入与 Android 功耗优化，内置空白笔记页编辑器、护眼模式、本地书库与 PDF 导出；提供全平台 7 套发行包。",
      highlights: [
        "新增离线 EPUB / MOBI / DOCX / HTML / RTF / FB2 文档解析与 Android 续航功耗优化",
        "全平台多端发行：Windows 11 x64 桌面包、Android APK、Web、离线单文件版与 iOS Xcode 工程包",
        "内置无干扰阅读器、本地书库、空白手写/输入笔记页编辑器与高清 PDF/笔记包导出",
      ],
      downloads: [
        {
          label: "下载 Windows 11 版 (.zip · 130MB)",
          platform: "Windows 11 x64",
          primary: true,
          url: "https://github.com/caballerodelespejo123-netizen/Vellan/releases/download/v1.1.0/Vellan-Windows11-x64.zip",
          note: "开箱即用 Windows 11 x64 桌面完整包",
        },
        {
          label: "下载 Android 安装包 (.apk · 11MB)",
          platform: "Android",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/Vellan/releases/download/v1.1.0/Vellan-Android-debug.apk",
          note: "直接安装至 Android 手机 / 平板",
        },
        {
          label: "下载离线单文件版 (.zip)",
          platform: "跨平台 / 浏览器",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/Vellan/releases/download/v1.1.0/Vellan-Offline-SingleFile.zip",
          note: "解压后双击 HTML 离线即用（另含 Web 独立包）",
        },
        {
          label: "GitHub 仓库 / 全部 7 个发行包",
          platform: "GitHub Repo & Releases",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/Vellan",
          note: "含全部源码及 Android / iOS Xcode 工程包",
        },
      ],
      installGuide: [
        "Windows 11：下载 Vellan-Windows11-x64.zip 解压后直接运行主程序。",
        "Android：下载 Vellan-Android-debug.apk 直接安装至设备。",
        "离线 / Web / iOS：下载 Vellan-Offline-SingleFile.zip 或 Vellan-Web.zip 浏览器即用，iOS 开发者可在 Releases 获取 Xcode 工程包。",
      ],
      quickCommand: "git clone https://github.com/caballerodelespejo123-netizen/Vellan.git",
    },
    {
      id: "copy-remember",
      name: "CopyRemember",
      subtitle: "跨平台剪贴板历史助手 · 文本/截图持久记录 · 置顶去重 · Win11 / Linux",
      version: "v1.0.0",
      updatedAt: "2026-12-22",
      category: "剪贴板",
      group: "productivity",
      accent: "#38BDF8",
      accentSecondary: "#818CF8",
      iconText: "C",
      badge: "NEW",
      platforms: ["Windows 11", "Linux", "GNOME Wayland"],
      description:
        "轻量级跨平台桌面剪贴板历史记录助手，后台托盘常驻自动捕获复制的纯文本与截图图片。内置 SQLite 本地持久化与自动去重、置顶保护、实时检索与 Ctrl+1~9 一键写回剪贴板；支持 Win11 原生全局快捷键 (Ctrl+Alt+V) 与 Ubuntu GNOME Wayland 实时桥接扩展。",
      highlights: [
        "文本 + 截图图片双记录（PNG 无损本地缓存、缩略图列表与大图预览）",
        "SQLite 本地持久化与自动去重、复制次数统计、置顶保护与实时搜索",
        "默认关闭最小化到托盘后台常驻，支持 Ctrl+1~9 一键写回剪贴板与防回环",
        "Win11 原生全局呼出快捷键 (Ctrl+Alt+V) + GNOME Shell 45–48 Wayland 实时监听桥接",
      ],
      downloads: [
        {
          label: "下载 Windows 11 单文件版 (.exe)",
          platform: "Windows 11 x64",
          primary: true,
          url: "https://github.com/caballerodelespejo123-netizen/CopyRemember/releases/download/v1.0.0/CopyRemember-Win11-x64.exe",
          note: "单文件绿色版 CopyRemember-Win11-x64.exe（免安装 Python）",
        },
        {
          label: "下载 Linux 发行包 (.tar.gz)",
          platform: "Linux x64",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/CopyRemember/releases/download/v1.0.0/CopyRemember-Linux-x64.tar.gz",
          note: "含可执行文件、GNOME Wayland 桥接扩展与安装脚本",
        },
        {
          label: "GitHub 仓库 / 源码",
          platform: "GitHub Repo",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/CopyRemember",
          note: "Python + PyQt5 完整工程源码与构建脚本",
        },
      ],
      installGuide: [
        "Windows 11：下载 CopyRemember-Win11-x64.exe 直接运行（默认全局呼出快捷键 Ctrl+Alt+V）。",
        "Linux（Ubuntu / GNOME）：解压 CopyRemember-Linux-x64.tar.gz 后运行 ./CopyRemember；如需 GNOME Wayland 后台实时监听，执行 ./scripts/install_gnome_bridge.sh 并注销重登一次。",
        "默认点击关闭按钮会最小化至系统托盘继续后台记录，按 Ctrl+Q 或托盘右键可彻底退出。",
      ],
      quickCommand: "git clone https://github.com/caballerodelespejo123-netizen/CopyRemember.git && cd CopyRemember && ./scripts/run_linux.sh",
    },
    {
      id: "paper-translation",
      name: "Paper Translation",
      subtitle: "双语论文阅读与翻译工作台 · 保留双栏排版 · 本机模型/API · 导出译文 PDF",
      version: "v1.1.0",
      updatedAt: "2026-12-22",
      category: "学术论文",
      group: "study",
      accent: "#60A5FA",
      accentSecondary: "#A78BFA",
      iconText: "P",
      badge: "NEW",
      platforms: ["Windows 11", "Linux", "本地浏览器"],
      description:
        "面向科研论文的双语并排阅读、全文翻译与笔记工作台（Paper Reading Studio）。单文件免安装启动本机服务，保留原版 PDF 双栏排版、图表与公式；支持英/德/俄/日译中、本机 Qwen2.5 语义修正与试译、外部 OpenAI/DeepL API、框选流程图离线 OCR 翻译、LaTeX 结构化笔记与一键导出译文 PDF。",
      highlights: [
        "单文件免安装启动本机服务（127.0.0.1:4175），无需 Electron、Node.js 或 Go 环境",
        "保留原版 PDF 双栏排版、图片与公式，自动跳过参考文献并支持一键导出译文 PDF",
        "支持英/德/俄/日译中、划线同步高亮、本机 Qwen2.5 语义修正及外部 OpenAI / DeepL API",
        "支持框选图片/流程图离线 OCR 翻译、五维论文结构笔记提取与 KaTeX LaTeX 公式渲染",
      ],
      downloads: [
        {
          label: "下载 Windows 11 轻量单文件版 (.exe · 11MB)",
          platform: "Windows 11 x64",
          primary: true,
          url: "https://github.com/caballerodelespejo123-netizen/PaperTranslation/releases/download/v1.1.0/PaperReadingStudio-Light-Windows11-x64.exe",
          note: "双击直启本机服务，免安装零依赖",
        },
        {
          label: "下载 Linux 浏览器版 (.tar.gz · 4.3MB)",
          platform: "Linux x64",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/PaperTranslation/releases/download/v1.1.0/PaperReadingStudio-Linux-x64.tar.gz",
          note: "解压后运行 ./PaperReadingStudio-Linux-x64",
        },
        {
          label: "下载 Windows 11 压缩包 (.zip)",
          platform: "Windows 11 x64",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/PaperTranslation/releases/download/v1.1.0/PaperReadingStudio-Light-Windows11-x64.zip",
          note: "压缩分发包（适合企业网络防拦截下载）",
        },
        {
          label: "GitHub 仓库 / 源码构建",
          platform: "GitHub Repo",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/PaperTranslation",
          note: "Node.js + Go 源码及可选离线 OCR 安装脚本",
        },
      ],
      installGuide: [
        "Windows 11：双击 PaperReadingStudio-Light-Windows11-x64.exe 启动本机服务，浏览器会自动打开 http://127.0.0.1:4175/（保持命令行窗口开启）。",
        "Linux：解压 PaperReadingStudio-Linux-x64.tar.gz 后在目录内执行 ./PaperReadingStudio-Linux-x64，通过浏览器访问 http://127.0.0.1:4175/。",
        "可选图片/流程图离线 OCR：Linux 运行 sh local-model/install-ocr-linux.sh，Windows 运行 local-model/install-ocr-windows.cmd，安装后即可断网框选识别译图。",
      ],
      quickCommand: "git clone https://github.com/caballerodelespejo123-netizen/PaperTranslation.git && cd PaperTranslation && npm ci && npm run build:lightweight",
    },
    {
      id: "knowledge-base",
      name: "KnowledgeBase",
      subtitle: "知构知识库 (KnowFrame) · 题目解析 · 双向链接 · 知识框架图谱 · Win11 / Linux",
      version: "v1.0.0",
      updatedAt: "2026-12-22",
      category: "知识管理",
      group: "study",
      accent: "#10B981",
      accentSecondary: "#6366F1",
      iconText: "构",
      badge: "NEW",
      platforms: ["Windows 11", "Linux", "Web / SQLite"],
      description:
        "采用 Windows 11 Fluent Design（Mica 材质与深浅主题）设计的本地个人知识库与知识框架构建软件（知构 KnowFrame）。原生支持题目与解析自测折叠、Markdown / LaTeX 知识点卡片、一键汇总目录知识框架、Ctrl+V 截图粘贴、[[双链]] 与反向引用、每日打卡足迹及交互式知识图谱，全量离线存储于本地 SQLite。",
      highlights: [
        "三种原生记录模式：题目与解析（支持自测折叠与错题掌握度）、知识点卡片（Markdown + 代码高亮 + LaTeX）、一键汇总知识框架",
        "双向链接 [[知识点]] 实时联想补全、未建概念一键建卡，右侧联动展示文档大纲 TOC、正向引用与反向引用",
        "支持 Ctrl+V 直接粘贴题目截图至本地 attachments/ 目录，并提供结构化框架树（含掌握度进度条）与交互式双链图谱",
        "全量离线本地 SQLite（knowledge.db）+ Ctrl+K 全文秒搜，支持一键导出 Obsidian/Typora 兼容 Markdown 目录树与整库 .zip 备份",
      ],
      downloads: [
        {
          label: "下载 Windows 11 安装版 (.exe · 75MB)",
          platform: "Windows 11 x64",
          primary: true,
          url: "https://github.com/caballerodelespejo123-netizen/KnowledgeBase/releases/download/v1.0.0/KnowFrame-1.0.0-win11-x64-setup.exe",
          note: "NSIS 标准安装程序（创建桌面与开始菜单快捷方式）",
        },
        {
          label: "下载 Windows 11 便携版 (.exe / .zip)",
          platform: "Windows 11 Portable",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/KnowledgeBase/releases/download/v1.0.0/KnowFrame-1.0.0-win11-x64-portable.exe",
          note: "免安装单文件便携版（Releases 另含绿色 .zip）",
        },
        {
          label: "下载 Linux AppImage (.AppImage · 102MB)",
          platform: "Linux x64",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/KnowledgeBase/releases/download/v1.0.0/KnowFrame-1.0.0-linux-x64.AppImage",
          note: "赋权 chmod +x 后即可在主流 Linux 发行版直接运行",
        },
        {
          label: "GitHub 仓库 / 源码",
          platform: "GitHub Repo",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/KnowledgeBase",
          note: "Electron + Vite + React + SQLite WASM 完整工程",
        },
      ],
      installGuide: [
        "Windows 11：运行 KnowFrame-1.0.0-win11-x64-setup.exe 安装，或直接运行 portable.exe / 解压 KnowFrame-1.0.0-win11-x64.zip 免安装使用。",
        "Linux：下载 KnowFrame-1.0.0-linux-x64.AppImage 后执行 chmod +x KnowFrame-1.0.0-linux-x64.AppImage && ./KnowFrame-1.0.0-linux-x64.AppImage。",
        "浏览器源码运行：克隆仓库后执行 npm install && npm run dev:web 即可在浏览器离线使用。",
      ],
      quickCommand: "git clone https://github.com/caballerodelespejo123-netizen/KnowledgeBase.git && cd KnowledgeBase && npm install && npm run dev",
    },
    {
      id: "project-management",
      name: "ProjectManagement",
      subtitle: "序库 Folio · 极简跨行业项目管理与文件归档 · 14+ 行业模板 · SHA-256 封存",
      version: "v1.0.0",
      updatedAt: "2026-12-22",
      category: "项目管理",
      group: "productivity",
      accent: "#14B8A6",
      accentSecondary: "#3B82F6",
      iconText: "序",
      badge: "NEW",
      platforms: ["Android", "Windows 11", "Linux"],
      description:
        "序库 Folio 是一款面向 Android、Windows 11 与 Linux 三端的极简跨行业项目管理与文件归档工具（Flutter 原生构建）。内置 14+ 行业开箱目录与属性模板，支持统一工作区与原地纳管大文件目录双模式、里程碑时间轴与跨项目甘特概览、SHA-256 校验封存归档与一键 .zip 导出，明文 .folio/project.json 天然适配三端自由同步。",
      highlights: [
        "14+ 行业开箱模板（工程设计/科研/财务/医学/案件/创作/游戏等），自动预置标准目录树、属性字段与结项核对清单",
        "双模式真实文件系统管理：统一工作区自动建树，或原地绑定现有大目录不复制不移动原文件，支持版本标签与内置预览",
        "整体规划与时间节点追踪：支持交付物清单、规划变更日志、项目里程碑子任务与跨项目全局甘特提醒",
        "只读封存归档与安全校验：结项自动计算全文件 SHA-256 校验码生成归档清单并导出 .zip，明文元数据适配 Syncthing / NAS 三端同步",
      ],
      downloads: [
        {
          label: "下载 Windows 11 版 (.zip · 12.5MB)",
          platform: "Windows 11 x64",
          primary: true,
          url: "https://github.com/caballerodelespejo123-netizen/ProjectManagement/releases/download/v1.0.0/Folio-Windows11-x64.zip",
          note: "原生 Flutter Windows 11 桌面绿色包，解压即用",
        },
        {
          label: "下载 Android 正式版 (.apk · 55MB)",
          platform: "Android",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/ProjectManagement/releases/download/v1.0.0/Folio-Android-release.apk",
          note: "Android 手机 / 平板 Release 正式安装包",
        },
        {
          label: "下载 Linux 桌面版 (.tar.gz · 10.5MB)",
          platform: "Linux x64",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/ProjectManagement/releases/download/v1.0.0/Folio-Linux-x64.tar.gz",
          note: "Ubuntu / Debian 原生 GTK Linux x64 发行包",
        },
        {
          label: "GitHub 仓库 / Flutter 源码",
          platform: "GitHub Repo",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/ProjectManagement",
          note: "完整 Flutter 跨端源码与三端 CI 构建工作流",
        },
      ],
      installGuide: [
        "Windows 11：下载并解压 Folio-Windows11-x64.zip，运行目录内的 folio_pm.exe 即可开始管理项目工作区。",
        "Android：下载 Folio-Android-release.apk 直接安装；配合 Syncthing / OneDrive 同步工作区文件夹即可无缝衔接桌面端。",
        "Linux：解压 Folio-Linux-x64.tar.gz 后运行 ./folio_pm 启动原生桌面客户端。",
      ],
      quickCommand: "git clone https://github.com/caballerodelespejo123-netizen/ProjectManagement.git && cd ProjectManagement && flutter pub get && flutter run",
    },
    {
      id: "try-dress",
      name: "TryDress",
      subtitle: "ATELIER 轻奢 AI 虚拟试衣 · 3D 高斯泼溅视图 · 9 大叠穿品类 · 网页 / 移动 PWA",
      version: "v1.1.0",
      updatedAt: "2026-12-23",
      category: "AI 创意",
      group: "creative",
      accent: "#E879F9",
      accentSecondary: "#60A5FA",
      iconText: "衣",
      badge: "NEW",
      platforms: ["Windows 11", "Linux", "Web / Mobile PWA"],
      description:
        "ATELIER · TryDress 是一款轻奢杂志编辑感全栈 AI 虚拟试衣软件（FastAPI + React + 3DGS），融合通透磨砂玻璃拟态交互，支持桌面端宽屏工作台与手机端 PWA 安装。v1.1.0 升级全新 3D 高斯泼溅（Gaussian Splatting）重建查看器、正/侧面个人人像档案、9 大造型品类智能叠穿与 10 组真实生活及轻奢实景渲染。",
      highlights: [
        "正/侧面人像与三维身型档案：导入正脸、全身与侧面参考照并精调身高、三围、肩宽与肤色",
        "9 大造型维度全品类智能叠穿（上装/下装/连体/裙装/鞋履/帽饰/发型/眼镜/配饰），内置轻奢目录并支持自定义品牌与单品导入（本地 SQLite 持久化）",
        "三模视觉预览：4 组布光精修棚拍（含原图对比滑块）+ 全新 3D 高斯泼溅（3DGS）实时立体查看器 + 10 组实景环境（含精品商场、办公、日夜街景与居家场景）",
        "混合 AI 引擎架构：零密钥内置 Atelier 引擎开箱即用，可随时接入 Gemini Image / OpenAI gpt-image-1 / ComfyUI 并自动平滑回退",
      ],
      downloads: [
        {
          label: "下载 Web / Mobile PWA 完整运行包 (.zip · 14.7MB)",
          platform: "Win11 / Linux / PWA",
          primary: true,
          url: "https://github.com/caballerodelespejo123-netizen/TryDress/releases/download/v1.1.0/TryDress-v1.1.0-Web-PWA.zip",
          note: "含 v1.1.0 预构建前端、3DGS FastAPI 后端与双端一键启动脚本（免 Node.js）",
        },
        {
          label: "GitHub 仓库 / 全栈源码",
          platform: "GitHub Repo",
          primary: false,
          url: "https://github.com/caballerodelespejo123-netizen/TryDress",
          note: "FastAPI + Vite + React + 3DGS 完整全栈源码",
        },
      ],
      installGuide: [
        "免 Node.js 一键运行：下载并解压 TryDress-v1.1.0-Web-PWA.zip，Linux 执行 ./start_linux.sh，Windows 11 双击 start_win11.bat，访问 http://localhost:8000。",
        "从源码构建：克隆仓库后执行 npm run install:frontend && npm run build && npm start 启动生产单端口服务。",
        "移动端 PWA 与云端 AI 引擎：手机在同一局域网访问本机 8000 端口可添加到主屏幕作为 App；点击右上角「AI 引擎」可按需填入 Gemini / OpenAI / ComfyUI API Key。",
      ],
      quickCommand: "git clone https://github.com/caballerodelespejo123-netizen/TryDress.git && cd TryDress && npm run install:frontend && npm run build && npm start",
    },
  ],
};

const TRANSLATE_DEMOS = [
  {
    key: "lzh",
    label: "古汉语",
    word: "子曰：学而时习之",
    ipa: "zǐ yuē · 中古拟音 /tsiX hjwot/",
    trans: "孔子说：学习并且按时温习它，不也是很愉快的吗？",
    note: "通假提示：下文「说」通「悦」，读作 yuè。自动路由至大模型古文模式。",
    engine: "LLM · 古文模式",
  },
  {
    key: "la",
    label: "拉丁语",
    word: "Carpe diem",
    ipa: "/ˈkar.pe ˈdi.eːm/",
    trans: "把握当下（原意：采摘今日）",
    note: "出自古罗马诗人贺拉斯《颂歌集》，古典拉丁语 c 恒发清软腭塞音 /k/。",
    engine: "Wiktionary + LLM",
  },
  {
    key: "nah",
    label: "纳瓦特尔语",
    word: "xōchitl",
    ipa: "[ˈʃoː.t͡ʃit͡ɬ]",
    trans: "花朵（阿兹特克诗歌中象征生命与美）",
    note: "发音要点：x 读作英语 sh，词尾 tl 为清齿龈边塞擦音 /t͡ɬ/。",
    engine: "离线 IPA + Wiktionary",
  },
  {
    key: "de",
    label: "德语",
    word: "Fernweh",
    ipa: "/ˈfɛʁn.veː/",
    trans: "对远方的渴望（与 Heimweh 思乡相对）",
    note: "复合名词：Fern（远方）+ Weh（痛/渴望），支持有道与 Wiktionary 真人发音。",
    engine: "Google + Wiktionary",
  },
  {
    key: "egy",
    label: "圣书体",
    word: "𓋹 (ꜥnḫ)",
    ipa: "拟音 /ʕaːnɪχ/ (Ankh)",
    trans: "生命（安卡十字）",
    note: "Unicode U+132F9 自动识别为古埃及圣书体区间，触发古文字释义。",
    engine: "Unicode 自动识别",
  },
];

/* ==========================================================================
   0. Bilingual i18n Engine (中文 / English) & Immutable Attribution Seal
   ========================================================================== */
const ORIGIN_SEAL = Object.freeze({
  author: "caballerodelespejo123-netizen",
  project: "ToolsPortal",
  year: 2026,
  id: "FP-2026-758BEBD4E7AA",
  sha256: "758bebd4e7aa8ee40e92d39164b0ed837a741d366a1d60c24558d1744b45e56a",
  vector: Object.freeze([0.4591663, 0.9049463, 0.0569279, 0.3933247, 0.4783343, 0.4145108, 0.2708865, 0.2940353]),
});
if (typeof window !== "undefined") {
  try {
    if (!Object.prototype.hasOwnProperty.call(window, "__ORIGIN_SEAL__")) {
      Object.defineProperty(window, "__ORIGIN_SEAL__", {
        value: ORIGIN_SEAL,
        enumerable: false,
        configurable: false,
        writable: false,
      });
    }
    const sym = Symbol.for("fp.caballerodelespejo123-netizen.2026");
    if (!Object.prototype.hasOwnProperty.call(window, sym)) {
      Object.defineProperty(window, sym, {
        value: ORIGIN_SEAL.sha256,
        enumerable: false,
        configurable: false,
        writable: false,
      });
    }
  } catch {
    // Ignore read-only host environments
  }
}

const LANG_STORAGE_KEY = "pocro-labs-lang";
const urlLangParam = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("lang") : null;
let savedLangPref = null;
try {
  savedLangPref = localStorage.getItem(LANG_STORAGE_KEY);
} catch {
  savedLangPref = null;
}
let currentLang = (urlLangParam === "en" || urlLangParam === "zh")
  ? urlLangParam
  : (savedLangPref === "zh" ? "zh" : "en");
window.POCRO_LANG = currentLang;

const FORM_LABELS_EN = {
  RAIN: "RAIN · RIPPLE GLOW",
  SOLAR: "SOLAR · SOLAR SYSTEM",
  ASTROLABE: "ASTROLABE · CELESTIAL ARMILLARY",
  HOPF: "HOPF · 4D FIBRATION",
  LOTUS: "LOTUS · QUANTUM LOTUS",
  JELLYFISH: "JELLYFISH · BIOLUMINESCENCE",
  MORPHO: "MORPHO · BLUE BUTTERFLIES",
  HYPERKNOT: "HYPERKNOT · QUANTUM KNOT",
  WATERLINE: "WATERLINE · WAVE SURFACE",
  BRACHIO: "BRACHIOSAURUS · HERD",
  FRACTAL: "FRACTAL · SIERPINSKI",
  LORENZ: "LORENZ · STRANGE ATTRACTOR",
  GALAXY: "MILKY WAY · SPIRAL GALAXY",
  PILLARS: "PILLARS · PILLARS OF CREATION",
  CRAB: "NEBULA · VOLUMETRIC NEBULA",
  WHALE: "WHALE · HUMPBACK",
  DNA: "DNA · DOUBLE HELIX",
  FOREST: "FOREST · WOODLAND",
  OCEAN: "OCEAN · DEEP SEA",
  MOUNTAIN: "MOUNTAIN · PEAKS",
  AURORA: "AURORA · NORTHERN LIGHTS",
  WATERFALL: "WATERFALL · CASCADE",
  SAKURA: "SAKURA · BLOSSOM GROVE",
  SPHERE: "SPHERE · PLANET",
  TORUS: "TORUS · RING",
};

window.pocroFormatFormLabel = function pocroFormatFormLabel(form) {
  if (!form) return "";
  if (currentLang === "en") {
    if (FORM_LABELS_EN[form.id]) return FORM_LABELS_EN[form.id];
    const parts = String(form.label || form.id).split("·");
    return parts[0].trim();
  }
  return form.label || form.id;
};

const I18N = {
  zh: {
    pageTitle: "POCRO LABS — 交互式独立桌面软件展台",
    langToggleText: "EN",
    langToggleTitle: "切换为英文界面 (Switch to English)",
    langSwitchedToast: "界面语言已切换为简体中文",
    style3dgs: "风格: 3DGS",
    styleClassic: "风格: 经典",
    styleTitle: "切换粒子风格（3DGS 高斯泼溅 / 原版经典粒子）",
    styleToast3dgs: "粒子风格：3DGS 高斯泼溅",
    styleToastClassic: "粒子风格：原版清晰粒子",
    hideUi: "隐藏界面",
    showUi: "显示界面",
    hideUiTitle: "隐藏界面进入纯净粒子观赏模式（快捷键 H）",
    showUiTitle: "显示界面（快捷键 H / Esc）",
    zenEnteredToast: "纯净粒子模式 · 按 H / Esc 或点右下角恢复界面",
    zenExitedToast: "已恢复界面显示",
    fullscreen: "全屏",
    exitFullscreen: "退出全屏",
    fullscreenTitle: "切换全屏显示（快捷键 F）",
    fullscreenUnsupported: "当前浏览器环境不支持一键全屏",
    themeLight: "浅色主题",
    themeDark: "深色主题",
    zenMorph: "切换形态 ↻",
    zenMorphTitle: "随机切换粒子形态",
    heroStatus: "自研独立桌面工具集 · 2026",
    heroStatusNew: "NEW · 序库 Folio",
    heroTitleHtml: "小而美的效率工具，<br><span class=\"prism-text\">为每一天而做。</span>",
    heroCta: "探索工具展台",
    heroMorph: "随机切换形态 ↻",
    searchPlaceholder: "搜索应用、功能或平台…",
    filterAll: "全部",
    newsLiveBadge: "全领域速报",
    newsSnapshotBadge: "离线快照",
    newsSectorPrefix: (name) => `板块 · ${name}`,
    newsSectorTitle: "点击切换板块筛选：全部 / 要闻 / 学术 / 科学 / 技术 / 金融 / 军事 / 游戏 / 航天",
    newsSectorToast: (name) => `横幅板块已切换：${name}`,
    newsSectorAll: "全部板块",
    newsLoading: "正在同步要闻 · 学术 · 科学 · 技术 · 金融 · 军事 · 游戏 · 航天…",
    newsRefreshTitle: "刷新实时全领域动态（悬停可暂停滚动）",
    newsRefreshedToast: (n) => `已更新 ${n} 条全领域实时动态`,
    newsOfflineToast: "当前无法连接实时资讯源，已展示离线快照",
    newsErrorToast: "实时资讯获取失败，已切换至离线快照",
    tagWorld: "要闻",
    tagAcademic: "学术",
    tagScience: "科学",
    tagTech: "技术",
    tagFinance: "金融",
    tagMilitary: "军事",
    tagGaming: "游戏",
    tagSpace: "航天",
    showcaseHeader: "交互工具展台",
    toolCount: (n) => `共 ${String(n).padStart(2, "0")} 款应用`,
    catAll: "全部",
    catStudy: "阅读与学习",
    catProductivity: "效率工具",
    catCreative: "AI 与创意",
    emptyState: "未找到匹配的应用",
    cardAria: (name) => `查看 ${name} 详情与下载`,
    footerConfig: "应用清单",
    modalSpec: "核心特性",
    modalInstall: "安装与使用",
    modalCmd: "快速启动命令",
    modalCopy: "复制",
    copiedToast: "已复制到剪贴板",
    copyFailedToast: "复制失败",
    brandSub: "独立软件工作室",
    navShowcase: "工具展台",
    navNews: "实时速报",
    navAbout: "关于",
    heroDesc: "精心打磨的桌面与跨端软件合集 —— 翻译、阅读、知识管理、项目管理、剪贴板与 AI 试衣，全部开源免费下载，并支持多平台原生发行包。",
    statApps: "款自研应用",
    statPlatforms: "覆盖平台",
    statScenes: "实时粒子场景",
    statOpen: "源码公开 · 免费",
    scrollCue: "向下探索",
    showcaseEyebrow: "01 — 作品展台",
    showcaseDesc: "每一款都是独立打磨的作品。点击卡片查看核心特性、安装指引与一键下载。",
    cardDetails: "查看详情",
    modalOverview: "产品概述",
    modalDownloads: "下载与获取",
    metaVersion: "版本",
    metaUpdated: "更新",
    metaCategory: "分类",
    metaPlatforms: "平台",
    footerTagline: "独立开发的轻量桌面与效率软件合集。以 WebGL 3D 高斯泼溅粒子场为舞台，展示每一件亲手打造的数字仪器。",
    footerApps: "应用",
    footerRes: "资源",
    footerTop: "返回顶部 ↑",
    footerRights: "保留所有权利",
    backToTop: "返回顶部",
    closeLabel: "关闭",
  },
  en: {
    pageTitle: "POCRO LABS — Interactive Software Showcase",
    langToggleText: "中文",
    langToggleTitle: "Switch to Simplified Chinese (切换为中文)",
    langSwitchedToast: "Language switched to English",
    style3dgs: "STYLE: 3DGS",
    styleClassic: "STYLE: CLASSIC",
    styleTitle: "Switch particle engine (3DGS Gaussian Splatting / Classic 2D)",
    styleToast3dgs: "Particle style: 3DGS Gaussian Splatting",
    styleToastClassic: "Particle style: Classic Crisp Particles",
    hideUi: "HIDE UI",
    showUi: "SHOW UI",
    hideUiTitle: "Hide UI for pure particle zen mode (Shortcut: H)",
    showUiTitle: "Show interface (Shortcut: H / Esc)",
    zenEnteredToast: "Zen particle mode · Press H / Esc or bottom-right dock to restore UI",
    zenExitedToast: "Interface restored",
    fullscreen: "FULLSCREEN",
    exitFullscreen: "EXIT FULL",
    fullscreenTitle: "Toggle fullscreen (Shortcut: F)",
    fullscreenUnsupported: "Fullscreen is not supported in this browser environment",
    themeLight: "LIGHT",
    themeDark: "DARK",
    zenMorph: "MORPH ↻",
    zenMorphTitle: "Morph to a random particle scene",
    heroStatus: "SELF-CRAFTED DESKTOP SUITE · 2026",
    heroStatusNew: "NEW · Folio",
    heroTitleHtml: "Small, useful tools —<br><span class=\"prism-text\">made for every day.</span>",
    heroCta: "Explore Showcase",
    heroMorph: "RANDOM MORPH ↻",
    searchPlaceholder: "Search apps, features or platforms…",
    filterAll: "ALL",
    newsLiveBadge: "GLOBAL WIRE",
    newsSnapshotBadge: "SNAPSHOT",
    newsSectorPrefix: (name) => `SECTOR · ${name}`,
    newsSectorTitle: "Click to filter sector: ALL / WORLD / ACADEMIC / SCIENCE / TECH / FINANCE / MILITARY / GAMING / SPACE",
    newsSectorToast: (name) => `Ticker sector: ${name}`,
    newsSectorAll: "ALL SECTORS",
    newsLoading: "SYNCING WORLD · ACADEMIC · SCIENCE · TECH · FINANCE · MILITARY · GAMING · SPACE…",
    newsRefreshTitle: "Refresh live 8-sector briefing (hover to pause)",
    newsRefreshedToast: (n) => `Updated ${n} live multi-sector headlines`,
    newsOfflineToast: "Live feeds unreachable — showing offline snapshot",
    newsErrorToast: "Failed to fetch live feeds — switched to offline snapshot",
    tagWorld: "WORLD",
    tagAcademic: "ACADEMIC",
    tagScience: "SCIENCE",
    tagTech: "TECH",
    tagFinance: "FINANCE",
    tagMilitary: "MILITARY",
    tagGaming: "GAMING",
    tagSpace: "SPACE",
    showcaseHeader: "Interactive Showcase",
    toolCount: (n) => `${String(n).padStart(2, "0")} RELEASES AVAILABLE`,
    catAll: "ALL",
    catStudy: "READING & STUDY",
    catProductivity: "PRODUCTIVITY",
    catCreative: "AI & CREATIVE",
    emptyState: "NO MATCHING TOOL FOUND",
    cardAria: (name) => `View ${name} details and downloads`,
    footerConfig: "TOOLS CONFIG",
    modalSpec: "SPECIFICATIONS",
    modalInstall: "INSTALLATION",
    modalCmd: "TERMINAL",
    modalCopy: "COPY",
    copiedToast: "COPIED TO CLIPBOARD",
    copyFailedToast: "COPY FAILED",
    brandSub: "INDIE SOFTWARE",
    navShowcase: "Showcase",
    navNews: "Live Wire",
    navAbout: "About",
    heroDesc: "A hand-crafted collection of desktop & cross-platform software — translation, reading, knowledge, project management, clipboard and AI try-on. Open source with native multi-platform releases.",
    statApps: "Indie apps",
    statPlatforms: "Platforms",
    statScenes: "Live particle scenes",
    statOpen: "Open source · Free",
    scrollCue: "SCROLL",
    showcaseEyebrow: "01 — SHOWCASE",
    showcaseDesc: "Every app is independently crafted. Open a card for key features, install guide and one-click downloads.",
    cardDetails: "DETAILS",
    modalOverview: "OVERVIEW",
    modalDownloads: "GET IT",
    metaVersion: "VERSION",
    metaUpdated: "UPDATED",
    metaCategory: "CATEGORY",
    metaPlatforms: "PLATFORMS",
    footerTagline: "A collection of lightweight indie desktop & productivity software, staged on a live WebGL 3D Gaussian Splatting particle field.",
    footerApps: "APPS",
    footerRes: "RESOURCES",
    footerTop: "Back to top ↑",
    footerRights: "All Rights Reserved",
    backToTop: "Back to top",
    closeLabel: "Close",
  },
};

function t(key, ...args) {
  const dict = I18N[currentLang] || I18N.en;
  const val = dict[key];
  return typeof val === "function" ? val(...args) : (val !== undefined ? val : key);
}

const TOOLS_EN = {
  "desk-translate": {
    iconText: "D",
    subtitle: "Cross-Platform Floating Translator · Hanzi Dictionaries · 47 Ancient Scripts · Custom LLMs",
    category: "TRANSLATOR",
    platforms: ["Windows 11", "Linux", "Android / iOS"],
    description:
      "Background resident frost-white dual-pane translation and dictionary workbench. Supports system-wide right-click floating '译' lookup (zero-flash Wayland & Win11), double Ctrl+C and browser extension; built-in free engines plus DeepSeek / GPT / Gemini / Qwen / local Ollama LLMs, Hanzi readings, 47 ancient scripts, and local SQLite dictionary DB.",
    highlights: [
      "System-wide right-click floating '译' trigger + low-latency Win11 listener + browser extension",
      "Authoritative Hanzi readings, sourced multi-language dictionaries & IPA click-to-speak audio",
      "Auto-detects 47 ancient scripts & classical languages (Classical Chinese, Latin, Tangut, Cuneiform, etc.)",
      "Multi-platform releases across Windows 11, Linux (.deb & .tar.gz), Android APK & iOS",
    ],
    downloads: [
      "Download Windows 11 Bundle (.zip · 41MB)",
      "Download Linux Portable (.tar.gz) / .deb",
      "Download Android APK (.apk · 3.7MB)",
      "GitHub Repository / All 7 Packages",
    ],
    downloadNotes: [
      "Includes DeskTranslate.exe and Chrome / Edge context-menu extension",
      "Also includes .deb and standalone Linux bundle in GitHub Releases",
      "Mobile frost-white workbench with IndexedDB history (iOS IPA & Xcode project in Releases)",
      "Complete source code and Windows 11 / Linux / Android / iOS releases",
    ],
    installGuide: [
      "Windows 11: Unzip DeskTranslate-Win11.zip and double-click DeskTranslate.exe to run silently in the system tray.",
      "Linux: Use DeskTranslate-Linux-1.4.3.tar.gz, desktranslate_1.4.3_all.deb, or the standalone archive from Releases.",
      "Android / iOS: Install DeskTranslate-Android.apk directly or grab the iOS IPA / Xcode project in Releases.",
    ],
  },
  "vellan": {
    iconText: "V",
    subtitle: "Cross-Platform Reading & Notes Companion · Offline Multi-Format · Win11 / Android / iOS",
    category: "READING & NOTES",
    platforms: ["Windows 11", "Android", "iOS / Web / Offline"],
    description:
      "Lightweight cross-platform reader and note-package companion. v1.1.0 adds offline EPUB / MOBI / DOCX / HTML / RTF / FB2 document import and Android power optimizations, with blank-note page editor, eye-care mode, local library, and PDF export across 7 release packages.",
    highlights: [
      "New offline EPUB / MOBI / DOCX / HTML / RTF / FB2 parsers plus Android power optimizations",
      "Full multi-platform releases: Windows 11 x64 desktop bundle, Android APK, Web, offline single-file HTML & iOS Xcode project",
      "Built-in distraction-free reader, local Library, blank-note page editor & crisp PDF/Note Package export",
    ],
    downloads: [
      "Download Windows 11 (.zip · 130MB)",
      "Download Android APK (.apk · 11MB)",
      "Download Offline Single-File (.zip)",
      "GitHub Repo & All 7 Packages",
    ],
    downloadPlatforms: [
      "Windows 11 x64",
      "Android",
      "Cross-Platform / Browser",
      "GitHub Repo & Releases",
    ],
    downloadNotes: [
      "Ready-to-run Windows 11 x64 desktop package",
      "Install directly on Android phones and tablets",
      "Unzip and open the single HTML file offline (Web bundle also available)",
      "Complete source plus Android & iOS Xcode native projects",
    ],
    installGuide: [
      "Windows 11: Download and unzip Vellan-Windows11-x64.zip, then run the main executable.",
      "Android: Download and install Vellan-Android-debug.apk directly on your device.",
      "Offline / Web / iOS: Unzip Vellan-Offline-SingleFile.zip or Vellan-Web.zip in any browser; iOS Xcode project is also included in Releases.",
    ],
  },
  "copy-remember": {
    iconText: "C",
    subtitle: "Cross-Platform Clipboard History · Text & Screenshot Vault · Pin & Dedupe · Win11 / Linux",
    category: "CLIPBOARD",
    platforms: ["Windows 11", "Linux", "GNOME Wayland"],
    description:
      "Lightweight resident clipboard history manager that automatically captures copied text and screenshots. Backed by local SQLite persistence with deduplication, pinning, instant search, Ctrl+1~9 quick recall, native Win11 global hotkey (Ctrl+Alt+V), and GNOME Wayland live bridge.",
    highlights: [
      "Dual text + screenshot capture (lossless local PNG cache, thumbnail list & full-size lightbox preview)",
      "Local SQLite persistence with automatic deduplication, copy counters, pin protection & live search",
      "Minimizes cleanly to system tray on close; supports Ctrl+1~9 instant write-back with anti-loop guard",
      "Native Win11 global hotkey (Ctrl+Alt+V) + GNOME Shell 45–48 Wayland live clipboard bridge extension",
    ],
    downloads: [
      "Download Windows 11 Portable (.exe)",
      "Download Linux Release (.tar.gz)",
      "GitHub Repository / Source",
    ],
    downloadNotes: [
      "Standalone portable CopyRemember-Win11-x64.exe (no Python required)",
      "Includes binary, GNOME Wayland bridge extension & setup script",
      "Full Python + PyQt5 source code and build scripts",
    ],
    installGuide: [
      "Windows 11: Download and run CopyRemember-Win11-x64.exe directly (global summon hotkey: Ctrl+Alt+V).",
      "Linux (Ubuntu / GNOME): Extract CopyRemember-Linux-x64.tar.gz and run ./CopyRemember; for GNOME Wayland live tracking run ./scripts/install_gnome_bridge.sh and re-login once.",
      "Clicking close minimizes to the tray to keep recording; press Ctrl+Q or right-click tray icon to quit.",
    ],
  },
  "paper-translation": {
    iconText: "P",
    subtitle: "Bilingual Paper Reading & Translation Studio · Dual-Column Layout · Local LLM/API · PDF Export",
    category: "ACADEMIC PAPERS",
    platforms: ["Windows 11", "Linux", "Local Browser"],
    description:
      "Side-by-side bilingual academic paper reader, full-document translator, and structured note studio. Single-binary local server preserving dual-column PDF layout, figures, and equations; supports EN/DE/RU/JA → ZH translation, local Qwen2.5 refinement, OpenAI/DeepL APIs, offline diagram OCR, KaTeX LaTeX notes, and translated PDF export.",
    highlights: [
      "Zero-install single binary launching local studio (127.0.0.1:4175) — no Electron, Node.js, or Go runtime required",
      "Preserves original dual-column PDF layout, charts & equations, skips references, and exports translated PDFs",
      "Supports EN/DE/RU/JA translation, synchronized highlight sync, local Qwen2.5 refinement & OpenAI / DeepL APIs",
      "Region-select offline OCR for diagrams/flowcharts, 5-dimension paper notes & KaTeX LaTeX equation rendering",
    ],
    downloads: [
      "Download Windows 11 Light (.exe · 11MB)",
      "Download Linux Browser Edition (.tar.gz · 4.3MB)",
      "Download Windows 11 Archive (.zip)",
      "GitHub Repository / Source",
    ],
    downloadNotes: [
      "Double-click to launch local server — zero install, zero dependencies",
      "Extract and run ./PaperReadingStudio-Linux-x64",
      "Zipped distribution for corporate networks that block raw .exe downloads",
      "Node.js + Go source code and optional offline OCR setup scripts",
    ],
    installGuide: [
      "Windows 11: Double-click PaperReadingStudio-Light-Windows11-x64.exe to launch local server and auto-open http://127.0.0.1:4175/.",
      "Linux: Extract PaperReadingStudio-Linux-x64.tar.gz, run ./PaperReadingStudio-Linux-x64, and visit http://127.0.0.1:4175/.",
      "Optional offline diagram OCR: run sh local-model/install-ocr-linux.sh (Linux) or local-model/install-ocr-windows.cmd (Windows).",
    ],
  },
  "knowledge-base": {
    iconText: "K",
    subtitle: "KnowFrame Knowledge Base · Problem Notes · Bi-Links · Framework Graph · Win11 / Linux",
    category: "KNOWLEDGE BASE",
    platforms: ["Windows 11", "Linux", "Web / SQLite"],
    description:
      "Local-first Windows 11 Fluent Design (Mica + Light/Dark) personal knowledge base and framework builder (KnowFrame). Natively supports structured problem & solution notes with self-test folding, Markdown/LaTeX concept cards, one-click folder framework synthesis, Ctrl+V screenshot paste, [[bi-directional links]] & backlinks, daily study streaks, and interactive knowledge graphs stored in local SQLite.",
    highlights: [
      "Three native note modes: Problem & Solution (with self-test collapse & mastery status), Concept Cards (Markdown + Highlight + LaTeX), and one-click Folder Framework Synthesis",
      "[[Bi-directional link]] autocomplete, instant card creation on unresolved links, plus synchronized live TOC, outbound links & backlinks sidebar",
      "Direct Ctrl+V screenshot paste saved to local attachments/, paired with a mastery-tracked Framework Tree and interactive Bi-Link Knowledge Graph",
      "100% offline local SQLite (knowledge.db) + Ctrl+K instant full-text search, Obsidian/Typora Markdown tree export & full .zip backup/restore",
    ],
    downloads: [
      "Download Windows 11 Installer (.exe · 75MB)",
      "Download Windows 11 Portable (.exe)",
      "Download Linux AppImage (.AppImage · 102MB)",
      "GitHub Repository / Source",
    ],
    downloadNotes: [
      "Standard NSIS installer with desktop & Start Menu shortcuts",
      "Zero-install single-file portable binary (portable .zip also in Releases)",
      "Run chmod +x to launch on major Linux distributions",
      "Full Electron + Vite + React + SQLite WASM project",
    ],
    installGuide: [
      "Windows 11: Run KnowFrame-1.0.0-win11-x64-setup.exe to install, or launch portable.exe / unzip KnowFrame-1.0.0-win11-x64.zip with zero installation.",
      "Linux: Download KnowFrame-1.0.0-linux-x64.AppImage, run chmod +x KnowFrame-1.0.0-linux-x64.AppImage && ./KnowFrame-1.0.0-linux-x64.AppImage.",
      "Web / Source: Clone the repo and run npm install && npm run dev:web for offline SQLite WASM browser mode.",
    ],
  },
  "project-management": {
    iconText: "F",
    subtitle: "Folio · Cross-Industry Project & File Archiving · 14+ Templates · SHA-256 Sealed Archive",
    category: "PROJECT ARCHIVE",
    platforms: ["Android", "Windows 11", "Linux"],
    description:
      "Folio is a minimalist cross-industry project management and file archiving suite built natively with Flutter for Android, Windows 11, and Linux. Ships with 14+ industry templates, unified or bind-in-place filesystem management, milestone timelines & cross-project Gantt overview, read-only SHA-256 verified archival manifests, and plain-text .folio/project.json metadata ready for Syncthing / NAS sync.",
    highlights: [
      "14+ ready-to-use industry templates (Engineering, Research, Finance, Medical, Legal, Writing, Game Dev) with preset folder trees, custom fields & closure checklists",
      "Dual real-filesystem modes: auto-structured unified workspace or bind existing large directories in place without moving files, with status tags & previews",
      "End-to-end project planning: deliverables, revision logs, nested milestone subtasks & cross-project global Gantt deadline alerts",
      "Read-only archival sealing with automatic SHA-256 checksums, ARCHIVE_MANIFEST export & one-click portable .zip bundles synced cleanly across 3 platforms",
    ],
    downloads: [
      "Download Windows 11 (.zip · 12.5MB)",
      "Download Android Release (.apk · 55MB)",
      "Download Linux x64 (.tar.gz · 10.5MB)",
      "GitHub Repository / Flutter Source",
    ],
    downloadNotes: [
      "Native Flutter Windows 11 portable desktop bundle",
      "Signed Android release APK for phones & tablets",
      "Native GTK Linux x64 bundle for Ubuntu / Debian",
      "Complete cross-platform Flutter source & CI workflows",
    ],
    installGuide: [
      "Windows 11: Download and unzip Folio-Windows11-x64.zip, then run folio_pm.exe to set up your project workspace.",
      "Android: Install Folio-Android-release.apk directly; pair with Syncthing / OneDrive to keep project folders seamlessly synced with desktop.",
      "Linux: Extract Folio-Linux-x64.tar.gz and run ./folio_pm to launch the native GTK desktop app.",
    ],
  },
  "try-dress": {
    iconText: "T",
    subtitle: "ATELIER Luxury AI Virtual Try-On · 3D Gaussian Splatting Viewer · 9-Category Layering · Web / PWA",
    category: "AI CREATIVE",
    platforms: ["Windows 11", "Linux", "Web / Mobile PWA"],
    description:
      "Full-stack editorial luxury AI virtual try-on studio (FastAPI + React + 3DGS) featuring frosted glass minimalism for both widescreen desktop and installable mobile PWA. v1.1.0 introduces an interactive 3D Gaussian Splatting viewer, front & side-profile models, 9-category outfit layering, curated quiet-luxury brands with custom SQLite import, and 10 editorial & everyday ambient scenes.",
    highlights: [
      "Front & side-profile portrait archive: upload face, full-body & side reference photos and tune height, bust/waist/hip, shoulders & skin tone",
      "9-category smart layering (tops, bottoms, dresses, outerwear, shoes, hats, hair, eyewear, bags) with curated quiet-luxury brands & custom SQLite catalog",
      "Triple visual modes: 4-lighting Editorial Studio (with compare slider), interactive 3D Gaussian Splatting (3DGS) viewer, and 10 real-world scenes (boutique mall, office, day/night street & home)",
      "Hybrid AI engine: zero-key built-in Atelier renderer works out of the box, with pluggable Gemini Image / OpenAI gpt-image-1 / ComfyUI & graceful fallback",
    ],
    downloads: [
      "Download Web / Mobile PWA Bundle (.zip · 14.7MB)",
      "GitHub Repository / Full-Stack Source",
    ],
    downloadNotes: [
      "Prebuilt v1.1.0 frontend, 3DGS FastAPI backend & one-click launchers (no Node.js needed)",
      "Full FastAPI + Vite + React + 3DGS source repository",
    ],
    installGuide: [
      "Zero-Node Launch: Unzip TryDress-v1.1.0-Web-PWA.zip, run ./start_linux.sh (Linux) or start_win11.bat (Windows 11), and visit http://localhost:8000.",
      "Build from Source: Clone the repo and run npm run install:frontend && npm run build && npm start.",
      "Mobile PWA & Cloud AI: Open your LAN IP:8000 on mobile to add as a PWA app; click AI Engine at top-right to plug in Gemini / OpenAI / ComfyUI keys.",
    ],
  },
};

function localizeTool(tool) {
  if (!tool) return tool;
  if (currentLang !== "en") return tool;
  const en = TOOLS_EN[tool.id];
  const badgeEn = tool.badge === "推荐" ? "FEATURED" : (tool.badge === "旗舰" ? "FLAGSHIP" : tool.badge);
  if (!en) return { ...tool, badge: badgeEn };
  return {
    ...tool,
    iconText: en.iconText || tool.iconText,
    badge: badgeEn,
    subtitle: en.subtitle || tool.subtitle,
    category: en.category || tool.category,
    platforms: en.platforms || tool.platforms,
    description: en.description || tool.description,
    highlights: en.highlights || tool.highlights,
    installGuide: en.installGuide || tool.installGuide,
    downloads: (tool.downloads || []).map((dl, idx) => ({
      ...dl,
      label: (en.downloads && en.downloads[idx]) || dl.label,
      platform: (en.downloadPlatforms && en.downloadPlatforms[idx]) || dl.platform,
      note: (en.downloadNotes && en.downloadNotes[idx]) || "",
    })),
  };
}

/* ==========================================================================
   1. WebGL GPU 3D Gaussian Splatting Engine (32,400 Splats @ 60fps)
   ========================================================================== */
function initSculptureCanvas() {
  const canvas = document.getElementById("sculpture-canvas");
  const morphBtn = document.getElementById("morph-btn");
  const morphStatus = document.getElementById("morph-status");
  if (!canvas) return;

  const gl = canvas.getContext("webgl", { alpha: true, antialias: false, premultipliedAlpha: false });
  if (!gl) {
    if (morphStatus) morphStatus.textContent = "WEBGL UNAVAILABLE";
    return;
  }

  const COUNT = 32400; // 240 x 135 3D Gaussian Splats!
  const PHOTO_RAW = window.SPLAT_PHOTO_SCENES || {};
  const PHOTO_IDS = new Set(Object.keys(PHOTO_RAW));
  const PHOTO_FORMS = Object.entries(PHOTO_RAW).map(([id, obj]) => ({ id, label: obj.label }));

  const PROCEDURAL_FORMS = [
    { id: "RAIN", label: "RAIN · 雨落涟漪" },
    { id: "SOLAR", label: "SOLAR · 太阳系" },
    { id: "ASTROLABE", label: "ASTROLABE · 天体浑天仪" },
    { id: "HOPF", label: "HOPF · 四维霍普夫纤维丛" },
    { id: "LOTUS", label: "LOTUS · 量子星莲" },
    { id: "JELLYFISH", label: "JELLYFISH · 发光水母" },
    { id: "MORPHO", label: "MORPHO · 蓝闪蝶群" },
    { id: "HYPERKNOT", label: "HYPERKNOT · 量子超结" },
    { id: "WATERLINE", label: "WATERLINE · 吃水线" },
    { id: "BRACHIO", label: "BRACHIOSAURUS · 腕龙群" },
    { id: "FRACTAL", label: "FRACTAL · 谢尔宾斯基分形" },
    { id: "LORENZ", label: "LORENZ · 洛伦兹混沌" },
    { id: "GALAXY", label: "MILKY WAY · 银河系" },
    { id: "PILLARS", label: "PILLARS · 创生之柱" },
    { id: "CRAB", label: "NEBULA · 星云" },
  ];

  const ALL_FORMS = [...PHOTO_FORMS, ...PROCEDURAL_FORMS];

  // --- Shaders (True 2D Gaussian Splat Kernel + GPU Morph + 3D Flapping Whale Fins + Rainbow Ripple) ---
  const VS = `
    attribute vec3 aPosA;
    attribute vec3 aPosB;
    attribute vec4 aColA;
    attribute vec4 aColB;
    attribute float aSizeA;
    attribute float aSizeB;
    attribute vec2 aFinA;
    attribute vec2 aFinB;

    uniform float uMorph;
    uniform float uTime;
    uniform float uRotX;
    uniform float uRotY;
    uniform float uAspect;
    uniform float uPointScale;
    uniform float uIsDark;
    uniform vec2 uPointer; // NDC -1..1 (or -9 when offscreen)
    uniform vec2 uOffset;  // Screen offset for Whale S-curve
    uniform float uWhalePitch;
    uniform float uIsWhale;
    uniform float uIsMilkyWay;
    uniform float uNebulaMode; // 1.0 = Pillars, 2.0 = Crab Nebula
    uniform float uIsBrachio;
    uniform float uWasBrachio;
    uniform float uBrachioWalk;
    uniform float uPrevBrachioWalk;
    uniform float uIsWaterline;
    uniform float uWasWaterline;
    uniform float uSolarTime;
    uniform float uPrevSolarTime;
    uniform float uSlotModeA; // 3 = Jellyfish, 4 = Hyperknot, 5 = Morpho, 6 = Astrolabe, 7 = Hopf, 8 = Solar, 9 = Lotus
    uniform float uSlotModeB;

    varying vec4 vColor;
    varying float vEnergy;
    varying float vIsDark;
    varying float vBlur;

    vec3 hsv2rgb(vec3 c) {
      vec4 K = vec4(1.0, 2.0 / 3.0, 1.0 / 3.0, 3.0);
      vec3 p = abs(fract(c.xxx + K.xyz) * 6.0 - K.www);
      return c.z * mix(K.xxx, clamp(p - K.xxx, 0.0, 1.0), c.y);
    }

    vec3 applyBrachioRig(vec3 pIn, vec2 rig, float walkDist, inout vec4 cIn) {
      vec3 p = pIn;
      cIn.rgb = min(cIn.rgb * 1.18, vec3(1.0));
      if (rig.y > 0.001) {
        float cyc = uTime * 0.58 + rig.x;
        float swingX = sin(cyc) * 0.135 + sin(cyc * 2.0) * 0.016;
        float liftY = pow(max(0.0, cos(cyc)), 1.7) * 0.078;
        p.x += walkDist + swingX * rig.y;
        p.y += liftY * rig.y;
      } else if (rig.y < -0.5 && rig.y > -1.5) {
        p.x += walkDist;
        p.y += abs(sin(uTime * 0.58 + rig.x)) * 0.014;
      } else if (rig.y <= -1.5 && rig.y > -3.5) {
        float nf = clamp(-(rig.y + 2.0), 0.0, 1.0);
        float cyc = uTime * 0.58 + rig.x;
        p.x += walkDist;
        p.y += abs(sin(cyc)) * 0.014 + sin(cyc - nf * 1.1) * nf * 0.024;
        p.z += sin(cyc - nf * 0.8) * nf * 0.020;
      } else if (rig.y <= -3.5 && rig.y > -5.5) {
        float tf = clamp(-(rig.y + 4.0), 0.0, 1.0);
        float cyc = uTime * 0.58 + rig.x;
        p.x += walkDist;
        p.y += abs(sin(cyc)) * 0.009 + sin(cyc - tf * 1.6) * tf * 0.020;
        p.z += sin(cyc - tf * 1.8) * tf * 0.034;
      } else if (rig.y <= -5.5) {
        float ph = rig.x;
        p.x += sin(uTime * 0.36 + ph) * 0.16 + uTime * 0.025;
        p.y += cos(uTime * 0.28 + ph * 1.7) * 0.09 + sin(uTime * 0.18 + ph * 0.7) * 0.05;
        p.z += sin(uTime * 0.31 + ph * 2.3) * 0.14;
        cIn.a *= 0.65 + 0.35 * sin(uTime * 0.9 + ph * 3.1);
      }
      // Bake the front-right-above camera angle (-2.42 yaw, -0.34 pitch) directly into the Brachiosaurus slot
      // so morphing into/out of other scenes has ZERO 140-degree global camera snap!
      float byc = cos(-2.42);
      float bys = sin(-2.42);
      vec3 b1 = vec3(p.x * byc - p.z * bys, p.y, p.z * byc + p.x * bys);
      float bxc = cos(-0.34);
      float bxs = sin(-0.34);
      return vec3(b1.x, b1.y * bxc - b1.z * bxs, b1.z * bxc + b1.y * bxs);
    }

    vec3 applyWaterlineRig(vec3 pIn, vec2 rig, inout vec4 cIn, inout float sIn) {
      vec3 p = pIn;
      float role = rig.y;
      float ph = rig.x;
      if (role > 0.5 && role < 1.5) {
        // 1. Living rolling ocean waterline & glass meniscus waves (3-octave Gerstner-like swell)
        float w1 = sin(p.x * 1.9 - uTime * 1.25 + p.z * 1.35) * 0.092;
        float w2 = cos(p.x * 3.9 + uTime * 0.95 - p.z * 2.15 + ph) * 0.032;
        float w3 = sin(p.x * 7.2 - uTime * 1.65 + p.z * 3.6) * 0.012;
        float wave = w1 + w2 + w3;
        p.y += wave;
        p.x += cos(p.x * 1.9 - uTime * 1.25 + p.z * 1.35) * 0.028;
        // Crisp sunlit specular sparkle along wave crests & front meniscus
        float glint = pow(max(0.0, sin(p.x * 3.6 - uTime * 1.75 + p.z * 2.4) * 0.5 + 0.5), 4.5);
        cIn.rgb = min(cIn.rgb + vec3(0.62, 0.96, 1.0) * glint * 0.48, vec3(1.0));
        cIn.a = min(1.0, cIn.a + glint * 0.22);
      } else if (role >= 1.5 && role < 2.5) {
        // 2. High-definition underwater sandy seabed with vivid dancing sunlight caustic web (水底焦散光网)
        float cA = sin(p.x * 5.8 + sin(p.z * 4.6 + uTime * 1.15) * 1.45 + uTime * 0.80);
        float cB = cos(p.z * 5.4 - sin(p.x * 4.2 - uTime * 0.95) * 1.35 - uTime * 0.68);
        float cC = sin((p.x + p.z) * 4.4 - uTime * 0.92);
        float caustic = pow(max(0.0, 1.0 - abs(cA + cB) * 0.64), 3.0) * 0.82 + pow(max(0.0, cC * 0.5 + 0.5), 4.5) * 0.26;
        caustic = clamp(caustic, 0.0, 1.0);
        cIn.rgb = min(cIn.rgb + vec3(0.50, 0.98, 0.96) * caustic * 0.72, vec3(1.0));
        cIn.a = min(1.0, cIn.a + caustic * 0.28);
        sIn *= 1.0 + caustic * 0.24;
      } else if (role >= 2.5 && role < 3.5) {
        // 3. Sparse delicate rising underwater air bubbles wobbling gently up to the waterline
        float rise = fract(ph + uTime * (0.10 + fract(ph * 7.3) * 0.09));
        float surfaceY = -0.04 + (p.x / 2.2) * 0.22 + sin(p.x * 1.9 - uTime * 1.25 + p.z * 1.35) * 0.09;
        p.y = mix(-0.96, surfaceY - 0.02, rise);
        p.x += sin(uTime * 2.1 + ph * 18.0 + rise * 7.0) * 0.028;
        p.z += cos(uTime * 1.8 + ph * 13.0 + rise * 5.5) * 0.022;
        cIn.a *= smoothstep(0.0, 0.14, rise) * smoothstep(1.0, 0.86, rise);
      } else if (role >= 3.5 && role < 4.5) {
        // 4. Sparkling sea-foam spray droplets flung upward when the waterline surges up (浪花飞溅)
        float wPhase = p.x * 1.9 - uTime * 1.25 + p.z * 1.35;
        float waveY = sin(wPhase) * 0.092 + cos(p.x * 3.9 + uTime * 0.95 - p.z * 2.15 + ph) * 0.032;
        // Cycle aligned to the upward-surging front of each wave
        float cyc = fract((-wPhase + 1.15) / 6.283185 + fract(ph * 3.7) * 0.10);
        if (cyc < 0.54) {
          float at = cyc / 0.54;
          float vUp = 0.30 + fract(ph * 13.7) * 0.28;
          float yArc = vUp * at - 0.42 * at * at;
          float xFlick = (fract(ph * 7.1) - 0.32) * 0.24 * at;
          float zFlick = (fract(ph * 11.3) - 0.5) * 0.16 * at;
          p.y += waveY + max(0.0, yArc);
          p.x += xFlick;
          p.z += zFlick;
          float vis = smoothstep(0.0, 0.12, at) * smoothstep(1.0, 0.58, at);
          cIn.a *= vis;
          sIn *= 0.60 + (1.0 - at) * 0.55;
        } else {
          cIn.a = 0.0;
        }
      }
      return p;
    }

    vec3 applyJellyfishRig(vec3 pIn, vec2 rig, inout vec4 cIn, inout float sIn) {
      vec3 p = pIn;
      float ph = rig.x;
      float role = rig.y;
      float pulse = sin(uTime * 1.75);
      float bob = sin(uTime * 1.75 - 0.85) * 0.085;
      if (role >= 0.0 && role <= 1.05) {
        // Pulsing translucent umbrella bell (contracts radially & arches upward on propulsion stroke)
        float rimW = role * role;
        float radialScale = 1.0 - pulse * 0.17 * rimW;
        p.x *= radialScale;
        p.z *= radialScale;
        p.y += bob + pulse * 0.065 * (1.0 - role * 0.5) - rimW * 0.04 * pulse;
        // Bioluminescent pulse traveling from apex to scalloped rim
        float bio = pow(max(0.0, sin(role * 5.2 - uTime * 2.2) * 0.5 + 0.5), 3.6);
        cIn.rgb = min(cIn.rgb + vec3(0.42, 0.92, 1.0) * bio * 0.45, vec3(1.0));
        cIn.a = min(1.0, cIn.a + bio * 0.22);
      } else if (role > 1.05) {
        // Cascading silk-like trailing tentacles & oral arms
        float tLen = role - 1.1; // 0 attached to bell .. 1.5 tip
        float waveA = sin(uTime * 1.75 - tLen * 3.4 + ph);
        float waveB = cos(uTime * 1.45 - tLen * 2.8 + ph * 1.7);
        float amp = tLen * tLen * 0.14;
        p.x += waveA * amp;
        p.z += waveB * amp;
        p.y += bob - pulse * 0.04 * (1.0 - min(1.0, tLen));
        float bio = pow(max(0.0, sin(tLen * 6.0 - uTime * 2.4 + ph) * 0.5 + 0.5), 4.5);
        cIn.rgb = min(cIn.rgb + vec3(0.62, 0.72, 1.0) * bio * 0.42, vec3(1.0));
      } else {
        // Deep-sea ambient bioluminescent plankton drifting softly upward
        p.y += sin(uTime * 0.45 + ph) * 0.14;
        p.x += cos(uTime * 0.35 + ph * 1.9) * 0.10;
        cIn.a *= 0.55 + 0.45 * sin(uTime * 1.1 + ph * 3.1);
      }
      return p;
    }

    vec3 applyHyperknotRig(vec3 pIn, vec2 rig, inout vec4 cIn, inout float sIn) {
      vec3 p = pIn;
      float u = rig.x;
      float layer = rig.y;
      // Subtle harmonic breathing
      float breath = 1.0 + sin(uTime * 1.3 + u * 2.0) * 0.032;
      p *= breath;
      // Racing quantum energy packets gliding smoothly along the braided (3,5) knot
      float photon = pow(max(0.0, sin(u * 3.0 - uTime * 2.35 + layer * 1.4) * 0.5 + 0.5), 5.0);
      vec3 pulseCol = layer < 1.5 ? vec3(0.45, 0.96, 1.0) : vec3(0.76, 0.60, 1.0);
      cIn.rgb = min(cIn.rgb + pulseCol * photon * 0.58, vec3(1.0));
      cIn.a = min(1.0, cIn.a + photon * 0.28);
      sIn *= 1.0 + photon * 0.36;
      return p;
    }

    vec3 applyMorphoRig(vec3 pIn, vec2 rig, inout vec4 cIn, inout float sIn) {
      vec3 p = pIn;
      float ph = rig.x;
      float wv = rig.y;
      if (abs(wv) > 0.001 && abs(wv) < 3.5) {
        // 3D wingbeat pivoting smoothly around each butterfly's own thorax hinge
        float side = wv > 0.0 ? 1.0 : -1.0;
        float span = abs(wv);
        float flap = sin(uTime * 3.4 + ph) * 0.78 + 0.14;
        float lift = -sin(uTime * 3.4 + ph) * 0.052;
        p.x += side * span * (cos(flap) - 1.0);
        p.y += span * sin(flap) + lift;
        // Iridescent Morpho angle-shift shimmer (electric cyan flash as wings catch light)
        float irid = pow(max(0.0, cos(flap - 0.35)), 3.0);
        cIn.rgb = min(cIn.rgb + vec3(0.18, 0.72, 1.0) * irid * 0.36, vec3(1.0));
      } else if (wv <= -4.0) {
        // Drifting wing-scale stardust sparkling in the butterfly wake
        p.y += sin(uTime * 0.65 + ph) * 0.11;
        p.x += cos(uTime * 0.52 + ph * 1.7) * 0.10;
        cIn.a *= 0.5 + 0.5 * sin(uTime * 1.6 + ph * 4.1);
      } else {
        // Butterfly thorax lifts gently in sync with downstroke
        p.y += -sin(uTime * 3.4 + ph) * 0.052;
      }
      return p;
    }

    vec3 rotAxis(vec3 p, vec3 ax, float ang) {
      float c = cos(ang);
      float s = sin(ang);
      return p * c + cross(ax, p) * s + ax * dot(ax, p) * (1.0 - c);
    }

    vec3 applyAstrolabeRig(vec3 pIn, vec2 rig, inout vec4 cIn, inout float sIn) {
      vec3 p = pIn;
      float ph = rig.x;
      float role = rig.y;
      if (role < -0.5) {
        // Ambient celestial constellation stars twinkling around the armillary sphere
        p = rotAxis(p, vec3(0.0, 1.0, 0.0), uTime * 0.08);
        float tw = pow(sin(uTime * 1.3 + ph * 6.0) * 0.5 + 0.5, 4.0);
        cIn.a *= 0.45 + 0.55 * tw;
        sIn *= 0.85 + tw * 0.45;
        return p;
      } else if (role < 0.5) {
        // Inner crystalline icosahedron core & pulsing sapphire heart
        p *= 1.0 + sin(uTime * 2.1 + ph) * 0.042;
        p = rotAxis(p, normalize(vec3(0.35, 1.0, 0.25)), uTime * 0.58);
        float pulse = pow(sin(uTime * 2.2) * 0.5 + 0.5, 3.0);
        cIn.rgb = min(cIn.rgb + vec3(0.45, 0.94, 1.0) * pulse * 0.34, vec3(1.0));
        return p;
      } else if (role < 1.5) {
        // Ring 1: Inner Precision Meridian Ring spinning in-plane + gyroscopic precession
        p = rotAxis(p, vec3(0.0, 0.0, 1.0), uTime * 0.62);
        p = rotAxis(p, normalize(vec3(0.24, 1.0, 0.16)), uTime * 0.32);
      } else if (role < 2.5) {
        // Ring 2: Wide Tilted Ecliptic Zodiac Band spinning along its 23.5-deg normal
        p = rotAxis(p, vec3(0.0, 0.91712, 0.39861), -uTime * 0.40);
        p = rotAxis(p, vec3(0.0, 1.0, 0.0), uTime * 0.14);
      } else if (role < 3.5) {
        // Ring 3: Orthogonal Armillary Ring spinning on its tilted normal + counter precession
        p = rotAxis(p, vec3(0.85252, 0.52269, 0.0), uTime * 0.35);
        p = rotAxis(p, vec3(0.0, 1.0, 0.0), -uTime * 0.20);
      } else if (role < 4.5) {
        // Ring 4: Sweeping Astrolabe Rete & Star-Daggers rotating in tilted celestial plane
        p = rotAxis(p, vec3(0.0, 0.88699, -0.46178), -uTime * 0.28);
      } else {
        // Ring 5: Grand Outer Horizon Compass Halo rotating serenely
        p = rotAxis(p, vec3(0.0, 1.0, 0.0), uTime * 0.15);
      }
      // Harmonic light-glint gliding smoothly along engraved degree ticks & zodiac medallions
      float glint = pow(max(0.0, sin(ph * 2.0 - uTime * 2.1 + role * 1.45) * 0.5 + 0.5), 5.5);
      cIn.rgb = min(cIn.rgb + vec3(0.55, 0.90, 1.0) * glint * 0.48, vec3(1.0));
      cIn.a = min(1.0, cIn.a + glint * 0.22);
      sIn *= 1.0 + glint * 0.28;
      return p;
    }

    vec3 applyHopfRig(vec3 pIn, vec2 rig, inout vec4 cIn, inout float sIn) {
      float ph = rig.x;
      float shell = rig.y;
      if (shell < -0.5) {
        vec3 p = pIn;
        p.y += sin(uTime * 0.55 + ph) * 0.09;
        p.x += cos(uTime * 0.45 + ph * 1.6) * 0.09;
        cIn.a *= 0.48 + 0.52 * sin(uTime * 1.4 + ph * 3.5);
        return p;
      }
      // Exact inverse stereographic projection R^3 -> unit 4D hypersphere S^3
      vec3 q = pIn / 0.62;
      float r2 = dot(q, q);
      float inv = 1.0 / (r2 + 1.0);
      vec4 v4 = vec4(2.0 * q * inv, (r2 - 1.0) * inv);

      // True 4D Isoclinic Clifford Flow: particles circulate endlessly along linked Villarceau circles!
      float aFlow = uTime * 0.44;
      float cf = cos(aFlow);
      float sf = sin(aFlow);
      vec2 xy1 = vec2(v4.x * cf - v4.y * sf, v4.x * sf + v4.y * cf);
      vec2 zw1 = vec2(v4.z * cf - v4.w * sf, v4.z * sf + v4.w * cf);
      v4 = vec4(xy1, zw1);

      // Gentle 4D hypersphere latitude tilt in (y, w) so nested tori breathe inside-out smoothly
      float tilt4 = sin(uTime * 0.34) * 0.18;
      float ct = cos(tilt4);
      float st = sin(tilt4);
      float ny = v4.y * ct - v4.w * st;
      float nw = v4.y * st + v4.w * ct;
      v4.y = ny;
      v4.w = nw;

      // Bounded stereographic projection S^3 -> R^3
      float projD = max(0.36, 1.0 - v4.w);
      vec3 p = (v4.xyz / projD) * 0.62;

      // Racing quantum photon packets gliding along every linked Hopf fiber
      float pulse = pow(max(0.0, sin(ph * 2.0 - uTime * 2.35 + shell * 5.2) * 0.5 + 0.5), 5.2);
      vec3 pCol = mix(vec3(0.42, 0.96, 1.0), vec3(0.86, 0.56, 1.0), clamp(shell, 0.0, 1.0));
      cIn.rgb = min(cIn.rgb + pCol * pulse * 0.55, vec3(1.0));
      cIn.a = min(1.0, cIn.a + pulse * 0.24);
      sIn *= 1.0 + pulse * 0.30;
      return p;
    }

    vec3 solarCamDir(vec3 v) {
      // Ultra-low skimming ecliptic pitch (-13.8 deg) & diagonal cinematic roll (-8.0 deg)
      float cpx = 0.97110;
      float spx = -0.23867;
      float crz = 0.99022;
      float srz = -0.13954;
      vec3 v1 = vec3(v.x, v.y * cpx - v.z * spx, v.z * cpx + v.y * spx);
      return vec3(v1.x * crz - v1.y * srz, v1.x * srz + v1.y * crz, v1.z);
    }

    vec3 applySolarRig(vec3 pIn, vec2 rig, float sTime, inout vec4 cIn, inout float sIn) {
      float bodyId = rig.x;
      float role = rig.y;
      float solarScale = 1.16;
      vec3 camOff = vec3(0.0, 0.69, 3.20);

      // Near-lens scattered blurred starlight bokeh particles floating right in front of the camera lens
      if (bodyId < -3.5) {
        float ph = role * 62.8318;
        float spd = 0.28 + fract(role * 7.13) * 0.34;
        vec3 p = pIn;
        p.x += sin(uTime * spd + ph) * 0.045;
        p.y += cos(uTime * (spd * 0.85) + ph * 1.3) * 0.038;
        float tw = 0.64 + 0.36 * sin(uTime * (0.70 + fract(role * 13.7) * 0.95) + ph * 1.7);
        cIn.a *= tw;
        sIn *= 0.92 + 0.16 * tw;
        return p;
      }

      // Deep background Milky Way cosmic nebula clouds & twinkling stars (already in camera space)
      if (bodyId < -2.5) {
        if (role > 0.5) {
          float tw = pow(max(0.0001, sin(uTime * (0.85 + fract(role * 7.3) * 1.1) + role * 42.0) * 0.5 + 0.5), 5.0);
          cIn.a *= 0.55 + 0.45 * tw;
          sIn *= 0.85 + tw * 0.35;
        } else {
          float nB = 0.84 + 0.16 * sin(uTime * 0.55 + pIn.x * 0.9 + pIn.y * 1.3);
          cIn.a *= nB;
          sIn *= 1.18;
        }
        return pIn;
      }

      // Ecliptic Background Nebulae (role < 0) + 8 Organic Orbital Tracks & Flowing Light Streams (流光, role >= 0)
      if (bodyId < -1.5) {
        float orbRad = length(pIn.xz);
        float orbAng = orbRad > 0.01 ? atan(pIn.z, pIn.x) : 0.0;
        float streamSpd = 0.36 + 0.52 / (0.65 + orbRad * 0.42);
        if (role < 0.0) {
          // Soft translucent cosmic nebula veils nestled along & behind the planetary orbits
          float nDrift = sTime * 0.004;
          float cn = cos(nDrift);
          float sn = sin(nDrift);
          vec3 wPos = vec3(pIn.x * cn - pIn.z * sn, pIn.y, pIn.z * cn + pIn.x * sn);
          float nWave = 0.78 + 0.22 * sin(uTime * 0.62 + orbAng * 2.0 - orbRad * 1.4);
          float nGlow = pow(max(0.0001, sin(orbAng - uTime * (streamSpd * 0.58) + orbRad * 2.4) * 0.5 + 0.5), 4.5);
          cIn.rgb = min(cIn.rgb * (0.94 + 0.18 * nWave) + mix(vec3(0.95, 0.72, 0.52), vec3(0.46, 0.78, 1.0), smoothstep(1.2, 3.8, orbRad)) * nGlow * 0.28, vec3(1.0));
          cIn.a *= nWave * (1.0 + nGlow * 0.38);
          sIn *= 1.48;
          return solarCamDir(wPos * solarScale) + camOff;
        } else if (role >= 0.95) {
          // Dedicated sleek comet-tail flowing light-stream ribbons (游动轨道流光) gliding prograde along orbits
          float sDrift = sTime * (0.16 + 0.26 / (0.55 + orbRad * 0.42));
          float cs = cos(sDrift);
          float ss = sin(sDrift);
          vec3 wPos = vec3(pIn.x * cs - pIn.z * ss, pIn.y, pIn.z * cs + pIn.x * ss);
          float tailT = clamp(role - 1.0, 0.0, 1.0);
          float headPulse = 0.80 + 0.20 * sin(uTime * 2.6 + orbRad * 5.0 - tailT * 4.0);
          float headBoost = exp(-tailT * 5.5);
          cIn.rgb = min(cIn.rgb + vec3(0.32, 0.38, 0.48) * headBoost, vec3(1.0));
          cIn.a *= headPulse;
          sIn *= (1.28 + headBoost * 0.55);
          return solarCamDir(wPos * solarScale) + camOff;
        } else {
          // Multi-scale organic orbital stardust tracks illuminated by travelling Keplerian light pulses (流光波)
          float drift = sTime * (role > 0.55 ? 0.014 : 0.006);
          float cd = cos(drift);
          float sd = sin(drift);
          vec3 wPos = vec3(pIn.x * cd - pIn.z * sd, pIn.y, pIn.z * cd + pIn.x * sd);
          float w1 = sin(orbAng - uTime * streamSpd + orbRad * 3.7) * 0.5 + 0.5;
          float w2 = sin(orbAng * 2.0 - uTime * (streamSpd * 1.38) - orbRad * 2.1) * 0.5 + 0.5;
          float flow = pow(max(0.0001, w1), 6.5) + pow(max(0.0001, w2), 10.5) * 0.70;
          vec3 flowCol = mix(vec3(1.0, 0.90, 0.62), vec3(0.48, 0.86, 1.0), smoothstep(1.3, 3.6, orbRad));
          cIn.rgb = min(cIn.rgb + flowCol * flow * 0.65, vec3(1.0));
          cIn.a = min(1.0, cIn.a + flow * 0.32);
          sIn *= 1.0 + flow * 0.42;
          if (role > 0.55) {
            float spk = pow(max(0.0001, sin(uTime * (1.2 + fract(role * 11.7) * 1.4) + role * 37.0) * 0.5 + 0.5), 4.0);
            cIn.a *= 0.55 + 0.45 * spk;
            sIn *= 0.88 + spk * 0.38;
          }
          sIn *= 1.30;
          return solarCamDir(wPos * solarScale) + camOff;
        }
      }

      // Main Asteroid Belt slowly revolving prograde around the Sun
      if (bodyId < -0.5) {
        float ba = sTime * (0.040 + role * 0.016);
        float cb = cos(ba);
        float sb = sin(ba);
        vec3 wPos = vec3(pIn.x * cb - pIn.z * sb, pIn.y, pIn.z * cb + pIn.x * sb);
        sIn *= 1.32;
        return solarCamDir(wPos * solarScale) + camOff;
      }

      // Compact, Blazing Radiant Sun (small incandescent core + layered HDR bloom aura + shimmering diffraction rays)
      if (bodyId < 0.5) {
        float spin = sTime * 0.04;
        float cs = cos(spin);
        float ss = sin(spin);
        vec3 wPos = vec3(pIn.x * cs - pIn.z * ss, pIn.y, pIn.z * cs + pIn.x * ss);
        if (role < 0.5) {
          // Compact jewel-like white-hot solar photosphere core
          float coreBreath = 0.96 + 0.04 * sin(uTime * 2.1);
          cIn.rgb = min(cIn.rgb * 1.18, vec3(1.0));
          sIn *= 0.88 * coreBreath;
        } else if (role < 1.5) {
          // Volumetric inner & outer HDR luminous bloom aura
          float pulse = 1.0 + sin(uTime * 1.45 + role * 5.0) * 0.055;
          wPos *= pulse;
          cIn.a *= 0.86 + 0.14 * sin(uTime * 1.85 + role * 6.5);
          sIn *= 1.58 * pulse;
        } else {
          // Shimmering needle-fine starburst diffraction spikes
          float flare = 0.78 + 0.22 * sin(uTime * 2.3 - (role - 1.5) * 6.5);
          wPos *= 0.97 + 0.05 * flare;
          cIn.a *= flare;
          sIn *= 1.04;
        }
        return solarCamDir(wPos * solarScale) + camOff;
      }

      // 8 Planets table: (orbitR, phi0, wOrbit [prograde], wSpin [gentle axial], tiltZ, planetR)
      float orbitR = 0.56;
      float phi0 = 5.50;
      float wOrbit = 0.15;
      float wSpin = 0.08;
      float tiltZ = 0.03;
      float planetR = 0.048;
      if (bodyId < 1.5) {
        // 1. Mercury
        orbitR = 0.56; phi0 = 5.50; wOrbit = 0.15; wSpin = 0.08; tiltZ = 0.03; planetR = 0.048;
      } else if (bodyId < 2.5) {
        // 2. Venus (slow retrograde rotation)
        orbitR = 0.94; phi0 = 0.52; wOrbit = 0.105; wSpin = -0.055; tiltZ = 0.05; planetR = 0.082;
      } else if (bodyId < 3.5) {
        // 3. Earth
        orbitR = 1.34; phi0 = 3.45; wOrbit = 0.075; wSpin = 0.16; tiltZ = 0.41; planetR = 0.100;
      } else if (bodyId < 4.5) {
        // 4. Mars
        orbitR = 1.74; phi0 = 2.38; wOrbit = 0.055; wSpin = 0.15; tiltZ = 0.44; planetR = 0.075;
      } else if (bodyId < 5.5) {
        // 5. Jupiter
        orbitR = 2.58; phi0 = 5.52; wOrbit = 0.026; wSpin = 0.20; tiltZ = 0.06; planetR = 0.305;
      } else if (bodyId < 6.5) {
        // 6. Saturn
        orbitR = 3.24; phi0 = 2.45; wOrbit = 0.018; wSpin = 0.18; tiltZ = 0.22; planetR = 0.300;
      } else if (bodyId < 7.5) {
        // 7. Uranus (~97.8 deg sideways axial tilt -> iconic vertical rings!)
        orbitR = 3.78; phi0 = 3.20; wOrbit = 0.012; wSpin = -0.13; tiltZ = 1.70; planetR = 0.210;
      } else {
        // 8. Close-up Hero Neptune towering right in front of the wide-angle lens (~81% globe visible!)
        orbitR = 4.12; phi0 = 4.62; wOrbit = 0.0055; wSpin = 0.125; tiltZ = 0.36; planetR = 0.390;
      }

      float orbAng = phi0 + sTime * wOrbit;
      vec3 center = vec3(cos(orbAng) * orbitR, 0.0, sin(orbAng) * orbitR);
      vec3 sunDirW = normalize(-center);
      vec3 sunDirC = normalize(solarCamDir(sunDirW));

      vec3 pLoc = pIn;
      if (role < 0.5) {
        // Planet globe: gentle self-rotation around polar Y axis, then tilt by axial obliquity
        float sp = sTime * wSpin;
        float csp = cos(sp);
        float ssp = sin(sp);
        pLoc = vec3(pLoc.x * csp - pLoc.z * ssp, pLoc.y, pLoc.z * csp + pLoc.x * ssp);
        float ct = cos(tiltZ);
        float st = sin(tiltZ);
        pLoc = vec3(pLoc.x * ct - pLoc.y * st, pLoc.x * st + pLoc.y * ct, pLoc.z);

        vec3 camPos = solarCamDir((center + pLoc) * solarScale) + camOff;
        vec3 cNorm = normalize(solarCamDir(normalize(pLoc)));
        vec3 viewDir = normalize(vec3(0.0, 0.0, -2.55) - camPos);
        float facing = dot(cNorm, viewDir);

        // Smooth GPU front-hemisphere culling so globes read solid & crisp without back-side bleed
        cIn.a *= smoothstep(-0.10, 0.15, facing);

        // Real-time directional sunlight terminator + atmospheric limb rim glow
        // Foreground close-up Neptune gets cinematic upper-right sunlit key + dramatic twilight crescent
        vec3 sunDirLit = bodyId > 7.5
          ? normalize(sunDirC + vec3(0.28, 0.16, -1.08))
          : normalize(sunDirC + vec3(0.0, 0.0, -0.44));
        float ndotl = dot(cNorm, sunDirLit);
        float lit = mix(0.16, 1.18, smoothstep(-0.62, 0.48, ndotl));
        float rim = pow(max(0.0001, 1.0 - clamp(facing, 0.0, 1.0)), 2.5) * smoothstep(-0.12, 0.58, ndotl);
        vec3 atmCol = bodyId > 7.5
          ? vec3(0.32, 0.66, 1.0)
          : (bodyId > 2.5 && bodyId < 3.5)
            ? vec3(0.36, 0.76, 1.0)
            : vec3(0.95, 0.86, 0.70);
        float atmStr = bodyId > 7.5 ? 0.56 : (bodyId > 2.5 && bodyId < 3.5) ? 0.42 : 0.16;
        cIn.rgb = min(cIn.rgb * lit + atmCol * rim * atmStr, vec3(1.0));
        sIn *= bodyId > 7.5 ? 1.18 : 1.38;
        return camPos;
      } else if (role < 1.5) {
        // Planetary Ring (Saturn multi-band Cassini rings / Uranus vertical rings)
        float rsp = sTime * wSpin * 0.25;
        float cr = cos(rsp);
        float sr = sin(rsp);
        pLoc = vec3(pLoc.x * cr - pLoc.z * sr, pLoc.y, pLoc.z * cr + pLoc.x * sr);
        float ct = cos(tiltZ);
        float st = sin(tiltZ);
        pLoc = vec3(pLoc.x * ct - pLoc.y * st, pLoc.x * st + pLoc.y * ct, pLoc.z);

        // True ray-sphere occlusion: hide back arc behind the planet globe cleanly!
        vec3 cLoc = solarCamDir(pLoc * solarScale);
        if (cLoc.z > 0.0) {
          float r2d = length(cLoc.xy);
          float scaledR = planetR * solarScale;
          cIn.a *= smoothstep(scaledR * 0.91, scaledR * 1.03, r2d);
        }
        // Subtle shadow cast by planet on the anti-solar side of its rings
        float antiSun = dot(normalize(pLoc), -sunDirW);
        float ringShadow = 1.0 - smoothstep(0.68, 0.94, antiSun) * 0.58;
        cIn.rgb *= ringShadow;
        sIn *= 1.38;
        return solarCamDir((center + pLoc) * solarScale) + camOff;
      } else {
        // Orbiting Moons (Triton around Neptune, Moon around Earth, Galilean moons around Jupiter)
        float mAng = sTime * (bodyId > 7.5 ? 0.065 : bodyId > 4.5 ? 0.20 : 0.28);
        float cm = cos(mAng);
        float sm = sin(mAng);
        pLoc = vec3(pLoc.x * cm - pLoc.z * sm, pLoc.y, pLoc.z * cm + pLoc.x * sm);
        sIn *= bodyId > 7.5 ? 1.18 : 1.35;
        return solarCamDir((center + pLoc) * solarScale) + camOff;
      }
    }

    vec3 applyLotusRig(vec3 pIn, vec2 rig, inout vec4 cIn, inout float sIn) {
      vec3 p = pIn;
      float ph = rig.x;
      float role = rig.y;
      if (role < -0.5) {
        // Ascending spiral starlight pollen spores rising gracefully from lotus heart
        float rise = fract(ph + uTime * 0.11);
        float ang = ph * 6.28318 + uTime * 0.55 + rise * 2.5;
        float rad = 0.10 + rise * 0.54;
        p.x = cos(ang) * rad;
        p.z = sin(ang) * rad;
        p.y = -0.10 + rise * 1.42;
        cIn.a *= smoothstep(0.0, 0.16, rise) * smoothstep(1.0, 0.72, rise);
      } else if (role < 5.0) {
        // 62 individually hinged Fibonacci 3D petals breathing & blooming in a concentric wave!
        float tier = floor(role);
        float uFrac = fract(role);
        float ct = cos(ph);
        float st = sin(ph);
        float rHoriz = p.x * ct + p.z * st;
        float rTan = -p.x * st + p.z * ct;
        float baseR = 0.08 + tier * 0.045;
        float baseY = -0.18;
        float dr = rHoriz - baseR;
        float dy = p.y - baseY;
        float ba = sin(uTime * 0.78 - tier * 0.48) * (0.14 + tier * 0.022);
        float cb = cos(ba);
        float sb = sin(ba);
        float ndr = dr * cb + dy * sb;
        float ndy = -dr * sb + dy * cb;
        float nr = baseR + ndr;
        p.x = nr * ct - rTan * st;
        p.z = nr * st + rTan * ct;
        p.y = baseY + ndy + sin(uTime * 0.78) * 0.035;
        float veinGlow = pow(max(0.0, sin(uFrac * 5.2 - uTime * 1.85 + tier * 0.65) * 0.5 + 0.5), 4.5);
        cIn.rgb = min(cIn.rgb + vec3(0.46, 0.92, 1.0) * veinGlow * 0.40, vec3(1.0));
        cIn.a = min(1.0, cIn.a + veinGlow * 0.20);
      } else if (role < 6.0) {
        // Luminous stamen crown & floating crystalline jewel core
        p.y += sin(uTime * 0.78) * 0.035 + sin(uTime * 2.2 + ph) * 0.014;
        float glow = pow(sin(uTime * 2.0 + ph * 2.0) * 0.5 + 0.5, 3.0);
        cIn.rgb = min(cIn.rgb + vec3(0.52, 0.96, 1.0) * glow * 0.35, vec3(1.0));
        sIn *= 1.0 + glow * 0.25;
      } else {
        // Cymatic Chladni resonance mandala rippling radially beneath the crystal lotus
        float r = length(p.xz);
        p.y += sin(r * 9.5 - uTime * 2.15) * 0.022;
        float crest = pow(max(0.0, sin(r * 7.5 - uTime * 2.15) * 0.5 + 0.5), 4.0);
        cIn.rgb = min(cIn.rgb + vec3(0.44, 0.84, 1.0) * crest * 0.44, vec3(1.0));
        cIn.a = min(1.0, cIn.a + crest * 0.22);
      }
      return p;
    }

    vec3 rainCamPos(vec3 wPos) {
      // Low wide-angle camera skimming just above rain-slicked wet ground (-16.6 deg pitch)
      float cpx = 0.95824;
      float spx = -0.28595;
      vec3 v = vec3(wPos.x, wPos.y * cpx - wPos.z * spx, wPos.z * cpx + wPos.y * spx);
      return v + vec3(0.0, -0.52, 0.35);
    }

    void accumGroundRipple(vec2 pXZ, vec2 cPos, float sSeed, float sScale, inout float hitSum, inout vec3 colSum) {
      float per = 2.35 + fract(sSeed * 17.31) * 1.25;
      float ph = sSeed * 37.9 + fract(sSeed * 91.7) * 5.3;
      float dt = mod(uTime + ph, per) - 0.52;
      if (dt <= 0.0 || dt > 1.92) return;
      float d = length(pXZ - cPos);
      float maxL0 = max(0.45, per - 0.56);
      float l0 = min(maxL0, 1.88);
      float l1 = min(max(0.45, maxL0 - 0.14), 1.75);
      float l2 = min(max(0.45, maxL0 - 0.28), 1.62);
      float h = 0.0;
      if (dt < l0) {
        float r0 = (0.032 + dt * 0.74) * sScale;
        float dd = (d - r0) / 0.145;
        float f0 = smoothstep(0.0, 0.05, dt) * smoothstep(l0, l0 * 0.22, dt);
        h = max(h, exp(-dd * dd) * f0);
      }
      float dt1 = dt - 0.14;
      if (dt1 > 0.0 && dt1 < l1) {
        float r1 = (0.032 + dt1 * 0.67) * sScale;
        float dd = (d - r1) / 0.125;
        float f1 = smoothstep(0.0, 0.05, dt1) * smoothstep(l1, l1 * 0.22, dt1);
        h = max(h, exp(-dd * dd) * f1 * 0.88);
      }
      float dt2 = dt - 0.28;
      if (dt2 > 0.0 && dt2 < l2) {
        float r2 = (0.032 + dt2 * 0.60) * sScale;
        float dd = (d - r2) / 0.110;
        float f2 = smoothstep(0.0, 0.05, dt2) * smoothstep(l2, l2 * 0.22, dt2);
        h = max(h, exp(-dd * dd) * f2 * 0.76);
      }
      if (h > 0.02) {
        float hue = fract(sSeed * 11.7 + pXZ.x * 0.28 - pXZ.y * 0.24 + d * 0.55 - uTime * 0.26);
        vec3 prismCol = hsv2rgb(vec3(hue, 0.78, 1.0));
        hitSum += h;
        colSum += prismCol * h;
      }
    }

    void evalGroundGlow(vec2 pXZ, out float hitSum, out vec3 colSum) {
      hitSum = 0.0;
      colSum = vec3(0.0);
      accumGroundRipple(pXZ, vec2(-1.18, -1.10), 0.00841, 1.310, hitSum, colSum);
      accumGroundRipple(pXZ, vec2(-0.44, -0.98), 0.03114, 1.350, hitSum, colSum);
      accumGroundRipple(pXZ, vec2( 0.36, -1.06), 0.05386, 1.330, hitSum, colSum);
      accumGroundRipple(pXZ, vec2( 1.10, -0.88), 0.07659, 1.280, hitSum, colSum);
      accumGroundRipple(pXZ, vec2(-1.68, -0.52), 0.09932, 1.230, hitSum, colSum);
      accumGroundRipple(pXZ, vec2(-0.78, -0.44), 0.12205, 1.290, hitSum, colSum);
      accumGroundRipple(pXZ, vec2( 0.08, -0.36), 0.14477, 1.310, hitSum, colSum);
      accumGroundRipple(pXZ, vec2( 0.88, -0.46), 0.16750, 1.270, hitSum, colSum);
      accumGroundRipple(pXZ, vec2( 1.62, -0.50), 0.19023, 1.210, hitSum, colSum);
      accumGroundRipple(pXZ, vec2(-0.22, -0.05), 0.21295, 1.250, hitSum, colSum);
      accumGroundRipple(pXZ, vec2(-1.45,  0.42), 0.23568, 1.170, hitSum, colSum);
      accumGroundRipple(pXZ, vec2( 0.85,  0.35), 0.25841, 1.190, hitSum, colSum);
      accumGroundRipple(pXZ, vec2(-0.55,  0.92), 0.28114, 1.130, hitSum, colSum);
      accumGroundRipple(pXZ, vec2( 1.55,  0.85), 0.30386, 1.110, hitSum, colSum);
    }

    // Exact symmetric closed-form crossing solver: ripples flare into radiant light at exact collision, then cleanly vanish!
    void solveRippleCycle(
      vec2 selfCenter, vec2 dir, float a0, float vA, float rtA, float selfSeed,
      vec2 cPos, float bScale, float sSeed, float rtB, float lifeB, float spdB,
      inout float flashSum, inout vec3 colSum, inout float vanishMax
    ) {
      float deltaT = rtB - rtA;
      float tStart = max(0.0, -deltaT);
      float vB = spdB * bScale;
      float aS = a0 + vA * tStart;
      float bS = (0.032 + (tStart + deltaT) * spdB) * bScale;
      vec2 vs = (selfCenter - cPos) + dir * aS;
      float Cq = dot(vs, vs) - bS * bS;
      if (Cq <= 0.0) return; // Neighbor ring already engulfed this ray before both rings existed
      float Bq = 2.0 * (dot(vs, dir) * vA - bS * vB);
      float Aq = vA * vA - vB * vB;
      float disc = Bq * Bq - 4.0 * Aq * Cq;
      if (disc < 0.0) return;
      float sq = sqrt(max(0.0, disc));
      float uHit = -1.0;
      if (Bq < 0.0) {
        uHit = (-2.0 * Cq) / min(-0.0001, Bq - sq);
      } else if (Aq < -0.0001) {
        uHit = (-Bq - sq) / (2.0 * Aq);
      }
      if (uHit <= 0.0) return;
      float tHit = tStart + uHit;
      float rtBHit = tHit + deltaT;
      if (rtBHit <= 0.0 || rtBHit >= lifeB) return;

      float bAliveHit = smoothstep(0.0, 0.05, rtBHit) * smoothstep(lifeB, lifeB * 0.65, rtBHit);
      float tau = rtA - tHit; // Exact seconds elapsed since the two visible wavefronts collided!
      float td = (tau - 0.025) / 0.095;
      float fl = exp(-td * td) * bAliveHit * smoothstep(-0.04, 0.02, rtB);
      float vn = smoothstep(0.08, 0.30, tau) * bAliveHit;

      if (fl > 0.01) {
        vec2 hitXZ = selfCenter + dir * (a0 + vA * tHit);
        float kA = min(selfSeed, sSeed);
        float kB = max(selfSeed, sSeed);
        float hue = fract(kA * 6.3 + kB * 11.7 + hitXZ.x * 0.30 - hitXZ.y * 0.26 - uTime * 0.24);
        vec3 prismCol = hsv2rgb(vec3(hue, 0.72, 1.0));
        flashSum += fl;
        colSum += prismCol * fl;
      }
      vanishMax = max(vanishMax, vn);
    }

    void accumRippleCollision(
      vec2 selfCenter, vec2 dir, float a0, float vA, float rtA, float ringIdx, float selfSeed,
      vec2 cPos, float sSeed, float bScale,
      inout float flashSum, inout vec3 colSum, inout float vanishMax
    ) {
      if (abs(sSeed - selfSeed) < 0.004) return;
      float per = 2.35 + fract(sSeed * 17.31) * 1.25;
      float ph = sSeed * 37.9 + fract(sSeed * 91.7) * 5.3;
      float bDelay = ringIdx * 0.14;
      float spdB = 0.74 - ringIdx * 0.07;
      float maxLB = max(0.45, per - 0.56 - bDelay);
      float lifeB = min(maxLB, 1.88 - ringIdx * 0.13);
      float rtB0 = mod(uTime + ph, per) - 0.52 - bDelay;
      // Check both current & previous cycle so vanished arcs stay continuously extinguished with zero pop-back!
      solveRippleCycle(selfCenter, dir, a0, vA, rtA, selfSeed, cPos, bScale, sSeed, rtB0, lifeB, spdB, flashSum, colSum, vanishMax);
      solveRippleCycle(selfCenter, dir, a0, vA, rtA, selfSeed, cPos, bScale, sSeed, rtB0 + per, lifeB, spdB, flashSum, colSum, vanishMax);
    }

    void evalRippleCollision(
      vec2 selfCenter, vec2 dir, float a0, float vA, float rtA, float ringIdx, float selfSeed,
      out float flashSum, out vec3 colSum, out float vanishMax
    ) {
      flashSum = 0.0;
      colSum = vec3(0.0);
      vanishMax = 0.0;
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2(-1.18, -1.10), 0.00841, 1.310, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2(-0.44, -0.98), 0.03114, 1.350, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2( 0.36, -1.06), 0.05386, 1.330, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2( 1.10, -0.88), 0.07659, 1.280, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2(-1.68, -0.52), 0.09932, 1.230, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2(-0.78, -0.44), 0.12205, 1.290, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2( 0.08, -0.36), 0.14477, 1.310, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2( 0.88, -0.46), 0.16750, 1.270, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2( 1.62, -0.50), 0.19023, 1.210, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2(-0.22, -0.05), 0.21295, 1.250, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2(-1.45,  0.42), 0.23568, 1.170, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2( 0.85,  0.35), 0.25841, 1.190, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2(-0.55,  0.92), 0.28114, 1.130, flashSum, colSum, vanishMax);
      accumRippleCollision(selfCenter, dir, a0, vA, rtA, ringIdx, selfSeed, vec2( 1.55,  0.85), 0.30386, 1.110, flashSum, colSum, vanishMax);
    }

    vec3 applyRainGroundRig(vec3 pIn, vec2 rig, inout vec4 cIn, inout float sIn) {
      float rx = rig.x;
      float ry = rig.y;

      // 1. Soft shallow-DOF rainy-night horizon bokeh & inverted wet-puddle reflections (already in camera space, vBlur = 1.0)
      if (rx < -2.5) {
        vec3 p = pIn;
        float ph = ry * 62.8318;
        p.x += sin(uTime * 0.26 + ph) * 0.04;
        p.y += cos(uTime * 0.22 + ph * 1.4) * 0.025;
        float shimmer = 0.82 + 0.18 * sin(uTime * (0.9 + fract(ry * 7.3) * 1.4) + ph);
        cIn.a *= shimmer;
        return p;
      }

      // 2. Glistening rain-slicked ground surface + brief radiant puddle reflection directly beneath active ripple intersections!
      if (rx < -1.5) {
        float wRipple = sin(pIn.x * 4.2 + uTime * 2.1 + ry * 12.0) * cos(pIn.z * 3.6 - uTime * 1.7 + ry * 9.0);
        vec3 wPos = vec3(pIn.x, wRipple * 0.005, pIn.z);
        float glint = pow(max(0.0001, wRipple * 0.5 + 0.5), 4.0);
        cIn.rgb = min(cIn.rgb + vec3(0.12, 0.16, 0.22) * glint, vec3(1.0));
        float gHit;
        vec3 gColSum;
        evalGroundGlow(wPos.xz, gHit, gColSum);
        float gGlow = smoothstep(0.95, 1.58, gHit);
        if (gGlow > 0.01) {
          vec3 gCol = mix(gColSum / max(0.01, gHit), vec3(1.0, 0.99, 0.96), gGlow * 0.45);
          cIn.rgb = mix(cIn.rgb, gCol, gGlow * 0.84);
          cIn.a = min(1.0, cIn.a + gGlow * 0.30);
          sIn *= 1.0 + gGlow * 0.36;
        }
        return rainCamPos(wPos);
      }

      // 3. Continuous multi-depth diagonal falling rain streaks sweeping through the rainy air
      if (rx < -0.5) {
        float spd = 0.78 + fract(ry * 13.7) * 0.62;
        float fall = fract(ry + uTime * spd);
        float dropH = 3.65 - fall * 3.85 + pIn.y;
        float slantX = (fall - 0.5) * -0.42;
        vec3 wPos = vec3(pIn.x + slantX, dropH, pIn.z);
        float fade = smoothstep(0.0, 0.09, fall) * smoothstep(0.0, 0.22, dropH);
        cIn.a *= fade;
        return rainCamPos(wPos);
      }

      // Shared deterministic impact clock per puddle site (siteSeed = ry -> exact sync across drop, crown, jet, spray & 3-4 ripples!)
      float period = 2.35 + fract(ry * 17.31) * 1.25;
      float phase = ry * 37.9 + fract(ry * 91.7) * 5.3;
      float dt = mod(uTime + phase, period) - 0.52;

      // 4. Prominent Concentric Expanding Elliptical Water Ripples on wet ground (3-4 silky rings per site, rx in [0, 4))
      if (rx < 9.5) {
        float ringIdx = floor(rx);
        float scaleNorm = fract(rx);
        float ringDelay = ringIdx * 0.14;
        float rt = dt - ringDelay;
        float maxLife = max(0.45, period - 0.56 - ringDelay);
        float life = min(maxLife, 1.88 - ringIdx * 0.13);
        if (rt < 0.0 || rt > life) {
          cIn.a = 0.0;
          return rainCamPos(vec3(pIn.x, 0.0, pIn.z));
        }
        float tn = rt / life;
        float siteScale = 0.68 + scaleNorm * 0.72;
        float spdA = 0.74 - ringIdx * 0.07;
        float a0 = 0.032 * siteScale;
        float vA = spdA * siteScale;
        float rad = a0 + rt * vA;
        float ang = pIn.y;
        vec2 dir = vec2(cos(ang), sin(ang));
        float waveY = sin(rt * 17.0) * 0.010 * (1.0 - tn);
        vec3 wPos = vec3(pIn.x + dir.x * rad, waveY, pIn.z + dir.y * rad);
        float fade = smoothstep(0.0, 0.045, tn) * pow(max(0.0001, 1.0 - tn), 1.22);
        float spec = 0.68 + 0.32 * sin(ang * 2.0 + 0.85);
        float birthFlash = exp(-tn * 8.5) * 0.42;
        float ringAtten = 1.0 - ringIdx * 0.17;

        // Exact wave-intersection luminescence -> annihilation: collided arcs flare into bright light, then vanish cleanly!
        float flashSum;
        vec3 colSum;
        float vanishMax;
        evalRippleCollision(pIn.xz, dir, a0, vA, rt, ringIdx, ry, flashSum, colSum, vanishMax);

        float survive = 1.0 - vanishMax;
        if (survive < 0.008) {
          cIn.a = 0.0;
          return rainCamPos(wPos);
        }

        float flash = clamp(flashSum, 0.0, 1.0);
        vec3 prismCol = flashSum > 0.01 ? (colSum / flashSum) : vec3(0.85, 0.94, 1.0);
        vec3 glowCol = mix(prismCol, vec3(1.0, 0.99, 0.96), clamp(flash * 0.68, 0.0, 0.76));

        wPos.y += flash * 0.032 * survive;
        vec3 baseCol = cIn.rgb * (0.64 + 0.20 * spec) + vec3(0.18, 0.24, 0.30) * birthFlash;
        cIn.rgb = mix(baseCol, glowCol, clamp(flash * 1.15, 0.0, 1.0));
        float baseA = cIn.a * fade * (0.68 + 0.26 * spec) * ringAtten + birthFlash * 0.18 * ringAtten;
        cIn.a = min(1.0, baseA + flash * fade * 0.82) * survive;
        sIn *= (1.12 + tn * 0.36) * (1.0 + flash * 1.25) * mix(1.0, 0.44, vanishMax);
        return rainCamPos(wPos);
      }

      // 5. Heavy Glistening Falling Impact Raindrops plunging straight down into exact puddle hit points at dt = 0!
      if (rx < 10.95) {
        if (dt >= 0.0 || dt < -0.50) {
          cIn.a = 0.0;
          return rainCamPos(vec3(pIn.x, 0.0, pIn.z));
        }
        float td = -dt; // 0.50 -> 0.00
        float dropT = pIn.y; // 0 = plump tip, 1 = motion trail tail
        float rScale = 0.55 + fract(rx) * 0.65;
        float yCenter = 1.25 * td + 3.40 * td * td;
        float xCenter = pIn.x - 0.11 * td;
        float trailY = dropT * (0.14 + td * 0.22) * rScale;
        float trailX = dropT * -0.014 * rScale;
        vec3 wPos = vec3(xCenter + trailX, yCenter + trailY, pIn.z);
        cIn.a *= smoothstep(0.50, 0.40, td) * (1.0 - dropT * 0.58);
        sIn *= (1.12 - dropT * 0.45) * rScale;
        return rainCamPos(wPos);
      }

      // 6a. Hollow 3D Scalloped Milk-Crown Water Splash (王冠水花) erupting on impact (11 <= rx < 12)
      if (rx < 11.95) {
        float life = 0.38;
        if (dt < 0.0 || dt > life) {
          cIn.a = 0.0;
          return rainCamPos(vec3(pIn.x, 0.0, pIn.z));
        }
        float tn = dt / life;
        float hFrac = fract(rx);
        float ang = pIn.y;
        float siteScale = 0.65 + fract(ry * 31.3) * 0.65;
        float crownSpike = 1.0 + 0.42 * pow(max(0.0001, sin(ang * 12.0 + ry * 19.0) * 0.5 + 0.5), 1.8);
        float rad = (0.032 + dt * 0.58 * (0.50 + 0.68 * hFrac)) * siteScale;
        float hMax = 0.24 * crownSpike * siteScale;
        float yArch = hFrac * hMax * sin(clamp(tn * 1.12, 0.0, 1.0) * 3.14159);
        float pearlLift = hFrac > 0.80 ? (tn * tn * 0.14 * siteScale * crownSpike) : 0.0;
        vec3 wPos = vec3(pIn.x + cos(ang) * rad, yArch + pearlLift, pIn.z + sin(ang) * rad);
        float fade = smoothstep(0.0, 0.08, tn) * smoothstep(1.0, 0.52, tn);
        cIn.a *= fade;
        sIn *= (0.88 + 0.34 * hFrac) * (1.0 - tn * 0.25);
        return rainCamPos(wPos);
      }

      // 6b. Central Worthington Rebound Water Jet snapping straight up from center of puddle crater (12 <= rx < 13)
      if (rx < 12.95) {
        float jt = dt - 0.11;
        float life = 0.40;
        if (jt < 0.0 || jt > life) {
          cIn.a = 0.0;
          return rainCamPos(vec3(pIn.x, 0.0, pIn.z));
        }
        float tn = jt / life;
        float colFrac = pIn.y; // 0 = base -> 1 = pinched top pearl
        float siteScale = 0.65 + fract(rx) * 0.65;
        float arch = sin(tn * 3.14159);
        float jH = colFrac * 0.29 * siteScale * arch;
        float topPinch = colFrac > 0.78 ? (tn * tn * 0.14 * siteScale) : 0.0;
        float jRad = (1.0 - colFrac * 0.65) * 0.022 * siteScale;
        float jAng = colFrac * 38.0 + ry * 24.0;
        vec3 wPos = vec3(pIn.x + cos(jAng) * jRad, jH + topPinch, pIn.z + sin(jAng) * jRad);
        float fade = smoothstep(0.0, 0.10, tn) * smoothstep(1.0, 0.58, tn);
        cIn.a *= fade;
        sIn *= (0.76 + (colFrac > 0.78 ? 0.55 : 0.0)) * (1.0 - tn * 0.20);
        return rainCamPos(wPos);
      }

      // 6c. Ballistic Sparkling Spray Droplets arcing outward & falling back onto wet ground (13 <= rx < 14)
      float life = 0.74;
      if (dt < 0.0 || dt > life) {
        cIn.a = 0.0;
        return rainCamPos(vec3(pIn.x, 0.0, pIn.z));
      }
      float tn = dt / life;
      float az = pIn.y;
      float h1 = fract(sin(az * 127.1 + ry * 311.7) * 43758.5453);
      float h2 = fract(sin(az * 269.5 + ry * 183.3) * 43758.5453);
      float siteScale = 0.65 + fract(rx) * 0.65;
      float spd = (0.45 + h1 * 1.12) * siteScale;
      float elev = 0.38 + h2 * 0.96;
      vec3 vel = vec3(cos(az) * cos(elev) * spd, sin(elev) * spd * 1.16 + 0.18, sin(az) * cos(elev) * spd);
      vec3 wPos = vec3(pIn.x, 0.0, pIn.z) + vel * dt + vec3(0.0, -2.85 * dt * dt, 0.0);
      float aboveGround = smoothstep(-0.04, 0.02, wPos.y);
      wPos.y = max(0.0, wPos.y);
      float fade = smoothstep(0.0, 0.05, tn) * smoothstep(1.0, 0.58, tn) * aboveGround;
      float glint = 0.76 + 0.24 * sin(uTime * 15.0 + az * 12.0);
      cIn.rgb = min(cIn.rgb * (0.94 + 0.22 * glint), vec3(1.0));
      cIn.a *= fade;
      sIn *= 1.0 - tn * 0.34;
      return rainCamPos(wPos);
    }

    void main() {
      // Smooth cubic morph easing on GPU (apply per-slot rigs strictly BEFORE morph mix!)
      float t = uMorph * uMorph * (3.0 - 2.0 * uMorph);
      vec3 posA = aPosA;
      vec3 posB = aPosB;
      vec4 colA = aColA;
      vec4 colB = aColB;
      float szA = aSizeA;
      float szB = aSizeB;
      if (uWasBrachio > 0.5) {
        posA = applyBrachioRig(posA, aFinA, uPrevBrachioWalk, colA);
      } else if (uWasWaterline > 0.5) {
        posA = applyWaterlineRig(posA, aFinA, colA, szA);
      } else if (uSlotModeA > 2.5 && uSlotModeA < 3.5) {
        posA = applyJellyfishRig(posA, aFinA, colA, szA);
      } else if (uSlotModeA >= 3.5 && uSlotModeA < 4.5) {
        posA = applyHyperknotRig(posA, aFinA, colA, szA);
      } else if (uSlotModeA >= 4.5 && uSlotModeA < 5.5) {
        posA = applyMorphoRig(posA, aFinA, colA, szA);
      } else if (uSlotModeA >= 5.5 && uSlotModeA < 6.5) {
        posA = applyAstrolabeRig(posA, aFinA, colA, szA);
      } else if (uSlotModeA >= 6.5 && uSlotModeA < 7.5) {
        posA = applyHopfRig(posA, aFinA, colA, szA);
      } else if (uSlotModeA >= 7.5 && uSlotModeA < 8.5) {
        posA = applySolarRig(posA, aFinA, uPrevSolarTime, colA, szA);
      } else if (uSlotModeA >= 8.5 && uSlotModeA < 9.5) {
        posA = applyLotusRig(posA, aFinA, colA, szA);
      } else if (uSlotModeA >= 9.5) {
        posA = applyRainGroundRig(posA, aFinA, colA, szA);
      }
      if (uIsBrachio > 0.5) {
        posB = applyBrachioRig(posB, aFinB, uBrachioWalk, colB);
      } else if (uIsWaterline > 0.5) {
        posB = applyWaterlineRig(posB, aFinB, colB, szB);
      } else if (uSlotModeB > 2.5 && uSlotModeB < 3.5) {
        posB = applyJellyfishRig(posB, aFinB, colB, szB);
      } else if (uSlotModeB >= 3.5 && uSlotModeB < 4.5) {
        posB = applyHyperknotRig(posB, aFinB, colB, szB);
      } else if (uSlotModeB >= 4.5 && uSlotModeB < 5.5) {
        posB = applyMorphoRig(posB, aFinB, colB, szB);
      } else if (uSlotModeB >= 5.5 && uSlotModeB < 6.5) {
        posB = applyAstrolabeRig(posB, aFinB, colB, szB);
      } else if (uSlotModeB >= 6.5 && uSlotModeB < 7.5) {
        posB = applyHopfRig(posB, aFinB, colB, szB);
      } else if (uSlotModeB >= 7.5 && uSlotModeB < 8.5) {
        posB = applySolarRig(posB, aFinB, uSolarTime, colB, szB);
      } else if (uSlotModeB >= 8.5 && uSlotModeB < 9.5) {
        posB = applyLotusRig(posB, aFinB, colB, szB);
      } else if (uSlotModeB >= 9.5) {
        posB = applyRainGroundRig(posB, aFinB, colB, szB);
      }
      vec3 pos = mix(posA, posB, t);
      vec4 col = mix(colA, colB, t);
      float sz = mix(szA, szB, t);
      vec2 fin = mix(aFinA, aFinB, t);

      // Living whale 3D flapping pectoral fins + tail-beat + belly bank + S-curve pitch on GPU
      if (uIsWhale > 0.5) {
        if (fin.y > 0.005) {
          float side = fin.x >= 0.0 ? 1.0 : -1.0;
          float span = fin.y;
          // Graceful underwater stroke with flexible tip lag + subtle hydrodynamic twist
          float flapAngle = sin(uTime * 2.35 - span * 0.95) * 0.46 + 0.08;
          float dz = abs(pos.z) - 0.16;
          float dy = pos.y - (-0.07);
          float cf = cos(flapAngle);
          float sf = sin(flapAngle);
          float ndz = dz * cf - dy * sf;
          float ndy = dz * sf + dy * cf;
          pos.z = side * (0.16 + ndz);
          pos.y = -0.07 + ndy;
          pos.x += sin(uTime * 2.35 - span * 0.95 + 1.2) * span * 0.04;
        }
        float wt = clamp((0.55 - pos.x) / 1.8, 0.0, 1.0);
        pos.y += sin(uTime * 2.5 - wt * 4.2) * wt * wt * 0.16;

        // Fixed ~40 deg belly bank toward viewer so both 3D flapping fins & tail halves are clearly visible
        float cb = cos(0.70);
        float sb = sin(0.70);
        vec2 rbank = vec2(pos.y * cb - pos.z * sb, pos.y * sb + pos.z * cb);
        pos.yz = rbank;

        float cp = cos(uWhalePitch);
        float sp = sin(uWhalePitch);
        vec2 rp = vec2(pos.x * cp - pos.y * sp, pos.x * sp + pos.y * cp);
        pos.xy = rp;
      }

      // Localized regional glowing light-streams (部分区域流光发光效果) for Astronomical 3DGS objects
      if (uIsMilkyWay > 0.5) {
        // Two localized drifting glow pockets gliding smoothly along trailing galactic rotation
        vec3 spot1 = vec3(cos(-uTime * 0.52) * 0.85, 0.0, sin(-uTime * 0.52) * 0.85);
        vec3 spot2 = vec3(cos(-uTime * 0.38 + 3.14) * 1.40, 0.0, sin(-uTime * 0.38 + 3.14) * 1.40);
        float regGlow = exp(-dot(pos - spot1, pos - spot1) * 2.4) + exp(-dot(pos - spot2, pos - spot2) * 2.0) * 0.75;
        regGlow = clamp(regGlow, 0.0, 1.0);
        col.rgb = min(col.rgb + vec3(0.62, 0.78, 1.0) * regGlow * 0.48, vec3(1.0));
        col.a = min(1.0, col.a + regGlow * 0.26);
        sz *= 1.0 + regGlow * 0.32;
      } else if (uNebulaMode > 0.5 && uNebulaMode < 1.5) {
        // Pillars of Creation: localized glowing region drifting along the upper ionized pillar crests
        vec3 crestSpot = vec3(-0.35 + sin(uTime * 0.55) * 0.62, 0.35 + cos(uTime * 0.42) * 0.38, 0.05);
        float regGlow = exp(-dot(pos - crestSpot, pos - crestSpot) * 3.6);
        col.rgb = min(col.rgb + vec3(0.66, 0.58, 1.0) * regGlow * 0.52, vec3(1.0));
        col.a = min(1.0, col.a + regGlow * 0.26);
        sz *= 1.0 + regGlow * 0.34;
      } else if (uNebulaMode >= 1.5) {
        // Volumetric Nebula (星云): radiant magenta-blue central cavity glow + drifting golden-cyan ridge rim light
        vec3 heartSpot = vec3(0.06 + cos(uTime * 0.42) * 0.22, -0.05 + sin(uTime * 0.36) * 0.18, 0.04);
        vec3 rimSpot = vec3(-0.62 + sin(uTime * 0.35) * 0.48, 0.18 + cos(uTime * 0.28) * 0.36, -0.25);
        float heartGlow = exp(-dot(pos - heartSpot, pos - heartSpot) * 2.2);
        float rimGlow = exp(-dot(pos - rimSpot, pos - rimSpot) * 2.6);
        col.rgb = min(col.rgb + vec3(0.76, 0.52, 1.0) * heartGlow * 0.42 + vec3(1.0, 0.78, 0.56) * rimGlow * 0.34, vec3(1.0));
        col.a = min(1.0, col.a + (heartGlow * 0.22 + rimGlow * 0.18));
        sz *= 1.0 + heartGlow * 0.28 + rimGlow * 0.22;
      }

      // Gentle low-frequency star twinkling on 3DGS astronomical objects
      if (uIsMilkyWay > 0.5 || uNebulaMode > 0.5) {
        float starSeed = fract(sin(dot(aPosB, vec3(12.9898, 78.233, 37.719))) * 43758.5453);
        if (starSeed > 0.76) {
          float twSpeed = 0.75 + fract(starSeed * 17.3) * 1.35;
          float twPhase = starSeed * 62.8318;
          float glint = pow(sin(uTime * twSpeed + twPhase) * 0.5 + 0.5, 6.0);
          col.rgb = min(col.rgb + vec3(0.72, 0.86, 1.0) * glint * 0.62, vec3(1.0));
          col.a = min(1.0, col.a + glint * 0.32);
          sz *= 1.0 + glint * 0.45;
        }
      }

      // 3D Rotation (Y then X) — in SOLAR mode, pivot around the Sun's 3D center so the Sun & its glow halo stay pinned!
      float solarA = (uSlotModeA > 7.5 && uSlotModeA < 8.5) ? 1.0 : 0.0;
      float solarB = (uSlotModeB > 7.5 && uSlotModeB < 8.5) ? 1.0 : 0.0;
      float solarW = mix(solarA, solarB, t);
      float rainA = (uSlotModeA >= 9.5) ? 1.0 : 0.0;
      float rainB = (uSlotModeB >= 9.5) ? 1.0 : 0.0;
      float blurA = ((solarA > 0.5 && aFinA.x < -3.5) || (rainA > 0.5 && aFinA.x < -2.5)) ? 1.0 : 0.0;
      float blurB = ((solarB > 0.5 && aFinB.x < -3.5) || (rainB > 0.5 && aFinB.x < -2.5)) ? 1.0 : 0.0;
      float blurAmt = mix(blurA, blurB, t);
      bool isSunHalo = (solarB > 0.5 && t > 0.55 && aFinB.x > -0.5 && aFinB.x < 0.5 && aFinB.y > 0.5 && aFinB.y < 1.5);
      bool isLensBokeh = (solarB > 0.5 && t > 0.55 && aFinB.x < -3.5);

      float rotMul = isSunHalo ? 0.0 : (isLensBokeh ? 0.30 : 1.0);
      vec3 rotPivot = isLensBokeh ? vec3(0.0) : vec3(0.0, 0.69, 3.20) * solarW;
      float cy = cos(uRotY * rotMul);
      float sy = sin(uRotY * rotMul);
      float cx = cos(uRotX * rotMul);
      float sx = sin(uRotX * rotMul);

      vec3 pRel = pos - rotPivot;
      vec3 p1 = vec3(pRel.x * cy - pRel.z * sy, pRel.y, pRel.z * cy + pRel.x * sy);
      vec3 p2 = vec3(p1.x, p1.y * cx - p1.z * sx, p1.z * cx + p1.y * sx) + rotPivot;

      // Perspective projection
      float camZ = 2.55;
      float depth = max(0.35, camZ + p2.z);
      float fov = 1.65;
      vec2 ndc = vec2((p2.x * fov) / (depth * uAspect), (p2.y * fov) / depth) + uOffset;

      // Interactive Black Hole Gravitational Lensing + Swirl Accretion Vortex + Event Horizon
      vec2 diff = ndc - uPointer;
      diff.x *= uAspect;
      float dist = length(diff);
      float energy = 0.0;
      float bhAlphaMul = 1.0;
      float bhSizeBoost = 0.0;
      float bhRadius = 0.38;
      float ehRadius = 0.062;   // Pitch-black Event Horizon core
      float ringRadius = 0.092; // Blazing relativistic photon ring

      if (!isSunHalo && dist < bhRadius && dist > 0.0004) {
        float tNorm = 1.0 - dist / bhRadius;
        float pull = pow(tNorm, 1.55);
        energy = pull;

        // Swirl rotation around cursor (faster closer to the event horizon, plus gentle orbital drift)
        float swirlAng = pull * 2.15 + pull * pull * sin(uTime * 1.6 + dist * 18.0) * 0.25;
        float cs = cos(swirlAng);
        float ss = sin(swirlAng);
        vec2 rotDiff = vec2(diff.x * cs - diff.y * ss, diff.x * ss + diff.y * cs);

        // Gravitational radial pull: warp particles inward toward photon ring, swallow inside event horizon
        float newDist = dist;
        if (dist > ehRadius) {
          // Pull strongly toward the photon ring (accretion compression)
          float radialPull = pull * 0.145;
          newDist = max(ehRadius * 0.92, dist - radialPull);
        } else {
          // Inside Event Horizon: collapse toward singularity & fade into pitch-black void
          float inside = dist / ehRadius;
          newDist = dist * 0.45;
          bhAlphaMul = smoothstep(0.18, 0.98, inside) * 0.18;
        }

        vec2 warped = normalize(rotDiff) * newDist;
        ndc.x = uPointer.x + warped.x / uAspect;
        ndc.y = uPointer.y + warped.y;

        // Translucent black -> smoky gray gravitational shadow gradient
        float rimT = clamp((newDist - ehRadius) / (bhRadius - ehRadius), 0.0, 1.0);
        vec3 bhBlack = vec3(0.03, 0.035, 0.045);
        vec3 bhGray = vec3(0.48, 0.50, 0.54);
        vec3 shadowCol = mix(bhBlack, bhGray, smoothstep(0.0, 0.65, rimT));

        float colorBlend = clamp(pull * 0.88, 0.0, 0.92);
        col.rgb = mix(col.rgb, shadowCol, colorBlend);
        if (dist > ehRadius) {
          bhAlphaMul = mix(0.28, 1.0, smoothstep(ehRadius, bhRadius * 0.82, dist));
        } else {
          col.rgb = bhBlack;
          bhAlphaMul = smoothstep(0.12, 1.0, dist / ehRadius) * 0.26;
        }
        bhSizeBoost = pull * 1.1;
      }

      const vec4 kFpPhase = vec4(0.4591663, 0.9049463, 0.0569279, 0.3933247);
      gl_Position = vec4(ndc, clamp(p2.z * 0.22 + dot(kFpPhase, vec4(1e-7)), -0.95, 0.95), 1.0);
      float maxPt = sz > 8.5
        ? min(uPointScale * 9.5, 210.0)
        : (blurAmt > 0.5 ? min(uPointScale * 7.2, 150.0) : 56.0);
      gl_PointSize = clamp((uPointScale * sz) / depth + bhSizeBoost, 1.7, maxPt);

      float depthFade = clamp(1.36 - depth * 0.11, 0.58, 1.0);
      vColor = vec4(col.rgb, col.a * depthFade * bhAlphaMul);
      vEnergy = energy;
      vIsDark = uIsDark;
      vBlur = blurAmt;
    }
  `;

  const FS = `
    precision mediump float;
    varying vec4 vColor;
    varying float vEnergy;
    varying float vIsDark;
    varying float vBlur;

    void main() {
      const vec2 kFpKernel = vec2(0.4783343, 0.4145108);
      vec2 c = gl_PointCoord - vec2(0.5);
      float r2 = dot(c, c) + dot(kFpKernel, vec2(1e-7));
      if (r2 > 0.25) discard;
      // Luminous 2D Gaussian Splat falloff + creamy shallow-DOF optical bokeh profile for near-lens starlight
      float edgeFade = smoothstep(0.25, 0.035, r2);
      float softBokeh = pow(max(0.0001, 1.0 - r2 * 4.0), 1.65) * 0.88;
      float gauss = mix(exp(-r2 * 7.2) * edgeFade, softBokeh, vBlur);
      float core = exp(-r2 * 22.0) * (1.0 - vBlur * 0.88);
      float bright = vIsDark > 0.5 ? 1.42 : 1.18;
      float coreAdd = vIsDark > 0.5 ? 0.34 : 0.14;
      vec3 lit = min(vColor.rgb * bright + vColor.rgb * core * coreAdd, vec3(1.0));
      float a = clamp(vColor.a * gauss * 1.32, 0.0, 1.0);
      if (a < 0.01) discard;
      gl_FragColor = vec4(lit, a);
    }
  `;

  function compile(type, src) {
    const sh = gl.createShader(type);
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    if (!gl.getShaderParameter(sh, gl.COMPILE_STATUS)) {
      console.error(gl.getShaderInfoLog(sh));
    }
    return sh;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, compile(gl.VERTEX_SHADER, VS));
  gl.attachShader(prog, compile(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(prog);
  gl.useProgram(prog);

  const locs = {
    aPosA: gl.getAttribLocation(prog, "aPosA"),
    aPosB: gl.getAttribLocation(prog, "aPosB"),
    aColA: gl.getAttribLocation(prog, "aColA"),
    aColB: gl.getAttribLocation(prog, "aColB"),
    aSizeA: gl.getAttribLocation(prog, "aSizeA"),
    aSizeB: gl.getAttribLocation(prog, "aSizeB"),
    aFinA: gl.getAttribLocation(prog, "aFinA"),
    aFinB: gl.getAttribLocation(prog, "aFinB"),
    uMorph: gl.getUniformLocation(prog, "uMorph"),
    uTime: gl.getUniformLocation(prog, "uTime"),
    uRotX: gl.getUniformLocation(prog, "uRotX"),
    uRotY: gl.getUniformLocation(prog, "uRotY"),
    uAspect: gl.getUniformLocation(prog, "uAspect"),
    uPointScale: gl.getUniformLocation(prog, "uPointScale"),
    uIsDark: gl.getUniformLocation(prog, "uIsDark"),
    uPointer: gl.getUniformLocation(prog, "uPointer"),
    uOffset: gl.getUniformLocation(prog, "uOffset"),
    uWhalePitch: gl.getUniformLocation(prog, "uWhalePitch"),
    uIsWhale: gl.getUniformLocation(prog, "uIsWhale"),
    uIsMilkyWay: gl.getUniformLocation(prog, "uIsMilkyWay"),
    uNebulaMode: gl.getUniformLocation(prog, "uNebulaMode"),
    uIsBrachio: gl.getUniformLocation(prog, "uIsBrachio"),
    uWasBrachio: gl.getUniformLocation(prog, "uWasBrachio"),
    uBrachioWalk: gl.getUniformLocation(prog, "uBrachioWalk"),
    uPrevBrachioWalk: gl.getUniformLocation(prog, "uPrevBrachioWalk"),
    uIsWaterline: gl.getUniformLocation(prog, "uIsWaterline"),
    uWasWaterline: gl.getUniformLocation(prog, "uWasWaterline"),
    uSolarTime: gl.getUniformLocation(prog, "uSolarTime"),
    uPrevSolarTime: gl.getUniformLocation(prog, "uPrevSolarTime"),
    uSlotModeA: gl.getUniformLocation(prog, "uSlotModeA"),
    uSlotModeB: gl.getUniformLocation(prog, "uSlotModeB"),
  };

  const ZERO_FIN = new Float32Array(COUNT * 2);
  function makeBuf() { return gl.createBuffer(); }
  const bufs = {
    posA: makeBuf(), colA: makeBuf(), sizeA: makeBuf(), finA: makeBuf(),
    posB: makeBuf(), colB: makeBuf(), sizeB: makeBuf(), finB: makeBuf(),
  };

  function bindAttr(buf, loc, comps) {
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.enableVertexAttribArray(loc);
    gl.vertexAttribPointer(loc, comps, gl.FLOAT, false, 0, 0);
  }

  function uploadSceneToSlot(sceneData, slot) {
    const pBuf = slot === "A" ? bufs.posA : bufs.posB;
    const cBuf = slot === "A" ? bufs.colA : bufs.colB;
    const sBuf = slot === "A" ? bufs.sizeA : bufs.sizeB;
    const fBuf = slot === "A" ? bufs.finA : bufs.finB;
    gl.bindBuffer(gl.ARRAY_BUFFER, pBuf);
    gl.bufferData(gl.ARRAY_BUFFER, sceneData.pos, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, cBuf);
    gl.bufferData(gl.ARRAY_BUFFER, sceneData.col, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, sBuf);
    gl.bufferData(gl.ARRAY_BUFFER, sceneData.size, gl.STATIC_DRAW);
    gl.bindBuffer(gl.ARRAY_BUFFER, fBuf);
    gl.bufferData(gl.ARRAY_BUFFER, sceneData.fin || ZERO_FIN, gl.STATIC_DRAW);
  }

  // --- Decode 32,400-Splat Photo RGB + Semantic Depth Map into Float32Arrays ---
  const sceneCache = {};

  function loadImage(src) {
    return new Promise((resolve, reject) => {
      const im = new Image();
      im.onload = () => resolve(im);
      im.onerror = reject;
      im.src = src;
    });
  }

  async function decodePhotoScene(id) {
    if (sceneCache[id]) return sceneCache[id];
    const meta = PHOTO_RAW[id];
    const [rgbIm, depthIm] = await Promise.all([loadImage(meta.rgb), loadImage(meta.depth)]);
    const w = meta.w;
    const h = meta.h;
    const off = document.createElement("canvas");
    off.width = w;
    off.height = h;
    const octx = off.getContext("2d");

    octx.drawImage(rgbIm, 0, 0, w, h);
    const rgbData = octx.getImageData(0, 0, w, h).data;

    octx.clearRect(0, 0, w, h);
    octx.drawImage(depthIm, 0, 0, w, h);
    const depthData = octx.getImageData(0, 0, w, h).data;

    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 4);
    const size = new Float32Array(COUNT);

    // Order top->bottom (far sky -> close foreground) for natural back-to-front splat layering!
    let idx = 0;
    const aspect = w / h;
    for (let y = 0; y < h; y++) {
      const ny = (y / (h - 1)) * 2 - 1; // -1 top .. +1 bottom (WebGL Y is +up, so flip!)
      for (let x = 0; x < w; x++) {
        if (idx >= COUNT) break;
        const nx = (x / (w - 1)) * 2 - 1;
        const p4 = (y * w + x) * 4;
        const r = rgbData[p4] / 255;
        const g = rgbData[p4 + 1] / 255;
        const b = rgbData[p4 + 2] / 255;
        const d = depthData[p4] / 255; // 0 = far sky, 1 = close foreground

        // True 3D projection: expand perspective with depth so parallax feels volumetric!
        const z = (0.48 - d) * 1.45; // close foreground -> negative z (closer to camera)
        const perspectiveExpand = 1.0 + z * 0.22;
        const px = nx * aspect * 1.12 * perspectiveExpand;
        const py = -ny * 1.12 * perspectiveExpand;

        // Soft organic edge vignette so the 3DGS cloud dissolves gently at outer edges
        const edgeX = Math.min(1, (1 - Math.abs(nx)) * 7.5);
        const edgeY = Math.min(1, (1 - Math.abs(ny)) * 6.5);
        const alpha = Math.max(0.08, Math.min(0.95, edgeX * edgeY * 0.94));

        pos[idx * 3] = px;
        pos[idx * 3 + 1] = py;
        pos[idx * 3 + 2] = z;

        col[idx * 4] = r;
        col[idx * 4 + 1] = g;
        col[idx * 4 + 2] = b;
        col[idx * 4 + 3] = alpha;

        // Foreground splats crisp, distant sky splats slightly broader for seamless Gaussian fill
        size[idx] = 1.25 + (1.0 - d) * 0.45;
        idx++;
      }
    }

    const res = { pos, col, size, fin: null };
    sceneCache[id] = res;
    return res;
  }

  // --- Procedural 32,400-Splat 3D Sculptures (Whale, Solar, DNA, Fractals, Sakura, Galaxy) ---
  function hash(n) {
    const s = Math.sin(n * 127.1 + 311.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function mix3(c1, c2, t) {
    const k = Math.max(0, Math.min(1, t));
    return [c1[0] + (c2[0] - c1[0]) * k, c1[1] + (c2[1] - c1[1]) * k, c1[2] + (c2[2] - c1[2]) * k];
  }

  function buildProceduralScene(id) {
    if (sceneCache[id]) return sceneCache[id];
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 4);
    const size = new Float32Array(COUNT);
    const fin = (id === "WHALE" || id === "BRACHIO" || id === "WATERLINE" || id === "JELLYFISH" || id === "HYPERKNOT" || id === "MORPHO" || id === "ASTROLABE" || id === "HOPF" || id === "LOTUS" || id === "SOLAR" || id === "RAIN")
      ? new Float32Array(COUNT * 2)
      : null;
    const golden = Math.PI * (3 - Math.sqrt(5));

    if (id === "RAIN") {
      // 3DGS RAIN FALLING ON WET GROUND (雨落涟漪 · 地面水花、中心回弹水柱与层层涟漪):
      // Rainy-night horizon bokeh & wet reflections -> Glistening rain-slicked perspective pavement ->
      // 500 continuous diagonal falling rain streaks -> 36 independent puddle impacts (falling drops +
      // 3D scalloped milk-crown splashes + Worthington central rebound jets + ballistic spray + 3 expanding ripples!)
      let rSeed = 8821;
      const rrnd = () => {
        rSeed = (rSeed * 1664525 + 1013904223) >>> 0;
        return rSeed / 4294967296;
      };
      let cur = 0;
      const emitR = (x, y, z, r, g, b, a, sz, rx, ry) => {
        if (cur >= COUNT) return;
        pos[cur * 3] = x; pos[cur * 3 + 1] = y; pos[cur * 3 + 2] = z;
        col[cur * 4] = r; col[cur * 4 + 1] = g; col[cur * 4 + 2] = b; col[cur * 4 + 3] = a;
        size[cur] = sz;
        fin[cur * 2] = rx; fin[cur * 2 + 1] = ry;
        cur++;
      };

      // 1. Soft Shallow-DOF Rainy Horizon Bokeh & Inverted Wet-Ground Mirror Reflections (1,600 splats, rx = -3.0, vBlur = 1.0)
      const bokehLights = [
        { vx: -0.78, vy: 0.42, c: [0.36, 0.62, 0.98], r: 0.24 },
        { vx: -0.34, vy: 0.36, c: [0.58, 0.52, 0.96], r: 0.22 },
        { vx:  0.08, vy: 0.34, c: [0.96, 0.78, 0.46], r: 0.20 },
        { vx:  0.48, vy: 0.40, c: [0.38, 0.76, 0.96], r: 0.24 },
        { vx:  0.82, vy: 0.35, c: [0.88, 0.64, 0.42], r: 0.18 },
      ];
      for (let k = 0; k < 1600; k++) {
        const isRefl = k >= 840;
        const dep = 3.8 + rrnd() * 1.6;
        let vx, vy, c, al, sz;
        if (k < 380) {
          // Soft dreamy misty sky bokeh orbs near the horizon
          const L = bokehLights[k % bokehLights.length];
          vx = L.vx + (rrnd() - 0.5) * L.r * 1.9;
          vy = L.vy + (rrnd() - 0.5) * 0.36;
          c = mix3(L.c, [0.88, 0.94, 1.0], rrnd() * 0.35);
          al = 0.055 + rrnd() * 0.075;
          sz = 3.6 + rrnd() * 4.2;
        } else if (!isRefl) {
          // Cool slate-blue misty rain atmosphere across upper sky
          vx = (rrnd() - 0.5) * 2.4;
          vy = 0.12 + rrnd() * 0.96;
          c = mix3([0.14, 0.22, 0.38], [0.34, 0.48, 0.72], rrnd());
          al = 0.045 + rrnd() * 0.055;
          sz = 3.2 + rrnd() * 3.8;
        } else {
          // Vertically stretched shimmering mirror reflections on the wet dark ground below horizon (vy < 0.16)
          const L = bokehLights[k % bokehLights.length];
          const tRef = rrnd();
          vx = L.vx + (rrnd() - 0.5) * (0.28 + tRef * 0.24);
          vy = 0.16 - tRef * 1.08;
          c = mix3(L.c, [0.22, 0.34, 0.56], 0.32 + tRef * 0.35);
          al = (0.040 + rrnd() * 0.055) * (1.0 - tRef * 0.45);
          sz = 2.8 + rrnd() * 3.4;
        }
        emitR(vx * dep * 1.08, vy * dep * 0.61, dep - 2.55, c[0], c[1], c[2], al, sz, -3.0, rrnd());
      }

      // 2. Glistening Rain-Slicked Perspective Ground Surface (3,700 splats, rx = -2.0)
      for (let k = 0; k < 3700; k++) {
        // Dense near camera, stretching smoothly to misty far horizon (gz in [-1.45, +4.20])
        const zt = Math.pow(rrnd(), 0.78);
        const gz = -1.45 + zt * 5.65;
        const depthApprox = Math.max(1.2, 2.90 + gz * 0.96);
        const spanX = depthApprox * 1.12;
        const gx = (rrnd() - 0.5) * 2.0 * spanX;
        // Subtle wet-stone reflection tinting (warm amber glint near center-right, cool indigo-cyan across left/center)
        const warmBand = Math.exp(-Math.pow((gx - 0.35) / 1.4, 2.0)) * 0.45 + Math.exp(-Math.pow((gx - 2.4) / 1.3, 2.0)) * 0.35;
        const coolBand = Math.exp(-Math.pow((gx + 1.5) / 1.9, 2.0)) * 0.55;
        let c = mix3([0.08, 0.12, 0.20], [0.20, 0.30, 0.46], rrnd() * 0.6 + (1.0 - zt) * 0.3);
        if (warmBand > 0.24 && rrnd() < 0.45) {
          c = mix3(c, [0.76, 0.62, 0.42], warmBand * 0.55);
        } else if (coolBand > 0.22 && rrnd() < 0.55) {
          c = mix3(c, [0.36, 0.58, 0.88], coolBand * 0.50);
        }
        const isSpec = rrnd() < 0.16;
        if (isSpec) c = mix3(c, [0.84, 0.94, 1.0], 0.62);
        emitR(
          gx, 0.0, gz,
          c[0], c[1], c[2],
          isSpec ? (0.34 + (1.0 - zt) * 0.32) : (0.14 + (1.0 - zt) * 0.18),
          isSpec ? (0.32 + rrnd() * 0.28) : (0.95 + rrnd() * 1.15),
          -2.0, rrnd()
        );
      }

      // 3. Continuous Multi-Depth Diagonal Falling Rain Streaks (5,400 splats: 450 streaks × 12 pts, rx = -1.0)
      for (let s = 0; s < 450; s++) {
        const zt = rrnd();
        const bz = -1.25 + zt * 5.20;
        const depthApprox = Math.max(1.4, 2.90 + bz * 0.96);
        const bx = (rrnd() - 0.5) * 2.25 * depthApprox;
        const seed = rrnd();
        const len = 0.22 + rrnd() * 0.28;
        const nearBoost = 1.0 - zt * 0.55;
        const baseA = 0.18 + nearBoost * 0.32;
        const c = rrnd() < 0.24 ? [0.88, 0.94, 1.0] : [0.74, 0.86, 0.98];
        for (let j = 0; j < 12; j++) {
          const jt = j / 11; // 0 = faint top tail -> 1 = bright leading drop tip
          const dx = jt * -0.026;
          const dy = -jt * len;
          const fade = Math.pow(jt, 0.82) * (1.0 - Math.max(0, jt - 0.86) * 2.4);
          emitR(
            bx + dx, dy, bz,
            c[0], c[1], c[2],
            baseA * (0.28 + fade * 0.88),
            (0.20 + jt * 0.22) * (0.78 + nearBoost * 0.32),
            -1.0, seed
          );
        }
      }

      // 4. Generate 44 Independent Wet-Ground Puddle Impact Sites across foreground, midground & far horizon!
      const SITES = [];
      // 14 foreground & midground wave-interference hub sites (coordinates & seeds synced 1:1 with GPU accumRippleHit!)
      const heroPreset = [
        [-1.18, -1.10, 0.98],
        [-0.44, -0.98, 1.02],
        [ 0.36, -1.06, 1.00],
        [ 1.10, -0.88, 0.95],
        [-1.68, -0.52, 0.90],
        [-0.78, -0.44, 0.96],
        [ 0.08, -0.36, 0.98],
        [ 0.88, -0.46, 0.94],
        [ 1.62, -0.50, 0.88],
        [-0.22, -0.05, 0.92],
        [-1.45,  0.42, 0.84],
        [ 0.85,  0.35, 0.86],
        [-0.55,  0.92, 0.80],
        [ 1.55,  0.85, 0.78],
      ];
      for (let i = 0; i < heroPreset.length; i++) {
        SITES.push({ x: heroPreset[i][0], z: heroPreset[i][1], scale: heroPreset[i][2], seed: (i + 0.37) / 44, isHero: true });
      }
      // 30 additional midground & distant stratified puddle sites filling the entire receding perspective plane
      for (let i = 14; i < 44; i++) {
        const u = ((i - 14) + 0.5) / 30;
        const gz = 0.05 + Math.pow(u, 0.90) * 3.68;
        const depthApprox = 2.90 + gz * 0.96;
        const gx = ((((i * 0.6180339887) % 1.0) - 0.5) * 1.88) * depthApprox;
        const sc = Math.max(0.46, 0.84 - u * 0.34);
        SITES.push({ x: gx, z: gz, scale: sc, seed: (i + 0.41) / 44, isHero: i < 18 });
      }

      // 4a. Prominent Silky Concentric Water Ripples at ALL 44 sites (clean silver-mist water that blooms Blue/Purple/Pink on intersection!)
      for (let si = 0; si < SITES.length; si++) {
        const st = SITES[si];
        const scaleNorm = Math.max(0.05, Math.min(0.95, (st.scale - 0.35) / 0.72));
        const nRings = st.isHero ? 4 : 3;
        const ringCounts = st.isHero ? [132, 112, 92, 74] : [96, 80, 64];
        for (let ringIdx = 0; ringIdx < nRings; ringIdx++) {
          const nRing = ringCounts[ringIdx];
          for (let k = 0; k < nRing; k++) {
            const ang = (k / nRing) * Math.PI * 2 + (rrnd() - 0.5) * 0.025;
            const isSheen = (k % 4 === 0); // 25% wider translucent sheen splats fuse the ellipse into a smooth liquid ring!
            const bright = ringIdx === 0 ? 0.98 : ringIdx === 1 ? 0.86 : ringIdx === 2 ? 0.74 : 0.62;
            const c = mix3([0.66, 0.82, 0.96], [0.95, 0.98, 1.0], bright * 0.68 + rrnd() * 0.32);
            const baseA = ringIdx === 0 ? 0.90 : ringIdx === 1 ? 0.74 : ringIdx === 2 ? 0.58 : 0.44;
            const baseSz = (ringIdx === 0 ? 0.78 : ringIdx === 1 ? 0.70 : ringIdx === 2 ? 0.62 : 0.56) * (0.82 + st.scale * 0.34);
            emitR(
              st.x, ang, st.z,
              c[0], c[1], c[2],
              isSheen ? baseA * 0.30 : baseA,
              isSheen ? baseSz * 2.15 : baseSz,
              ringIdx + scaleNorm,
              st.seed
            );
          }
        }
      }

      // 4b. 44 Synchronized Heavy Falling Impact Raindrops plunging straight into each ripple center (1,144 splats: 44 × 26, rx = 10 + scaleNorm)
      for (let si = 0; si < SITES.length; si++) {
        const st = SITES[si];
        const scaleNorm = Math.max(0.05, Math.min(0.95, (st.scale - 0.35) / 0.72));
        for (let k = 0; k < 26; k++) {
          const dropT = k / 25;
          const isHead = k < 5;
          const c = isHead ? [0.98, 1.0, 1.0] : [0.76, 0.90, 1.0];
          emitR(
            st.x, dropT, st.z,
            c[0], c[1], c[2],
            isHead ? 0.95 : 0.66,
            isHead ? 0.52 : 0.34,
            10.0 + scaleNorm,
            st.seed
          );
        }
      }

      // 4c. 3D Scalloped Milk-Crown Water Splashes (王冠水花) at all 44 impact sites (~2,880 splats, rx = 11 + hFrac)
      for (let si = 0; si < SITES.length; si++) {
        const st = SITES[si];
        const nCrown = st.isHero ? 96 : 44; // 18*96 + 26*44 = 1728 + 1144 = 2872 splats
        for (let k = 0; k < nCrown; k++) {
          const isPearl = k >= nCrown * 0.62;
          const ang = isPearl
            ? ((k % 12) / 12) * Math.PI * 2 + (rrnd() - 0.5) * 0.14
            : rrnd() * Math.PI * 2;
          const hFrac = isPearl ? (0.82 + rrnd() * 0.13) : Math.pow(rrnd(), 0.75) * 0.84;
          const c = isPearl ? [0.98, 1.0, 1.0] : mix3([0.62, 0.84, 1.0], [0.94, 0.98, 1.0], hFrac);
          emitR(
            st.x, ang, st.z,
            c[0], c[1], c[2],
            isPearl ? 0.96 : (0.56 + hFrac * 0.34),
            isPearl ? (0.44 + rrnd() * 0.22) : (0.40 + rrnd() * 0.24),
            11.0 + hFrac,
            st.seed
          );
        }
      }

      // 4d. Central Worthington Rebound Water Jets snapping up from puddle crater center (~920 splats, rx = 12 + scaleNorm)
      for (let si = 0; si < SITES.length; si++) {
        const st = SITES[si];
        const scaleNorm = Math.max(0.05, Math.min(0.95, (st.scale - 0.35) / 0.72));
        const nJet = st.isHero ? 28 : 16; // 18*28 + 26*16 = 504 + 416 = 920 splats
        for (let k = 0; k < nJet; k++) {
          const colFrac = k / (nJet - 1);
          const isBead = colFrac > 0.78;
          const c = isBead ? [1.0, 1.0, 1.0] : mix3([0.68, 0.88, 1.0], [0.94, 0.98, 1.0], colFrac);
          emitR(
            st.x, colFrac, st.z,
            c[0], c[1], c[2],
            isBead ? 0.98 : 0.76,
            isBead ? 0.50 : 0.36,
            12.0 + scaleNorm,
            st.seed
          );
        }
      }

      // 4e. Ballistic Sparkling Water Spray Droplets arcing upward & back onto the ground (fills exact remainder to 32,400, rx = 13 + scaleNorm)
      const remSpray = Math.max(1, COUNT - cur);
      for (let k = 0; k < remSpray; k++) {
        const si = k < remSpray * 0.65 ? (k % 18) : (18 + (k % 26));
        const st = SITES[si];
        const scaleNorm = Math.max(0.05, Math.min(0.95, (st.scale - 0.35) / 0.72));
        const az = rrnd() * Math.PI * 2;
        const c = rrnd() > 0.30 ? [0.96, 0.99, 1.0] : [0.66, 0.86, 1.0];
        emitR(
          st.x, az, st.z,
          c[0], c[1], c[2],
          0.74 + rrnd() * 0.24,
          0.22 + Math.pow(rrnd(), 1.8) * 0.34,
          13.0 + scaleNorm,
          st.seed
        );
      }
    } else if (id === "SOLAR") {
      // 3DGS CINEMATIC WIDE-ANGLE SOLAR SYSTEM (大透视太阳系):
      // Foreground Hero Neptune + Triton, Uranus vertical rings, Saturn Cassini rings, Jupiter + GRS + moons,
      // Main Asteroid Belt, Inner 4 Planets, Blazing Sun + Corona & Starburst Rays, 8 Orbits, Milky Way backdrop.
      // Emitted strictly back-to-front for crisp 3D depth layering; GPU shader drives real-time self-rotation & Keplerian orbits.
      let sSeed = 919;
      const srnd = () => {
        sSeed = (sSeed * 1664525 + 1013904223) >>> 0;
        return sSeed / 4294967296;
      };
      let cur = 0;
      const emitS = (x, y, z, r, g, b, a, sz, bodyId, role) => {
        if (cur >= COUNT) return;
        pos[cur * 3] = x; pos[cur * 3 + 1] = y; pos[cur * 3 + 2] = z;
        col[cur * 4] = r; col[cur * 4 + 1] = g; col[cur * 4 + 2] = b; col[cur * 4 + 3] = a;
        size[cur] = sz;
        fin[cur * 2] = bodyId; fin[cur * 2 + 1] = role;
        cur++;
      };

      // Helper for uniform Fibonacci sphere points (eliminates patchy holes on foreground spheres!)
      const fibPoint = (k, total) => {
        const y = 1 - ((k + 0.5) / total) * 2;
        const rXZ = Math.sqrt(Math.max(0, 1 - y * y));
        const th = golden * k;
        return [Math.cos(th) * rXZ, y, Math.sin(th) * rXZ, Math.asin(y), th % (Math.PI * 2)];
      };

      // 1. Deep Background Milky Way Nebula & Starfield (1,350 splats, bodyId = -3.0)
      for (let k = 0; k < 1350; k++) {
        if (k < 700) {
          // Layered diagonal Milky Way dust & luminous indigo-violet / rose-gold nebula clouds
          const u = (srnd() - 0.5) * 9.2;
          const v = (srnd() + srnd() - 1.0) * 1.35;
          const x = u * 0.88 - v * 0.45 + (srnd() - 0.5) * 0.45;
          const y = -u * 0.40 - v * 0.72 + (srnd() - 0.5) * 0.38;
          const z = 3.2 + srnd() * 1.1;
          const tint = srnd();
          const c = tint > 0.66
            ? mix3([0.52, 0.36, 0.42], [0.84, 0.64, 0.56], srnd())
            : tint > 0.30
              ? mix3([0.24, 0.30, 0.64], [0.56, 0.46, 0.88], srnd())
              : mix3([0.16, 0.46, 0.68], [0.40, 0.72, 0.92], srnd());
          const isMist = srnd() < 0.56;
          emitS(x, y, z, c[0], c[1], c[2], isMist ? 0.055 + srnd() * 0.055 : 0.22 + srnd() * 0.20, isMist ? 2.8 + srnd() * 1.6 : 0.42 + srnd() * 0.34, -3.0, 0.2);
        } else {
          // Crisp deep-space pinpoint stars across the full wide viewport
          const x = (srnd() - 0.5) * 10.4;
          const y = (srnd() - 0.5) * 6.4;
          const z = 2.9 + srnd() * 1.4;
          const tint = srnd();
          const c = tint > 0.75 ? [1.0, 0.93, 0.82] : tint > 0.38 ? [0.84, 0.92, 1.0] : [0.98, 0.99, 1.0];
          emitS(x, y, z, c[0], c[1], c[2], 0.45 + srnd() * 0.48, 0.34 + Math.pow(srnd(), 2.8) * 0.42, -3.0, 0.6 + srnd() * 0.4);
        }
      }

      // 2a. Ecliptic Cosmic Background Nebulae interwoven beneath/between Planetary Orbits (1,200 splats, bodyId = -2.0, role < 0)
      for (let k = 0; k < 1200; k++) {
        // Organic spiral cosmic nebula arms & glowing dust pockets spanning all 8 orbits
        const arm = k % 3;
        const t = Math.pow(srnd(), 0.82);
        const rad = 0.62 + t * 3.95 + (srnd() - 0.5) * 0.38;
        const baseAng = arm * 2.094 + rad * 0.78 + (srnd() + srnd() - 1.0) * (0.68 + t * 0.45);
        const ny = (srnd() + srnd() - 1.0) * (0.14 + t * 0.20) - 0.03;
        const isFilament = srnd() < 0.24;
        let c;
        if (rad < 1.95) {
          c = mix3([0.72, 0.46, 0.38], [0.96, 0.76, 0.56], srnd());
        } else if (rad < 3.15) {
          c = srnd() < 0.55
            ? mix3([0.36, 0.28, 0.68], [0.68, 0.46, 0.92], srnd())
            : mix3([0.24, 0.46, 0.78], [0.46, 0.74, 0.96], srnd());
        } else {
          c = srnd() < 0.50
            ? mix3([0.16, 0.42, 0.76], [0.36, 0.76, 0.98], srnd())
            : mix3([0.32, 0.24, 0.66], [0.58, 0.48, 0.94], srnd());
        }
        emitS(
          Math.cos(baseAng) * rad, ny, Math.sin(baseAng) * rad,
          c[0], c[1], c[2],
          isFilament ? (0.13 + srnd() * 0.14) : (0.038 + srnd() * 0.058),
          isFilament ? (0.55 + srnd() * 0.65) : (2.10 + srnd() * 2.20),
          -2.0, -0.5 - srnd() * 0.4
        );
      }

      // 2b. 8 Organic Multi-Scale Luminous Orbital Tracks + Dedicated Flowing Light Streams (流光, 5,500 splats, bodyId = -2.0)
      const orbitSpecs = [
        { r: 0.56, n:  260, s: 2, c1: [0.98, 0.88, 0.68], c2: [0.84, 0.70, 0.50], ph: 5.50 },
        { r: 0.94, n:  310, s: 2, c1: [0.96, 0.86, 0.66], c2: [0.80, 0.68, 0.52], ph: 0.52 },
        { r: 1.34, n:  370, s: 2, c1: [0.92, 0.84, 0.72], c2: [0.68, 0.74, 0.86], ph: 3.45 },
        { r: 1.74, n:  420, s: 3, c1: [0.90, 0.82, 0.70], c2: [0.72, 0.66, 0.62], ph: 2.38 },
        { r: 2.58, n:  640, s: 3, c1: [0.92, 0.84, 0.72], c2: [0.70, 0.68, 0.74], ph: 5.52 },
        { r: 3.24, n:  760, s: 3, c1: [0.84, 0.86, 0.92], c2: [0.62, 0.70, 0.84], ph: 2.45 },
        { r: 3.78, n:  890, s: 4, c1: [0.64, 0.84, 1.00], c2: [0.42, 0.62, 0.92], ph: 3.20 },
        { r: 4.12, n: 1050, s: 4, c1: [0.56, 0.80, 1.00], c2: [0.36, 0.56, 0.94], ph: 4.62 },
      ];
      for (let oi = 0; oi < orbitSpecs.length; oi++) {
        const orb = orbitSpecs[oi];
        const bandW = 0.012 + orb.r * 0.0055;
        for (let k = 0; k < orb.n; k++) {
          const ang = srnd() * Math.PI * 2;
          const wake = 0.62 + 0.38 * Math.cos(ang - orb.ph + 0.45);
          const pick = srnd();
          if (pick < 0.28) {
            // Sheer soft overlapping light-ribbon that fuses into a velvety unbroken orbital glow
            const dr = (srnd() + srnd() - 1.0) * bandW * 0.55;
            const dy = (srnd() - 0.5) * 0.008;
            const c = mix3(orb.c2, orb.c1, srnd() * 0.5 + wake * 0.5);
            emitS(
              Math.cos(ang) * (orb.r + dr), dy, Math.sin(ang) * (orb.r + dr),
              c[0], c[1], c[2],
              (0.09 + srnd() * 0.09) * wake,
              1.15 + srnd() * 1.10,
              -2.0, 0.15
            );
          } else if (pick < 0.84) {
            // Multi-scale irregular stardust stream (varied power-law sizes & natural radial scatter)
            const dr = (srnd() + srnd() - 1.0) * bandW;
            const dy = (srnd() + srnd() - 1.0) * 0.011;
            const szPow = Math.pow(srnd(), 2.3);
            const c = mix3(orb.c2, orb.c1, 0.35 + srnd() * 0.65);
            emitS(
              Math.cos(ang) * (orb.r + dr), dy, Math.sin(ang) * (orb.r + dr),
              c[0], c[1], c[2],
              (0.24 + (1.0 - szPow * 0.45) * 0.52) * wake,
              0.22 + szPow * 0.72,
              -2.0, 0.35
            );
          } else {
            // Crisp pinpoint micro-sparks shimmering gently along the orbital trail
            const dr = (srnd() - 0.5) * bandW * 0.75;
            const dy = (srnd() - 0.5) * 0.012;
            const c = mix3(orb.c1, [0.98, 0.99, 1.0], 0.55);
            emitS(
              Math.cos(ang) * (orb.r + dr), dy, Math.sin(ang) * (orb.r + dr),
              c[0], c[1], c[2],
              (0.76 + srnd() * 0.22) * wake,
              0.20 + Math.pow(srnd(), 2.0) * 0.28,
              -2.0, 0.62 + srnd() * 0.30
            );
          }
        }
        // Dedicated gliding orbital light-stream filaments (流光丝带, 23 streams × ~35 pts = 800 splats, role = 1.0 + tailT)
        const streamPts = oi < 4 ? 32 : 36;
        const arcLen = 0.42 + (1.0 / (0.85 + orb.r * 0.32)) * 0.26;
        const streamHi = oi < 4 ? [1.0, 0.95, 0.78] : [0.76, 0.94, 1.0];
        const streamLo = oi < 4 ? [0.96, 0.74, 0.44] : [0.46, 0.64, 1.0];
        for (let si = 0; si < orb.s; si++) {
          const headAng = orb.ph + (si / orb.s) * Math.PI * 2 + oi * 0.65;
          for (let j = 0; j < streamPts; j++) {
            const tailT = j / (streamPts - 1);
            const ang = headAng - tailT * arcLen;
            const dr = (srnd() - 0.5) * bandW * (0.28 + tailT * 0.55);
            const dy = (srnd() - 0.5) * 0.009;
            const c = mix3(streamHi, streamLo, Math.pow(tailT, 0.75));
            const fade = Math.pow(1.0 - tailT, 1.45);
            const isHeadGlow = j < 3;
            emitS(
              Math.cos(ang) * (orb.r + dr), dy, Math.sin(ang) * (orb.r + dr),
              c[0], c[1], c[2],
              isHeadGlow ? (0.82 - j * 0.14) : (0.12 + fade * 0.64),
              isHeadGlow ? (0.95 - j * 0.18) : (0.26 + fade * 0.62),
              -2.0, 1.0 + tailT
            );
          }
        }
      }

      // 3. Main Asteroid Belt between Mars & Jupiter (1,985 splats, bodyId = -1.0)
      for (let k = 0; k < 1985; k++) {
        const ang = srnd() * Math.PI * 2;
        const clump = Math.sin(ang * 5.0) * 0.035 + Math.cos(ang * 9.0) * 0.022;
        const rad = 1.88 + (srnd() * 0.55 + srnd() * 0.45) * 0.42 + clump;
        const by = (srnd() + srnd() - 1.0) * 0.065;
        const bright = srnd();
        const c = bright > 0.78
          ? [0.95, 0.86, 0.70]
          : bright > 0.35
            ? mix3([0.66, 0.54, 0.42], [0.88, 0.76, 0.58], srnd())
            : [0.54, 0.50, 0.48];
        emitS(
          Math.cos(ang) * rad, by, Math.sin(ang) * rad,
          c[0], c[1], c[2],
          0.36 + srnd() * 0.52,
          0.26 + Math.pow(srnd(), 2.3) * 0.42,
          -1.0, (2.32 - rad) / 0.44
        );
      }

      // 4. Compact, Blazing Radiant Sun with Crisp Balanced HDR Light Source (2,200 splats, bodyId = 0.0)
      // 4a. Concentric radial light-source orbs centered right on the Sun (32 stacked zero-ring Gaussian halos, role = 0.55..0.95)
      for (let k = 0; k < 32; k++) {
        const t = k / 31; // 0 = outer solar illumination halo -> 1 = intense inner white-gold glare
        const sz = 50.0 - t * 39.0; // 50 -> 11 (balanced ~125-190px smooth radiant glow!)
        const c = t < 0.45
          ? mix3([0.96, 0.52, 0.18], [1.0, 0.80, 0.38], t / 0.45)
          : mix3([1.0, 0.80, 0.38], [1.0, 0.99, 0.92], (t - 0.45) / 0.55);
        const al = 0.042 + Math.pow(t, 1.65) * 0.22;
        emitS(
          (srnd() - 0.5) * 0.020,
          (srnd() - 0.5) * 0.020,
          (srnd() - 0.5) * 0.020,
          c[0], c[1], c[2], al, sz,
          0.0, 0.56 + (1.0 - t) * 0.38
        );
      }
      // 4b. Tighter volumetric golden corona & soft solar atmosphere (688 splats, role = 0.62..1.30)
      for (let k = 0; k < 688; k++) {
        const th = srnd() * Math.PI * 2, ph = Math.acos(2 * srnd() - 1);
        const isOuter = k < 340;
        const t = Math.pow(srnd(), isOuter ? 1.45 : 1.70);
        const rr = isOuter ? (0.12 + t * 0.54) : (0.06 + t * 0.22);
        const c = isOuter
          ? mix3([1.0, 0.84, 0.44], [0.92, 0.48, 0.16], t)
          : mix3([1.0, 0.98, 0.88], [1.0, 0.80, 0.40], t);
        emitS(
          Math.sin(ph) * Math.cos(th) * rr,
          Math.cos(ph) * rr * (isOuter ? 0.84 : 0.92),
          Math.sin(ph) * Math.sin(th) * rr,
          c[0], c[1], c[2],
          isOuter ? (Math.pow(1.0 - t, 2.0) * 0.14 + 0.018) : (Math.pow(1.0 - t, 1.8) * 0.29 + 0.028),
          isOuter ? (2.0 + t * 1.6) : (1.2 + t * 1.0),
          0.0, (isOuter ? 0.72 : 0.60) + t * 0.48
        );
      }
      // 4c. Crisp shimmering diffraction starburst rays + subtle horizontal anamorphic solar flare (600 splats, role = 1.6..2.6)
      const rayAngles = [0.18, 0.96, 1.72, 2.52, 3.32, 4.10, 4.88, 5.66, 0.56, 2.12, 3.70, 5.28];
      for (let k = 0; k < 600; k++) {
        if (k < 110) {
          // Subtle cinematic horizontal anamorphic solar light streak crossing the inner ecliptic
          const side = k % 2 === 0 ? 1 : -1;
          const t = Math.pow(srnd(), 1.55);
          const rx = side * (0.07 + t * 0.84);
          const ry = (srnd() - 0.5) * 0.032 * (1.0 - t * 0.65);
          const rz = (srnd() - 0.5) * 0.03;
          const c = mix3([1.0, 0.98, 0.90], [1.0, 0.82, 0.52], t);
          emitS(rx, ry, rz, c[0], c[1], c[2], Math.pow(1.0 - t, 1.5) * 0.42, 0.40 + (1.0 - t) * 0.55, 0.0, 1.62 + t);
        } else {
          const idx = k % rayAngles.length;
          const isMain = idx < 8;
          const rAng = rayAngles[idx] + (srnd() - 0.5) * (isMain ? 0.028 : 0.038);
          const t = Math.pow(srnd(), 1.45);
          const rr = 0.07 + t * (isMain ? (idx % 2 === 0 ? 0.68 : 0.48) : 0.32);
          const lift = (srnd() - 0.5) * 0.048 * (1.0 - t * 0.6);
          const c = mix3([1.0, 0.99, 0.92], [1.0, 0.80, 0.44], t);
          emitS(
            Math.cos(rAng) * rr,
            lift + Math.sin(rAng * 2.0) * rr * 0.34,
            Math.sin(rAng) * rr,
            c[0], c[1], c[2],
            Math.pow(1.0 - t, 1.3) * (isMain ? 0.62 : 0.38),
            0.22 + (1.0 - t) * 0.30,
            0.0, 1.60 + t
          );
        }
      }
      // 4d. Compact blazing white-hot photosphere core (680 splats, radius = 0.135, role = 0.0)
      for (let k = 0; k < 680; k++) {
        const [ux, uy, uz] = fibPoint(k, 680);
        const shell = 0.28 + 0.72 * Math.cbrt(srnd());
        const rr = 0.135 * shell;
        const c = shell < 0.78 ? [1.0, 0.995, 0.98] : mix3([1.0, 0.98, 0.88], [1.0, 0.88, 0.58], (shell - 0.78) / 0.22);
        emitS(ux * rr, uy * rr, uz * rr, c[0], c[1], c[2], 0.98, 0.42 + (1.0 - shell) * 0.16, 0.0, 0.0);
      }
      // 4e. Crisp front-overlay HDR self-luminous light-source flare (200 splats: 16 concentric glare orbs + 184 soft bloom veil)
      for (let k = 0; k < 200; k++) {
        if (k < 16) {
          const t = k / 15; // 0 = tighter soft golden over-glow -> 1 = blazing white-hot center flare
          const sz = 30.0 - t * 20.5; // 30 -> 9.5
          const c = mix3([1.0, 0.84, 0.46], [1.0, 1.0, 0.96], Math.pow(t, 0.75));
          const al = 0.052 + Math.pow(t, 1.8) * 0.25;
          emitS(0.0, 0.0, -0.02, c[0], c[1], c[2], al, sz, 0.0, 0.62 + (1.0 - t) * 0.32);
        } else {
          const th = srnd() * Math.PI * 2, ph = Math.acos(2 * srnd() - 1);
          const t = Math.pow(srnd(), 1.65);
          const rr = t * 0.20;
          const c = mix3([1.0, 0.99, 0.92], [1.0, 0.84, 0.48], t);
          emitS(
            Math.sin(ph) * Math.cos(th) * rr,
            Math.cos(ph) * rr * 0.92,
            Math.sin(ph) * Math.sin(th) * rr,
            c[0], c[1], c[2],
            Math.pow(1.0 - t, 1.7) * 0.25 + 0.022,
            1.25 + t * 1.25,
            0.0, 0.65 + t * 0.45
          );
        }
      }

      // 5. Inner Terrestrial Planets (Mercury, Venus, Earth + Moon, Mars — 1,760 splats)
      // 5a. Mercury (bodyId = 1.0, 160 splats)
      for (let k = 0; k < 160; k++) {
        const [ux, uy, uz, lat, lon] = fibPoint(k, 160);
        const crat = Math.sin(lon * 5 + lat * 7) * 0.5 + 0.5;
        const c = mix3([0.56, 0.54, 0.52], [0.84, 0.82, 0.78], crat);
        emitS(ux * 0.048, uy * 0.048, uz * 0.048, c[0], c[1], c[2], 0.96, 0.92, 1.0, 0.0);
      }
      // 5b. Venus (bodyId = 2.0, 450 splats)
      for (let k = 0; k < 450; k++) {
        const [ux, uy, uz, lat, lon] = fibPoint(k, 450);
        const swirl = Math.sin(lat * 6.5 + Math.cos(lon * 2.0) * 0.8) * 0.5 + 0.5;
        const c = mix3([0.82, 0.58, 0.28], [0.98, 0.88, 0.64], swirl);
        emitS(ux * 0.082, uy * 0.082, uz * 0.082, c[0], c[1], c[2], 0.96, 0.96, 2.0, 0.0);
      }
      // 5c. Earth + Moon (bodyId = 3.0, 750 + 120 splats)
      for (let k = 0; k < 750; k++) {
        const [ux, uy, uz, lat, lon] = fibPoint(k, 750);
        const cont = Math.sin(lon * 2.4 + Math.sin(lat * 3.0)) * Math.cos(lat * 2.2 - 0.3) + Math.sin(lon * 5.0 - lat * 4.0) * 0.35;
        const cloud = Math.sin(lon * 4.2 + lat * 6.0 + Math.cos(lon * 3.0)) * Math.cos(lat * 3.5);
        let c;
        if (Math.abs(uy) > 0.88 || cloud > 0.52) c = [0.94, 0.97, 1.0];
        else if (cont > 0.32) c = mix3([0.28, 0.58, 0.36], [0.72, 0.64, 0.44], srnd());
        else c = mix3([0.14, 0.38, 0.78], [0.28, 0.62, 0.96], srnd());
        emitS(ux * 0.100, uy * 0.100, uz * 0.100, c[0], c[1], c[2], 0.96, 0.96, 3.0, 0.0);
      }
      for (let k = 0; k < 120; k++) {
        const [ux, uy, uz] = fibPoint(k, 120);
        const c = mix3([0.66, 0.68, 0.72], [0.88, 0.90, 0.92], srnd());
        emitS(0.17 + ux * 0.026, 0.02 + uy * 0.026, -0.05 + uz * 0.026, c[0], c[1], c[2], 0.90, 0.76, 3.0, 2.0);
      }
      // 5d. Mars (bodyId = 4.0, 280 splats)
      for (let k = 0; k < 280; k++) {
        const [ux, uy, uz, lat, lon] = fibPoint(k, 280);
        const dark = Math.sin(lon * 3.0 + lat * 2.0) * Math.cos(lat * 3.0) * 0.5 + 0.5;
        const c = uy > 0.90 ? [0.96, 0.95, 0.94] : mix3([0.68, 0.28, 0.16], [0.94, 0.54, 0.32], dark);
        emitS(ux * 0.075, uy * 0.075, uz * 0.075, c[0], c[1], c[2], 0.96, 0.94, 4.0, 0.0);
      }

      // 6. Saturn + Multi-Band Cassini Rings (bodyId = 6.0, 4,500 splats — emitted before closer Jupiter/Uranus)
      for (let k = 0; k < 1750; k++) {
        const [ux, uy, uz, lat, lon] = fibPoint(k, 1750);
        const band = Math.sin(lat * 14.0) * 0.5 + 0.5;
        const fine = Math.sin(lat * 28.0 + Math.sin(lon * 2.0) * 0.2) * 0.25;
        const t = Math.max(0, Math.min(1, band * 0.78 + fine * 0.22 + (Math.abs(uy) > 0.78 ? -0.25 : 0)));
        const c = mix3([0.74, 0.62, 0.44], [0.98, 0.92, 0.72], t);
        emitS(ux * 0.300, uy * 0.274, uz * 0.300, c[0], c[1], c[2], 0.96, 1.05, 6.0, 0.0);
      }
      for (let k = 0; k < 2750; k++) {
        // Multi-band concentric rings with crisp Cassini Division gap (0.595..0.638)!
        const ang = srnd() * Math.PI * 2;
        const p = srnd();
        let rr, c, al;
        if (p < 0.12) {
          rr = 0.395 + srnd() * 0.072;
          c = [0.68, 0.62, 0.54];
          al = 0.44;
        } else if (p < 0.62) {
          rr = 0.470 + srnd() * 0.125;
          const rb = Math.sin(rr * 105.0) * 0.5 + 0.5;
          c = mix3([0.84, 0.76, 0.62], [0.99, 0.95, 0.84], rb);
          al = 0.78;
        } else if (p < 0.94) {
          rr = 0.638 + srnd() * 0.105;
          const ra = Math.sin(rr * 118.0) * 0.5 + 0.5;
          c = mix3([0.72, 0.68, 0.62], [0.90, 0.86, 0.78], ra);
          al = 0.66;
        } else {
          rr = 0.758 + (srnd() - 0.5) * 0.009;
          c = [0.86, 0.82, 0.74];
          al = 0.58;
        }
        emitS(Math.cos(ang) * rr, (srnd() - 0.5) * 0.005, Math.sin(ang) * rr, c[0], c[1], c[2], al, 0.78, 6.0, 1.0);
      }

      // 7. Jupiter + Great Red Spot + 3 Galilean Moons (bodyId = 5.0, 3,700 splats)
      for (let k = 0; k < 3400; k++) {
        const [ux, uy, uz, lat, lon] = fibPoint(k, 3400);
        const turb = Math.sin(lon * 6.0 + lat * 8.0) * 0.055 + Math.cos(lon * 11.0 - lat * 12.0) * 0.028;
        const lW = lat + turb;
        const belt = Math.sin(lW * 13.5);
        const subBelt = Math.cos(lW * 24.0 + Math.sin(lon * 4.0) * 0.35);
        let c;
        if (Math.abs(uy) > 0.80) {
          c = mix3([0.52, 0.48, 0.46], [0.68, 0.62, 0.56], srnd());
        } else if (belt > 0.35) {
          c = mix3([0.92, 0.86, 0.76], [0.99, 0.96, 0.88], Math.max(0, subBelt * 0.5 + 0.5));
        } else if (belt < -0.25) {
          c = mix3([0.62, 0.32, 0.18], [0.84, 0.54, 0.34], subBelt * 0.5 + 0.5);
        } else {
          c = mix3([0.78, 0.56, 0.36], [0.92, 0.80, 0.62], subBelt * 0.5 + 0.5);
        }
        const dLon = Math.atan2(Math.sin(lon - 1.35), Math.cos(lon - 1.35));
        const dLat = lat + 0.38;
        const grsD = Math.hypot(dLon / 0.32, dLat / 0.16);
        if (grsD < 1.0) {
          c = mix3([0.90, 0.34, 0.18], [0.98, 0.62, 0.42], grsD);
        }
        emitS(ux * 0.305, uy * 0.287, uz * 0.305, c[0], c[1], c[2], 0.97, 1.02, 5.0, 0.0);
      }
      const jMoons = [
        { ox: -0.49, oy: 0.02, oz: -0.07, r: 0.030, c: [0.90, 0.86, 0.72] },
        { ox:  0.47, oy: -0.03, oz: 0.14, r: 0.027, c: [0.86, 0.90, 0.96] },
        { ox: -0.65, oy: -0.02, oz: 0.24, r: 0.034, c: [0.76, 0.74, 0.72] },
      ];
      for (const jm of jMoons) {
        for (let k = 0; k < 100; k++) {
          const [ux, uy, uz] = fibPoint(k, 100);
          emitS(jm.ox + ux * jm.r, jm.oy + uy * jm.r, jm.oz + uz * jm.r, jm.c[0], jm.c[1], jm.c[2], 0.92, 0.74, 5.0, 2.0);
        }
      }

      // 8. Uranus + Vertical Rings (~97.8 deg tilt in shader! bodyId = 7.0, 2,300 splats)
      for (let k = 0; k < 1500; k++) {
        const [ux, uy, uz, lat] = fibPoint(k, 1500);
        const haze = Math.sin(lat * 6.0) * 0.5 + 0.5;
        const c = mix3([0.44, 0.80, 0.88], [0.78, 0.95, 0.98], haze * 0.65 + (uy * 0.5 + 0.5) * 0.35);
        emitS(ux * 0.210, uy * 0.210, uz * 0.210, c[0], c[1], c[2], 0.96, 1.00, 7.0, 0.0);
      }
      const uRingR = [0.285, 0.318, 0.352, 0.388];
      for (let k = 0; k < 800; k++) {
        const ang = srnd() * Math.PI * 2;
        const rr = uRingR[k % uRingR.length] + (srnd() - 0.5) * 0.009;
        const c = k % 4 === 3 ? [0.76, 0.88, 0.95] : [0.56, 0.74, 0.86];
        emitS(Math.cos(ang) * rr, (srnd() - 0.5) * 0.004, Math.sin(ang) * rr, c[0], c[1], c[2], 0.64, 0.62, 7.0, 1.0);
      }

      // 9. Foreground Hero Neptune + Triton (emitted LAST for crisp foreground priority — fills to COUNT = 32,400!)
      // 9a. Triton orbiting right beside close-up Neptune's sunlit right limb (350 splats, bodyId = 8.0, role = 2.0)
      for (let k = 0; k < 350; k++) {
        const [ux, uy, uz, lat, lon] = fibPoint(k, 350);
        const mare = Math.sin(lon * 3.2 + lat * 4.5) * Math.cos(lat * 3.0) * 0.5 + 0.5;
        const shade = Math.max(0.28, 0.55 + ux * 0.45 + uy * 0.18);
        const base = mix3([0.56, 0.54, 0.58], [0.88, 0.86, 0.88], mare);
        emitS(0.64 + ux * 0.056, 0.04 + uy * 0.056, 0.14 + uz * 0.056, base[0] * shade, base[1] * shade, base[2] * shade, 0.96, 0.92, 8.0, 2.0);
      }
      // 9b. Close-Up Hero Neptune Sphere (~7,400 splats for silky pinhole-free in-your-face detail, bodyId = 8.0, role = 0.0)
      const LENS_BOKEH_COUNT = 165;
      const nNep = Math.max(1, COUNT - cur - LENS_BOKEH_COUNT);
      for (let k = 0; k < nNep; k++) {
        const [ux, uy, uz, lat, lon] = fibPoint(k, nNep);
        const eddy = Math.sin(lon * 3.0 + lat * 5.0) * 0.075 + Math.cos(lon * 7.0 - lat * 8.0) * 0.032;
        const lW = lat + eddy;
        const band1 = Math.sin(lW * 11.0) * 0.5 + 0.5;
        const band2 = Math.cos(lW * 21.0 + Math.sin(lon * 4.0) * 0.4) * 0.5 + 0.5;
        let c = mix3([0.08, 0.22, 0.62], [0.22, 0.52, 0.94], band1 * 0.65 + band2 * 0.35);
        const brightZone = Math.exp(-Math.pow((lW - 0.18) / 0.26, 2.0)) * 0.42 + Math.exp(-Math.pow((lW + 0.42) / 0.22, 2.0)) * 0.35;
        c = mix3(c, [0.42, 0.72, 0.98], brightZone);

        const wisp1 = Math.exp(-Math.pow((lW - 0.16 - Math.sin(lon * 2.5) * 0.06) / 0.042, 2.0)) * Math.pow(Math.max(0, Math.sin(lon * 2.2 + 0.6)), 3.0);
        const wisp2 = Math.exp(-Math.pow((lW + 0.28 + Math.cos(lon * 3.0) * 0.05) / 0.036, 2.0)) * Math.pow(Math.max(0, Math.cos(lon * 1.8 - 0.4)), 3.5);
        const wisp3 = Math.exp(-Math.pow((lW - 0.54 + Math.sin(lon * 4.0) * 0.04) / 0.038, 2.0)) * Math.pow(Math.max(0, Math.sin(lon * 3.1 + 1.5)), 4.0);
        const wispAmt = Math.min(1.0, (wisp1 + wisp2 + wisp3) * 1.15);
        if (wispAmt > 0.14) {
          c = mix3(c, [0.88, 0.95, 1.0], wispAmt * 0.85);
        }

        const dLon = Math.atan2(Math.sin(lon - 0.55), Math.cos(lon - 0.55));
        const dLat = lat + 0.24;
        const spotD = Math.hypot(dLon / 0.34, dLat / 0.17);
        if (spotD < 1.0) {
          c = mix3([0.04, 0.10, 0.36], c, Math.pow(spotD, 1.5));
        } else if (spotD < 1.32 && dLat < 0.04) {
          c = mix3(c, [0.86, 0.94, 1.0], (1.32 - spotD) * 1.9);
        }

        emitS(ux * 0.390, uy * 0.378, uz * 0.390, c[0], c[1], c[2], 0.97, 1.16, 8.0, 0.0);
      }

      // 10. Near-Lens Scattered Blurred Starlight Bokeh Particles (165 splats drawn LAST right in front of the lens, bodyId = -4.0)
      for (let k = 0; k < LENS_BOKEH_COUNT; k++) {
        // Golden-ratio Halton-like scatter across the full viewport so bokeh feels airy & never clumped
        let vx = (((k + 0.5) * 0.6180339887) % 1.0) * 2.12 - 1.06 + (srnd() - 0.5) * 0.14;
        let vy = (((k + 0.5) / LENS_BOKEH_COUNT) * 1.94 - 0.97) + (srnd() - 0.5) * 0.14;
        // Keep the tight center around the Sun's bright disc uncluttered
        if (Math.hypot(vx, vy - 0.20) < 0.24) {
          vx += vx >= 0 ? 0.30 : -0.30;
        }
        const tier = k < 38 ? 0 : k < 108 ? 1 : 2;
        const dep = tier === 0
          ? 0.78 + srnd() * 0.44
          : tier === 1
            ? 0.86 + srnd() * 0.60
            : 0.90 + srnd() * 0.65;
        const lx = vx * dep * 1.08;
        const ly = vy * dep * 0.606;
        const lz = dep - 2.55;
        const tint = srnd();
        const c = tint > 0.70
          ? mix3([1.0, 0.94, 0.78], [1.0, 0.86, 0.62], srnd())
          : tint > 0.32
            ? mix3([0.66, 0.86, 1.0], [0.88, 0.96, 1.0], srnd())
            : mix3([0.74, 0.68, 1.0], [0.92, 0.88, 1.0], srnd());
        const al = tier === 0
          ? 0.055 + srnd() * 0.075
          : tier === 1
            ? 0.11 + srnd() * 0.13
            : 0.22 + srnd() * 0.22;
        const sz = tier === 0
          ? 3.8 + srnd() * 3.4
          : tier === 1
            ? 1.7 + srnd() * 1.7
            : 0.75 + srnd() * 0.80;
        emitS(lx, ly, lz, c[0], c[1], c[2], al, sz, -4.0, srnd());
      }
    } else if (id === "ASTROLABE") {
      // 3DGS CELESTIAL ASTROLABE (天体浑天仪): Geodesic crystal icosahedron core + 5 independently precessing engraved gimbal rings + rete star-daggers
      let aSeed = 211;
      const arnd = () => {
        aSeed = (aSeed * 1664525 + 1013904223) >>> 0;
        return aSeed / 4294967296;
      };
      let cur = 0;
      const emitA = (x, y, z, r, g, b, a, sz, ph, role) => {
        if (cur >= COUNT) return;
        pos[cur * 3] = x; pos[cur * 3 + 1] = y; pos[cur * 3 + 2] = z;
        col[cur * 4] = r; col[cur * 4 + 1] = g; col[cur * 4 + 2] = b; col[cur * 4 + 3] = a;
        size[cur] = sz;
        fin[cur * 2] = ph; fin[cur * 2 + 1] = role;
        cur++;
      };

      // 1. Central Geodesic Icosahedron Wireframe & Sapphire Plasma Core (14%, role = 0.0)
      const phi = (1 + Math.sqrt(5)) * 0.5;
      const rawV = [
        [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
        [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
        [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1],
      ];
      const coreR = 0.35;
      const icoV = rawV.map(([vx, vy, vz]) => {
        const l = Math.hypot(vx, vy, vz);
        return [(vx / l) * coreR, (vy / l) * coreR, (vz / l) * coreR];
      });
      const icoEdges = [];
      for (let i = 0; i < icoV.length; i++) {
        for (let j = i + 1; j < icoV.length; j++) {
          const d = Math.hypot(icoV[i][0] - icoV[j][0], icoV[i][1] - icoV[j][1], icoV[i][2] - icoV[j][2]);
          if (d < coreR * 1.15) icoEdges.push([icoV[i], icoV[j]]);
        }
      }
      const nCore = Math.floor(COUNT * 0.14);
      for (let k = 0; k < nCore; k++) {
        if (k < nCore * 0.58) {
          // Crisp crystalline icosahedron edges & vertex jewels
          const edge = icoEdges[k % icoEdges.length];
          const t = arnd();
          const ex = edge[0][0] + (edge[1][0] - edge[0][0]) * t + (arnd() - 0.5) * 0.012;
          const ey = edge[0][1] + (edge[1][1] - edge[0][1]) * t + (arnd() - 0.5) * 0.012;
          const ez = edge[0][2] + (edge[1][2] - edge[0][2]) * t + (arnd() - 0.5) * 0.012;
          const isVert = t < 0.08 || t > 0.92;
          const c = isVert ? [0.94, 0.99, 1.0] : mix3([0.36, 0.92, 1.0], [0.68, 0.56, 1.0], Math.abs(t - 0.5) * 2);
          emitA(ex, ey, ez, c[0], c[1], c[2], isVert ? 0.95 : 0.78, isVert ? 0.68 : 0.48, t * 6.28, 0.0);
        } else {
          // Glowing inner sapphire plasma heart
          const th = arnd() * Math.PI * 2, ph = Math.acos(2 * arnd() - 1);
          const isSheer = arnd() < 0.42;
          const rr = isSheer ? (0.14 + arnd() * 0.16) : Math.pow(arnd(), 0.72) * 0.16;
          const c = isSheer ? [0.30, 0.58, 1.0] : mix3([0.95, 0.99, 1.0], [0.42, 0.92, 1.0], rr / 0.16);
          emitA(
            Math.sin(ph) * Math.cos(th) * rr,
            Math.cos(ph) * rr,
            Math.sin(ph) * Math.sin(th) * rr,
            c[0], c[1], c[2], isSheer ? 0.11 : 0.86, isSheer ? 1.85 : 0.52, th, 0.0
          );
        }
      }

      // 2. Ring 1 — Inner Precision Meridian Ring (XY plane, 16%, role = 1.0)
      const nR1 = Math.floor(COUNT * 0.16);
      for (let k = 0; k < nR1; k++) {
        let th = arnd() * Math.PI * 2;
        let rad = 0.56, zOff = (arnd() - 0.5) * 0.045, c, al = 0.80, sz = 0.50;
        if (k < nR1 * 0.56) {
          // Dual precision rails
          const rail = k % 2 === 0 ? 0.535 : 0.595;
          rad = rail + (arnd() - 0.5) * 0.012;
          c = mix3([0.36, 0.92, 1.0], [0.52, 0.66, 1.0], Math.sin(th * 2) * 0.5 + 0.5);
        } else if (k < nR1 * 0.86) {
          // 36 engraved radial degree ticks
          const tick = k % 36;
          th = (tick / 36) * Math.PI * 2 + (arnd() - 0.5) * 0.008;
          const isMajor = tick % 3 === 0;
          rad = (isMajor ? 0.49 : 0.525) + arnd() * (isMajor ? 0.125 : 0.075);
          c = isMajor ? [0.92, 0.98, 1.0] : [0.46, 0.86, 1.0];
          al = isMajor ? 0.92 : 0.72;
          sz = isMajor ? 0.52 : 0.44;
        } else {
          // 4 inward cardinal diamond pointers
          const card = k % 4;
          const baseTh = (card / 4) * Math.PI * 2;
          const t = arnd();
          th = baseTh + (arnd() - 0.5) * 0.065 * (1 - t);
          rad = 0.53 - t * 0.11;
          c = [0.86, 0.96, 1.0];
          al = 0.94;
          sz = 0.54;
        }
        emitA(Math.cos(th) * rad, Math.sin(th) * rad, zOff, c[0], c[1], c[2], al, sz, th, 1.0);
      }

      // 3. Ring 2 — Wide Tilted Ecliptic Zodiac Band (XZ tilted 0.41 rad around X, 22%, role = 2.0)
      const nR2 = Math.floor(COUNT * 0.22);
      const ca2 = Math.cos(0.41), sa2 = Math.sin(0.41);
      for (let k = 0; k < nR2; k++) {
        let th = arnd() * Math.PI * 2, rad = 0.86, ly = 0, c, al = 0.76, sz = 0.52;
        if (k < nR2 * 0.34) {
          // Raised luminous upper & lower beveled rims
          const edgeSign = k % 2 === 0 ? 1 : -1;
          rad = 0.86 + (arnd() - 0.5) * 0.018;
          ly = edgeSign * 0.105 + (arnd() - 0.5) * 0.014;
          c = mix3([0.46, 0.86, 1.0], [0.76, 0.56, 1.0], Math.sin(th * 3) * 0.5 + 0.5);
          al = 0.88;
        } else if (k < nR2 * 0.62) {
          // 72 engraved zodiac degree graduations & sheer interior band
          const isTick = arnd() < 0.55;
          if (isTick) {
            th = (Math.floor(arnd() * 72) / 72) * Math.PI * 2 + (arnd() - 0.5) * 0.005;
            ly = (arnd() - 0.5) * 0.195;
            c = [0.68, 0.84, 1.0];
            al = 0.68;
            sz = 0.44;
          } else {
            ly = (arnd() - 0.5) * 0.20;
            c = mix3([0.20, 0.46, 0.96], [0.54, 0.38, 0.96], Math.sin(th * 2 + 1.0) * 0.5 + 0.5);
            al = 0.14;
            sz = 1.45;
          }
        } else {
          // 12 ornate Zodiac Star-Medallions spaced evenly around the ecliptic band
          const zIdx = k % 12;
          const baseTh = (zIdx / 12) * Math.PI * 2;
          const sub = arnd();
          if (sub < 0.55) {
            // Circular medallion bezel
            const ma = arnd() * Math.PI * 2;
            th = baseTh + Math.cos(ma) * 0.088;
            ly = Math.sin(ma) * 0.072;
            rad = 0.872;
            c = mix3([0.76, 0.58, 1.0], [0.46, 0.92, 1.0], zIdx / 12);
            al = 0.86;
          } else {
            // 4-point celestial star burst inside each medallion
            const arm = k % 4;
            const t = arnd();
            const aStar = arm * (Math.PI * 0.5);
            th = baseTh + Math.cos(aStar) * t * 0.068;
            ly = Math.sin(aStar) * t * 0.056;
            rad = 0.882;
            c = [0.95, 0.98, 1.0];
            al = 0.96;
            sz = 0.54;
          }
        }
        const lx = Math.cos(th) * rad, lz = Math.sin(th) * rad;
        emitA(lx, ly * ca2 - lz * sa2, ly * sa2 + lz * ca2, c[0], c[1], c[2], al, sz, th, 2.0);
      }

      // 4. Ring 3 — Tilted Orthogonal Armillary Ring & Polar Axis Spires (YZ tilted 0.55 rad around Z, 16%, role = 3.0)
      const nR3 = Math.floor(COUNT * 0.16);
      const cb3 = Math.cos(0.55), sb3 = Math.sin(0.55);
      for (let k = 0; k < nR3; k++) {
        let lx = 0, ly = 0, lz = 0, th = arnd() * Math.PI * 2, c, al = 0.78, sz = 0.50;
        if (k < nR3 * 0.62) {
          const rail = k % 2 === 0 ? 1.045 : 1.105;
          const rad = rail + (arnd() - 0.5) * 0.012;
          lx = (arnd() - 0.5) * 0.044;
          ly = Math.cos(th) * rad;
          lz = Math.sin(th) * rad;
          c = mix3([0.52, 0.44, 0.98], [0.84, 0.54, 0.98], Math.sin(th * 3) * 0.5 + 0.5);
        } else if (k < nR3 * 0.84) {
          // 24 rune-like radial crossbars linking the dual rails
          th = ((k % 24) / 24) * Math.PI * 2 + (arnd() - 0.5) * 0.008;
          const rad = 1.03 + arnd() * 0.095;
          lx = (arnd() - 0.5) * 0.05;
          ly = Math.cos(th) * rad;
          lz = Math.sin(th) * rad;
          c = [0.76, 0.84, 1.0];
          al = 0.86;
          sz = 0.46;
        } else {
          // Dual slender Polar Axis Spires pointing inward toward the crystal core
          const pole = k % 2 === 0 ? 1 : -1;
          const t = arnd();
          const rad = 0.42 + t * 0.66;
          const thick = (1 - Math.abs(t - 0.5)) * 0.016;
          const aP = arnd() * Math.PI * 2;
          lx = Math.cos(aP) * thick;
          ly = pole * rad;
          lz = Math.sin(aP) * thick;
          th = pole > 0 ? 0 : Math.PI;
          c = mix3([0.92, 0.98, 1.0], [0.46, 0.86, 1.0], t);
          al = 0.92;
          sz = 0.52;
        }
        emitA(lx * cb3 - ly * sb3, lx * sb3 + ly * cb3, lz, c[0], c[1], c[2], al, sz, th, 3.0);
      }

      // 5. Ring 4 — Sweeping Astrolabe Rete (Outer Frame + Eccentric Ecliptic + 8 Curved Star-Daggers, XZ tilted -0.48 rad, 14%, role = 4.0)
      const nR4 = Math.floor(COUNT * 0.14);
      const cg4 = Math.cos(-0.48), sg4 = Math.sin(-0.48);
      for (let k = 0; k < nR4; k++) {
        let lx = 0, ly = (arnd() - 0.5) * 0.025, lz = 0, th = arnd() * Math.PI * 2, c, al = 0.78, sz = 0.50;
        if (k < nR4 * 0.42) {
          // Outer Rete circular bezel
          const rad = 1.24 + (arnd() - 0.5) * 0.024;
          lx = Math.cos(th) * rad;
          lz = Math.sin(th) * rad;
          c = mix3([0.30, 0.90, 0.94], [0.54, 0.72, 1.0], Math.sin(th * 2) * 0.5 + 0.5);
        } else if (k < nR4 * 0.74) {
          // Iconic off-center Eccentric Ecliptic Circle inside the Rete
          const rad = 0.78 + (arnd() - 0.5) * 0.022;
          lx = 0.28 + Math.cos(th) * rad;
          lz = Math.sin(th) * rad;
          c = mix3([0.62, 0.88, 1.0], [0.76, 0.58, 1.0], Math.cos(th) * 0.5 + 0.5);
          al = 0.84;
        } else {
          // 8 sweeping S-curved Star-Pointer Daggers pointing to bright star jewels!
          const dag = k % 8;
          const baseA = (dag / 8) * Math.PI * 2 + 0.22;
          const t = arnd(); // 0 outer rim .. 1 sharp jewel tip
          const rCur = 1.23 - t * 0.44;
          const curl = Math.sin(t * Math.PI) * 0.14 * (dag % 2 === 0 ? 1 : -1);
          const aCur = baseA + curl;
          const wTip = (1 - t) * 0.026;
          lx = Math.cos(aCur) * rCur + (arnd() - 0.5) * wTip;
          lz = Math.sin(aCur) * rCur + (arnd() - 0.5) * wTip;
          th = aCur;
          const isTip = t > 0.88;
          c = isTip ? [0.96, 0.99, 1.0] : mix3([0.34, 0.86, 0.98], [0.80, 0.62, 1.0], t);
          al = isTip ? 0.98 : 0.82;
          sz = isTip ? 0.72 : 0.48;
        }
        emitA(lx, ly * cg4 - lz * sg4, ly * sg4 + lz * cg4, c[0], c[1], c[2], al, sz, th, 4.0);
      }

      // 6. Ring 5 — Grand Outer Horizon Compass Halo & 8 Cardinal Beacons (XZ plane, 12%, role = 5.0)
      const nR5 = Math.floor(COUNT * 0.12);
      for (let k = 0; k < nR5; k++) {
        let th = arnd() * Math.PI * 2, rad = 1.44, ly = (arnd() - 0.5) * 0.024, c, al = 0.74, sz = 0.50;
        if (k < nR5 * 0.66) {
          const rail = k % 2 === 0 ? 1.40 : 1.47;
          rad = rail + (arnd() - 0.5) * 0.014;
          c = mix3([0.26, 0.52, 0.96], [0.58, 0.48, 0.98], Math.sin(th * 4) * 0.5 + 0.5);
        } else if (k < nR5 * 0.90) {
          // 8 architectural diamond compass beacons protruding from horizon ring
          const idx = k % 8;
          const baseA = (idx / 8) * Math.PI * 2;
          const t = arnd();
          const span = (1 - Math.abs(t - 0.5) * 2) * 0.045;
          th = baseA + (arnd() - 0.5) * span;
          rad = 1.42 + t * 0.22;
          ly = (arnd() - 0.5) * 0.032 * (1 - t);
          c = idx % 2 === 0 ? [0.92, 0.98, 1.0] : [0.46, 0.88, 1.0];
          al = 0.94;
          sz = 0.56;
        } else {
          // 6 miniature orbiting crystal satellite beads
          const sat = k % 6;
          const sA = (sat / 6) * Math.PI * 2 + 0.52;
          const u1 = arnd() * Math.PI * 2, u2 = Math.acos(2 * arnd() - 1);
          const sr = 0.038 * Math.cbrt(arnd());
          const sx = Math.cos(sA) * 1.56 + Math.sin(u2) * Math.cos(u1) * sr;
          const sy = Math.cos(u2) * sr;
          const sz0 = Math.sin(sA) * 1.56 + Math.sin(u2) * Math.sin(u1) * sr;
          emitA(sx, sy, sz0, 0.78, 0.94, 1.0, 0.95, 0.56, sA, 5.0);
          continue;
        }
        emitA(Math.cos(th) * rad, ly, Math.sin(th) * rad, c[0], c[1], c[2], al, sz, th, 5.0);
      }

      // 7. Ambient Celestial Star-Map Field (6%, role = -1.0)
      while (cur < COUNT) {
        const th = arnd() * Math.PI * 2, ph = Math.acos(2 * arnd() - 1);
        const rr = 1.38 + Math.pow(arnd(), 0.65) * 1.35;
        const c = arnd() > 0.45 ? [0.84, 0.94, 1.0] : [0.68, 0.58, 1.0];
        emitA(
          Math.sin(ph) * Math.cos(th) * rr * 1.25,
          Math.cos(ph) * rr * 0.95,
          Math.sin(ph) * Math.sin(th) * rr,
          c[0], c[1], c[2], 0.52 + arnd() * 0.42, 0.34 + arnd() * 0.24, arnd() * 6.28, -1.0
        );
      }
    } else if (id === "HOPF") {
      // 3DGS 4D HOPF FIBRATION (四维霍普夫纤维丛): Exact S^3 -> S^2 Stereographic Projection with Real-Time 4D Clifford Rotation!
      let hSeed = 317;
      const hrnd = () => {
        hSeed = (hSeed * 1664525 + 1013904223) >>> 0;
        return hSeed / 4294967296;
      };
      let cur = 0;
      const emitH = (x, y, z, r, g, b, a, sz, ph, shell) => {
        if (cur >= COUNT) return;
        pos[cur * 3] = x; pos[cur * 3 + 1] = y; pos[cur * 3 + 2] = z;
        col[cur * 4] = r; col[cur * 4 + 1] = g; col[cur * 4 + 2] = b; col[cur * 4 + 3] = a;
        size[cur] = sz;
        fin[cur * 2] = ph; fin[cur * 2 + 1] = shell;
        cur++;
      };

      const shells = [
        { eta: 0.42, fibers:  8, share: 0.14, sNorm: 0.08, cA: [0.68, 0.98, 1.00], cB: [0.22, 0.90, 0.98] },
        { eta: 0.72, fibers: 12, share: 0.20, sNorm: 0.30, cA: [0.22, 0.90, 0.98], cB: [0.26, 0.56, 1.00] },
        { eta: 1.02, fibers: 16, share: 0.24, sNorm: 0.54, cA: [0.28, 0.54, 1.00], cB: [0.64, 0.42, 1.00] },
        { eta: 1.30, fibers: 18, share: 0.22, sNorm: 0.78, cA: [0.62, 0.40, 1.00], cB: [0.92, 0.46, 0.94] },
        { eta: 1.52, fibers: 12, share: 0.13, sNorm: 0.98, cA: [0.78, 0.42, 0.98], cB: [0.40, 0.88, 1.00] },
      ];

      for (const sh of shells) {
        const nS = Math.floor(COUNT * sh.share);
        const aC = Math.cos(sh.eta * 0.5);
        const bC = Math.sin(sh.eta * 0.5);
        for (let k = 0; k < nS; k++) {
          const fIdx = k % sh.fibers;
          const phiBase = (fIdx / sh.fibers) * Math.PI * 2 + sh.sNorm * 0.65;
          const xi = hrnd() * Math.PI * 2;
          const isSheer = hrnd() < 0.14;
          const jAmp = isSheer ? 0.018 : 0.0048;
          const phi = phiBase + (hrnd() - 0.5) * jAmp * 1.4;

          const x1 = aC * Math.cos(xi);
          const y1 = aC * Math.sin(xi);
          const x2 = bC * Math.cos(xi + phi);
          const y2 = bC * Math.sin(xi + phi);
          const d = Math.max(0.32, 1.0 - y2);

          const px = (x1 / d) * 0.62 + (hrnd() - 0.5) * jAmp;
          const py = (y1 / d) * 0.62 + (hrnd() - 0.5) * jAmp;
          const pz = (x2 / d) * 0.62 + (hrnd() - 0.5) * jAmp;

          // Distinct jewel hue per linked fiber so interlocking Villarceau rings read with razor clarity!
          const fiberTint = (fIdx % 2 === 0 ? 0.2 : 0.8) * 0.55 + (Math.sin(phiBase + xi * 0.5) * 0.5 + 0.5) * 0.45;
          const c = mix3(sh.cA, sh.cB, fiberTint);
          emitH(
            px, py, pz,
            c[0], c[1], c[2],
            isSheer ? 0.11 : (0.86 - sh.sNorm * 0.12),
            isSheer ? 1.55 : (0.56 - sh.sNorm * 0.06),
            xi + phiBase * 0.5, sh.sNorm
          );
        }
      }

      // Central Luminous Axial Hopf Fiber threading the eye of all nested tori (3%)
      const nAxis = Math.floor(COUNT * 0.03);
      for (let k = 0; k < nAxis; k++) {
        const xi = hrnd() * Math.PI * 2;
        const aC = Math.cos(0.06), bC = Math.sin(0.06);
        const x1 = aC * Math.cos(xi), y1 = aC * Math.sin(xi);
        const x2 = bC * Math.cos(xi), y2 = bC * Math.sin(xi);
        const d = 1.0 - y2;
        const px = (x1 / d) * 0.62 + (hrnd() - 0.5) * 0.012;
        const py = (y1 / d) * 0.62 + (hrnd() - 0.5) * 0.012;
        const pz = (x2 / d) * 0.62 + (hrnd() - 0.5) * 0.012;
        emitH(px, py, pz, 0.94, 0.99, 1.0, 0.94, 0.60, xi, 0.0);
      }

      // Subtle Ambient 4D Stardust (4%, shell = -1.0)
      while (cur < COUNT) {
        const th = hrnd() * Math.PI * 2, ph = Math.acos(2 * hrnd() - 1);
        const rr = 0.85 + Math.pow(hrnd(), 0.65) * 1.65;
        const c = hrnd() > 0.5 ? [0.46, 0.92, 1.0] : [0.80, 0.56, 1.0];
        emitH(
          Math.sin(ph) * Math.cos(th) * rr * 1.25,
          Math.cos(ph) * rr * 0.98,
          Math.sin(ph) * Math.sin(th) * rr,
          c[0], c[1], c[2], 0.44 + hrnd() * 0.36, 0.36 + hrnd() * 0.22, hrnd() * 6.28, -1.0
        );
      }
    } else if (id === "LOTUS") {
      // 3DGS SACRED CRYSTAL LOTUS (量子星莲): 62 individually sculpted Fibonacci petals in 5 blooming tiers + stamen crown + 12-fold cymatic mandala
      let lSeed = 521;
      const lrnd = () => {
        lSeed = (lSeed * 1664525 + 1013904223) >>> 0;
        return lSeed / 4294967296;
      };
      let cur = 0;
      const emitL = (x, y, z, r, g, b, a, sz, ph, role) => {
        if (cur >= COUNT) return;
        pos[cur * 3] = x; pos[cur * 3 + 1] = y; pos[cur * 3 + 2] = z;
        col[cur * 4] = r; col[cur * 4 + 1] = g; col[cur * 4 + 2] = b; col[cur * 4 + 3] = a;
        size[cur] = sz;
        fin[cur * 2] = ph; fin[cur * 2 + 1] = role;
        cur++;
      };

      // 1. 5 Concentric Fibonacci Tiers of 62 Doubly-Curved 3D Crystal Petals (62%, role = tier + u * 0.92)
      const tiers = [
        { idx: 0, count:  6, len: 0.46, width: 0.21, baseR: 0.080, tilt: 0.24, off: 0.00, share: 0.08, cBase: [0.58, 0.38, 0.98], cTip: [0.94, 0.98, 1.00] },
        { idx: 1, count:  8, len: 0.62, width: 0.26, baseR: 0.125, tilt: 0.50, off: 0.39, share: 0.11, cBase: [0.48, 0.42, 0.98], cTip: [0.90, 0.62, 0.96] },
        { idx: 2, count: 12, len: 0.80, width: 0.30, baseR: 0.170, tilt: 0.78, off: 0.18, share: 0.14, cBase: [0.34, 0.52, 0.98], cTip: [0.54, 0.94, 1.00] },
        { idx: 3, count: 16, len: 0.98, width: 0.33, baseR: 0.215, tilt: 1.06, off: 0.52, share: 0.15, cBase: [0.24, 0.46, 0.94], cTip: [0.42, 0.90, 1.00] },
        { idx: 4, count: 20, len: 1.15, width: 0.35, baseR: 0.260, tilt: 1.34, off: 0.26, share: 0.14, cBase: [0.20, 0.34, 0.84], cTip: [0.74, 0.56, 1.00] },
      ];
      const baseY = -0.18;
      for (const tr of tiers) {
        const nT = Math.floor(COUNT * tr.share);
        const cTilt = Math.cos(tr.tilt), sTilt = Math.sin(tr.tilt);
        for (let k = 0; k < nT; k++) {
          const pIdx = k % tr.count;
          const th = (pIdx / tr.count) * Math.PI * 2 + tr.off;
          const ct = Math.cos(th), st = Math.sin(th);
          const pick = lrnd();
          const isRim = pick < 0.28;
          const isSheer = !isRim && pick < 0.54;
          const u = Math.pow(lrnd(), 0.78); // 0 base .. 1 acuminate pointed tip
          let v;
          if (isRim) {
            v = lrnd() < 0.72 ? (lrnd() > 0.5 ? 0.96 : -0.96) + (lrnd() - 0.5) * 0.08 : (lrnd() - 0.5) * 0.12;
          } else {
            v = lrnd() * 2 - 1;
          }
          // Parametric lotus petal: rounded belly tapering to sharp pointed tip + concave cup + graceful arch
          const wProf = Math.sin(Math.pow(u, 0.72) * Math.PI) * (1.0 - 0.10 * u);
          const localTan = v * wProf * tr.width * 0.5;
          const cup = (1.0 - v * v) * 0.095 * Math.sin(u * Math.PI);
          const arch = Math.sin(u * Math.PI * 0.85) * 0.12 - u * u * 0.08;
          // Local frame before hinge tilt: along +Y (vertical petal), cup/arch along radial +R
          const lUp = u * tr.len;
          const lOut = arch + cup;
          // Hinge tilt outward from vertical by tr.tilt
          const dr = lUp * sTilt + lOut * cTilt;
          const dy = lUp * cTilt - lOut * sTilt;
          const rad = tr.baseR + dr;
          const px = rad * ct - localTan * st;
          const pz = rad * st + localTan * ct;
          const py = baseY + dy;

          let c, al, sz;
          if (isRim) {
            c = mix3(tr.cTip, [0.96, 0.99, 1.0], u * 0.65 + 0.35);
            al = 0.94;
            sz = 0.52;
          } else if (isSheer) {
            c = mix3(tr.cBase, tr.cTip, u * 0.78);
            al = 0.14 + lrnd() * 0.07;
            sz = 1.75 + lrnd() * 0.85;
          } else {
            const vein = Math.pow(Math.cos(v * Math.PI * 3.5) * 0.5 + 0.5, 4.0);
            c = mix3(tr.cBase, tr.cTip, Math.min(1, u * 0.85 + vein * 0.25));
            al = 0.72 + u * 0.22;
            sz = 0.54;
          }
          emitL(px, py, pz, c[0], c[1], c[2], al, sz, th, tr.idx + u * 0.92);
        }
      }

      // 2. Luminous Stamen Crown & Floating Crystal Seed Heart (12%, role = 5.5)
      const nStam = Math.floor(COUNT * 0.12);
      for (let k = 0; k < nStam; k++) {
        if (k < nStam * 0.68) {
          // 48 graceful arcing stamen filaments topped with glowing pollen gems
          const fIdx = k % 48;
          const th = fIdx * golden;
          const ringF = 0.45 + 0.55 * (fIdx / 48);
          const t = lrnd();
          const rad = 0.04 + Math.sin(t * Math.PI * 0.65) * 0.24 * ringF;
          const py = -0.14 + t * (0.36 - ringF * 0.08);
          const isGem = t > 0.86;
          const c = isGem ? [0.95, 0.99, 1.0] : mix3([0.52, 0.48, 1.0], [0.40, 0.94, 1.0], t);
          emitL(Math.cos(th) * rad, py, Math.sin(th) * rad, c[0], c[1], c[2], isGem ? 0.96 : 0.76, isGem ? 0.66 : 0.42, th, 5.5);
        } else {
          // Floating crystalline octahedron heart suspended in the lotus center
          const sx = lrnd() > 0.5 ? 1 : -1, sy = lrnd() > 0.5 ? 1 : -1, sz0 = lrnd() > 0.5 ? 1 : -1;
          let u1 = lrnd(), u2 = lrnd();
          if (u1 + u2 > 1) { u1 = 1 - u1; u2 = 1 - u2; }
          const u3 = 1 - u1 - u2;
          const hr = 0.125;
          const px = sx * u1 * hr, py = 0.12 + sy * u2 * hr * 1.35, pz = sz0 * u3 * hr;
          const isEdge = u1 < 0.08 || u2 < 0.08 || u3 < 0.08;
          const c = isEdge ? [0.95, 0.99, 1.0] : mix3([0.46, 0.94, 1.0], [0.80, 0.56, 1.0], u2);
          emitL(px, py, pz, c[0], c[1], c[2], isEdge ? 0.95 : 0.64, isEdge ? 0.54 : 0.46, u1 * 6.28, 5.5);
        }
      }

      // 3. 12-Fold Cymatic Resonance Mandala Base (20%, role = 6.5)
      const nMand = Math.floor(COUNT * 0.20);
      const mandEnd = cur + nMand;
      let attempts = 0;
      while (cur < mandEnd && attempts < nMand * 8) {
        attempts++;
        const th = lrnd() * Math.PI * 2;
        const rr = 0.38 + Math.sqrt(lrnd()) * 1.50;
        // Chladni / Cymatic 12-fold interference pattern + sacred concentric geometry rings
        const chladni = Math.abs(Math.sin(6.0 * th) * Math.sin(rr * 5.2) + 0.62 * Math.cos(12.0 * th) * Math.cos(rr * 3.6));
        const ringDist = Math.min(Math.abs(rr - 0.68), Math.abs(rr - 1.10), Math.abs(rr - 1.50), Math.abs(rr - 1.84));
        const starDist = Math.abs(rr - (1.28 + 0.22 * Math.cos(12.0 * th)));
        if (chladni < 0.20 || ringDist < 0.022 || starDist < 0.026) {
          const rNorm = (rr - 0.38) / 1.50;
          const isRing = ringDist < 0.022 || starDist < 0.026;
          const c = isRing
            ? mix3([0.46, 0.92, 1.0], [0.82, 0.56, 1.0], rNorm)
            : mix3([0.24, 0.54, 0.98], [0.58, 0.42, 0.96], rNorm);
          const fade = Math.max(0.24, 1.0 - Math.pow(rNorm, 2.0) * 0.58);
          emitL(Math.cos(th) * rr, -0.35 + (lrnd() - 0.5) * 0.014, Math.sin(th) * rr, c[0], c[1], c[2], (isRing ? 0.90 : 0.72) * fade, isRing ? 0.54 : 0.50, th, 6.5);
        }
      }

      // 4. Ascending Spiral Starlight Pollen Spores (6%, role = -1.0)
      while (cur < COUNT) {
        const ph = lrnd();
        const c = lrnd() > 0.45 ? [0.58, 0.95, 1.0] : [0.88, 0.62, 1.0];
        emitL(0, 0, 0, c[0], c[1], c[2], 0.78, 0.38 + lrnd() * 0.26, ph, -1.0);
      }
    } else if (id === "JELLYFISH") {
      // 3DGS BIOLUMINESCENT DEEP-SEA JELLYFISH (发光水母): Translucent pulsing bell + glowing radial ribs + 18 cascading silk tentacles
      let jSeed = 77;
      const jrnd = () => {
        jSeed = (jSeed * 1664525 + 1013904223) >>> 0;
        return jSeed / 4294967296;
      };
      let cur = 0;
      const emitJ = (x, y, z, r, g, b, a, sz, ph, role) => {
        if (cur >= COUNT) return;
        pos[cur * 3] = x; pos[cur * 3 + 1] = y; pos[cur * 3 + 2] = z;
        col[cur * 4] = r; col[cur * 4 + 1] = g; col[cur * 4 + 2] = b; col[cur * 4 + 3] = a;
        size[cur] = sz;
        fin[cur * 2] = ph; fin[cur * 2 + 1] = role;
        cur++;
      };

      // 1. Translucent Glowing Umbrella Bell (42%, role = 0..1)
      const nBell = Math.floor(COUNT * 0.42);
      for (let k = 0; k < nBell; k++) {
        const isRib = k < nBell * 0.24;
        const isSheer = !isRib && jrnd() < 0.36;
        const t = Math.pow(jrnd(), 0.72); // 0 apex .. 1 rim
        const ribIdx = k % 16;
        const ang = isRib
          ? (ribIdx / 16) * Math.PI * 2 + (jrnd() - 0.5) * 0.055
          : jrnd() * Math.PI * 2;
        const scallop = 1.0 + 0.07 * Math.sin(ang * 16) * Math.pow(t, 2.2);
        const rad = Math.sin(t * Math.PI * 0.62) * 0.88 * scallop;
        const y = 0.28 + Math.cos(t * Math.PI * 0.68) * 0.62 + (jrnd() - 0.5) * 0.025;
        const shell = isSheer ? (0.85 + jrnd() * 0.18) : (0.96 + (jrnd() - 0.5) * 0.05);
        const x = Math.cos(ang) * rad * shell;
        const z = Math.sin(ang) * rad * shell;
        let c;
        if (isRib) {
          c = mix3([0.62, 0.96, 1.0], [0.84, 0.62, 1.0], t);
          emitJ(x, y, z, c[0], c[1], c[2], 0.86, 0.62, ang, t);
        } else if (isSheer) {
          c = mix3([0.16, 0.58, 0.96], [0.58, 0.38, 0.96], t);
          emitJ(x, y, z, c[0], c[1], c[2], 0.08 + jrnd() * 0.06, 1.85 + jrnd() * 1.15, ang, t);
        } else {
          c = t < 0.45
            ? mix3([0.46, 0.88, 1.0], [0.34, 0.62, 0.98], t / 0.45)
            : mix3([0.34, 0.62, 0.98], [0.76, 0.50, 0.98], (t - 0.45) / 0.55);
          emitJ(x, y, z, c[0], c[1], c[2], 0.64 + t * 0.24, 0.56, ang, t);
        }
      }

      // 2. Ruffled Translucent Oral Arms (inner frilled curtains, 20%, role = 1.1..2.1)
      const nOral = Math.floor(COUNT * 0.20);
      for (let k = 0; k < nOral; k++) {
        const arm = k % 4;
        const baseAng = (arm / 4) * Math.PI * 2 + 0.4;
        const t = jrnd(); // 0 top .. 1 bottom
        const ruffle = Math.sin(t * 22.0 + arm * 1.7) * (0.14 * (1 - t * 0.5));
        const rBase = (0.12 + (1 - t) * 0.14) + ruffle;
        const spiralA = baseAng + t * 1.8 + (jrnd() - 0.5) * 0.45;
        const x = Math.cos(spiralA) * rBase;
        const z = Math.sin(spiralA) * rBase;
        const y = 0.24 - t * 1.38;
        const isSheer = jrnd() < 0.32;
        const c = mix3([0.74, 0.56, 1.0], [0.36, 0.86, 1.0], t);
        emitJ(x, y, z, c[0], c[1], c[2], isSheer ? 0.10 : (0.70 - t * 0.28), isSheer ? 1.55 : 0.56, baseAng, 1.1 + t);
      }

      // 3. 18 Long Flowing Bioluminescent Tentacles (28%, role = 1.1..2.6)
      const nTent = Math.floor(COUNT * 0.28);
      for (let k = 0; k < nTent; k++) {
        const idx = k % 18;
        const ang = (idx / 18) * Math.PI * 2;
        const t = jrnd();
        const maxLen = 1.25 + (idx % 3) * 0.28;
        const rad = (0.58 + (idx % 2) * 0.16) * (1 - t * 0.26);
        const x = Math.cos(ang) * rad + (jrnd() - 0.5) * 0.025;
        const z = Math.sin(ang) * rad + (jrnd() - 0.5) * 0.025;
        const y = 0.02 - t * maxLen;
        const c = t < 0.5
          ? mix3([0.34, 0.86, 1.0], [0.56, 0.54, 1.0], t * 2)
          : mix3([0.56, 0.54, 1.0], [0.84, 0.52, 0.96], (t - 0.5) * 2);
        emitJ(x, y, z, c[0], c[1], c[2], Math.max(0.18, 0.82 - t * 0.58), 0.52 - t * 0.14, ang, 1.1 + t * 1.45);
      }

      // 4. Deep-sea Bioluminescent Plankton Motes (10%, role = -1.0)
      while (cur < COUNT) {
        const th = jrnd() * Math.PI * 2, ph = Math.acos(2 * jrnd() - 1);
        const rr = 0.75 + Math.pow(jrnd(), 0.6) * 1.65;
        const c = jrnd() > 0.5 ? [0.46, 0.90, 1.0] : [0.74, 0.58, 1.0];
        emitJ(
          Math.sin(ph) * Math.cos(th) * rr * 1.25,
          Math.cos(ph) * rr * 1.05 - 0.15,
          Math.sin(ph) * Math.sin(th) * rr,
          c[0], c[1], c[2], 0.42 + jrnd() * 0.36, 0.36 + jrnd() * 0.26, jrnd() * 6.28, -1.0
        );
      }
    } else if (id === "HYPERKNOT") {
      // 3DGS QUANTUM HYPERKNOT (量子超结): Braided 3D (3,5) Torus-Knot Tube + Concentric Quantum Field Ribbons
      let kSeed = 91;
      const krnd = () => {
        kSeed = (kSeed * 1664525 + 1013904223) >>> 0;
        return kSeed / 4294967296;
      };
      let cur = 0;
      const p = 3, q = 5;
      const knotPt = (u, R, r) => {
        const cqu = Math.cos(q * u), squ = Math.sin(q * u);
        const cpu = Math.cos(p * u), spu = Math.sin(p * u);
        const rad = R + r * cqu;
        return [rad * cpu, r * squ * 1.15, rad * spu];
      };
      while (cur < COUNT) {
        const isMain = cur < COUNT * 0.72;
        const u = krnd() * Math.PI * 2;
        const R = isMain ? 0.92 : 1.18;
        const r = isMain ? 0.38 : 0.44;
        const pt = knotPt(u, R, r);
        const pt2 = knotPt(u + 0.01, R, r);
        let tx = pt2[0] - pt[0], ty = pt2[1] - pt[1], tz = pt2[2] - pt[2];
        const tl = Math.hypot(tx, ty, tz) + 1e-9;
        tx /= tl; ty /= tl; tz /= tl;
        const rx = Math.abs(ty) < 0.9 ? 0 : 1, ry = Math.abs(ty) < 0.9 ? 1 : 0, rz = 0;
        let nx = ty * rz - tz * ry, ny = tz * rx - tx * rz, nz = tx * ry - ty * rx;
        const nl = Math.hypot(nx, ny, nz) + 1e-9;
        nx /= nl; ny /= nl; nz /= nl;
        const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;

        const tubeAng = krnd() * Math.PI * 2;
        const tubeR = isMain ? (0.045 + Math.pow(krnd(), 0.7) * 0.115) : (0.025 + krnd() * 0.055);
        const ca = Math.cos(tubeAng) * tubeR, sa = Math.sin(tubeAng) * tubeR;
        pos[cur * 3] = pt[0] + nx * ca + bx * sa;
        pos[cur * 3 + 1] = pt[1] + ny * ca + by * sa;
        pos[cur * 3 + 2] = pt[2] + nz * ca + bz * sa;

        const ct = (Math.sin(u * 2 + tubeAng) * 0.5 + 0.5);
        const c = isMain
          ? (ct < 0.5 ? mix3([0.22, 0.90, 0.94], [0.36, 0.58, 1.0], ct * 2) : mix3([0.36, 0.58, 1.0], [0.74, 0.46, 1.0], (ct - 0.5) * 2))
          : mix3([0.52, 0.48, 0.98], [0.32, 0.84, 0.98], ct);
        col[cur * 4] = c[0]; col[cur * 4 + 1] = c[1]; col[cur * 4 + 2] = c[2];
        col[cur * 4 + 3] = isMain ? 0.68 : 0.44;
        size[cur] = isMain ? 0.60 : 0.50;
        fin[cur * 2] = u;
        fin[cur * 2 + 1] = isMain ? 1.0 : 2.0;
        cur++;
      }
    } else if (id === "MORPHO") {
      // 3DGS IRIDESCENT BLUE MORPHO BUTTERFLIES (蓝闪蝶群): 1 grand centerpiece + 4 fluttering companion butterflies in 3D depth
      let mSeed = 113;
      const mrnd = () => {
        mSeed = (mSeed * 1664525 + 1013904223) >>> 0;
        return mSeed / 4294967296;
      };
      const swarm = [
        { share: 0.44, ox:  0.00, oy:  0.04, oz: -0.18, sc: 1.02, ph: 0.0 }, // Hero centerpiece Morpho
        { share: 0.14, ox: -0.96, oy:  0.42, oz:  0.22, sc: 0.52, ph: 1.8 },
        { share: 0.14, ox:  0.94, oy:  0.34, oz:  0.16, sc: 0.54, ph: 3.3 },
        { share: 0.12, ox: -0.68, oy: -0.46, oz:  0.36, sc: 0.44, ph: 4.9 },
        { share: 0.10, ox:  0.76, oy: -0.40, oz:  0.44, sc: 0.42, ph: 2.5 },
      ];
      let cur = 0;
      const emitM = (x, y, z, r, g, b, a, sz, ph, wv) => {
        if (cur >= COUNT) return;
        pos[cur * 3] = x; pos[cur * 3 + 1] = y; pos[cur * 3 + 2] = z;
        col[cur * 4] = r; col[cur * 4 + 1] = g; col[cur * 4 + 2] = b; col[cur * 4 + 3] = a;
        size[cur] = sz;
        fin[cur * 2] = ph; fin[cur * 2 + 1] = wv;
        cur++;
      };

      for (const bf of swarm) {
        const nB = Math.floor(COUNT * bf.share);
        const sc = bf.sc;
        // Slight graceful forward flight pitch (tilted toward viewer so iridescent wings shine!)
        const cp = Math.cos(0.42), sp = Math.sin(0.42);
        for (let k = 0; k < nB; k++) {
          if (k < nB * 0.08) {
            // Sleek dark-indigo thorax, abdomen & two delicate curved antennae
            const isAnt = k < nB * 0.02;
            let lx = 0, ly = 0, lz = 0;
            if (isAnt) {
              const side = k % 2 === 0 ? 1 : -1;
              const t = mrnd();
              lx = side * (0.02 + t * 0.14);
              lz = -0.34 - t * 0.24;
              ly = 0.02 + t * 0.06;
            } else {
              const t = mrnd();
              const ang = mrnd() * Math.PI * 2;
              const rad = (0.036 * Math.sin(t * Math.PI) + 0.012) * Math.sqrt(mrnd());
              lx = Math.cos(ang) * rad;
              ly = Math.sin(ang) * rad;
              lz = (t - 0.5) * 0.68;
            }
            const ry = ly * cp - lz * sp, rz = ly * sp + lz * cp;
            emitM(lx * sc + bf.ox, ry * sc + bf.oy, rz * sc + bf.oz, 0.28, 0.26, 0.62, 0.85, 0.56, bf.ph, 0.0);
          } else {
            // Anatomically sculpted Left & Right Forewing + Hindwing (polar butterfly curve!)
            const side = k % 2 === 0 ? 1 : -1;
            const isFore = mrnd() < 0.58;
            let wx, wz, edgeNorm;
            if (isFore) {
              // Sweeping triangular-arched forewing
              const u = Math.pow(mrnd(), 0.72); // 0 root .. 1 outer wingtip
              const v = mrnd(); // 0 trailing .. 1 leading edge
              const sweep = 0.18 + u * 0.84;
              const chord = (0.28 + Math.sin(u * Math.PI * 0.88) * 0.42) * (1 - u * 0.18);
              wx = 0.04 + u * 0.92;
              wz = -0.06 - u * 0.34 + (v - 0.55) * chord;
              edgeNorm = Math.max(u, Math.abs(v - 0.5) * 1.9);
            } else {
              // Rounded scalloped hindwing
              const th = mrnd() * Math.PI * 0.92 - 0.15;
              const scallop = 1.0 + 0.06 * Math.sin(th * 12.0);
              const rW = Math.pow(mrnd(), 0.62) * 0.68 * scallop;
              wx = 0.03 + Math.sin(th + 0.35) * rW * 0.92;
              wz = 0.06 + Math.cos(th) * rW * 0.82;
              edgeNorm = rW / 0.68;
            }
            const ly = (mrnd() - 0.5) * 0.014;
            const lx = side * wx;
            const ry = ly * cp - wz * sp, rz = ly * sp + wz * cp;

            // Iconic Blue Morpho wing pattern: electric cyan-blue interior + dark midnight-violet border + white edge dots!
            let c, al = 0.78;
            if (edgeNorm > 0.84) {
              const isSpeck = mrnd() > 0.84;
              c = isSpeck ? [0.92, 0.96, 1.0] : [0.20, 0.16, 0.52];
              al = isSpeck ? 0.92 : 0.72;
            } else if (edgeNorm > 0.66) {
              c = mix3([0.16, 0.54, 1.0], [0.46, 0.34, 0.92], (edgeNorm - 0.66) / 0.18);
            } else {
              // Iridescent Morpho cyan -> cobalt blue veins
              const vein = Math.sin(wx * 14.0 + wz * 10.0) * 0.5 + 0.5;
              c = mix3([0.12, 0.52, 0.98], [0.34, 0.92, 1.0], vein * 0.65 + (1 - edgeNorm) * 0.35);
            }
            emitM(lx * sc + bf.ox, ry * sc + bf.oy, rz * sc + bf.oz, c[0], c[1], c[2], al, 0.58, bf.ph, side * wx * sc);
          }
        }
      }
      // Remaining particles: sparkling iridescent wing-scale stardust
      while (cur < COUNT) {
        const th = mrnd() * Math.PI * 2, ph = Math.acos(2 * mrnd() - 1);
        const rr = 0.45 + Math.pow(mrnd(), 0.65) * 1.75;
        const c = mrnd() > 0.45 ? [0.42, 0.88, 1.0] : [0.76, 0.62, 1.0];
        emitM(
          Math.sin(ph) * Math.cos(th) * rr * 1.35,
          Math.cos(ph) * rr * 0.95,
          Math.sin(ph) * Math.sin(th) * rr,
          c[0], c[1], c[2], 0.52 + mrnd() * 0.35, 0.38 + mrnd() * 0.24, mrnd() * 6.28, -5.0
        );
      }
    } else if (id === "WATERLINE") {
      // 3DGS PURE WATERLINE (吃水线): High-density sculpted meniscus + rolling 3D ocean surface + seabed caustics + sheer water volume + sparse bubbles
      let wSeed = 31;
      const wrnd = () => {
        wSeed = (wSeed * 1664525 + 1013904223) >>> 0;
        return wSeed / 4294967296;
      };
      let cur = 0;
      const emitW = (x, y, z, r, g, b, a, sz, ph, role) => {
        if (cur >= COUNT) return;
        pos[cur * 3] = x; pos[cur * 3 + 1] = y; pos[cur * 3 + 2] = z;
        col[cur * 4] = r; col[cur * 4 + 1] = g; col[cur * 4 + 2] = b; col[cur * 4 + 3] = a;
        size[cur] = sz;
        fin[cur * 2] = ph; fin[cur * 2 + 1] = role;
        cur++;
      };

      // 1. Sculpted Front Waterline Meniscus Band (18%, role = 1.0) — sky-blue, cyan-white & violet refraction
      const nMen = Math.floor(COUNT * 0.18);
      for (let k = 0; k < nMen; k++) {
        const u = wrnd();
        const x = (u - 0.5) * 4.5;
        const z = -0.82 + Math.pow(wrnd(), 1.2) * 0.36;
        const baseY = -0.05 + (x / 2.25) * 0.25 + Math.sin(x * 1.45 - 0.5) * 0.055;
        const bandT = wrnd();
        const y = baseY + (bandT - 0.45) * 0.078;
        const edgeFade = Math.min(1, (1 - Math.abs(x) / 2.30) * 4.0);
        let c;
        if (bandT > 0.76) {
          c = mix3([0.52, 0.88, 1.0], [0.96, 0.99, 1.0], (bandT - 0.76) / 0.24);
        } else if (bandT > 0.36) {
          c = mix3([0.14, 0.68, 0.96], [0.36, 0.86, 0.98], (bandT - 0.36) / 0.40);
        } else {
          // Deep blue & subtle refracted violet along lower meniscus rim
          c = mix3([0.18, 0.22, 0.66], [0.46, 0.38, 0.92], bandT / 0.36);
        }
        emitW(x, y, z, c[0], c[1], c[2], (0.68 + bandT * 0.28) * edgeFade, 0.54 + (1 - bandT) * 0.30, wrnd() * 6.28, 1.0);
      }

      // 2. Rolling 3D Ocean Surface Sheet (30%, role = 1.0) — sky-blue -> deep sapphire -> twilight violet horizon
      const nSurf = Math.floor(COUNT * 0.30);
      for (let k = 0; k < nSurf; k++) {
        const x = (wrnd() - 0.5) * 4.8;
        const z = -0.48 + Math.pow(wrnd(), 0.76) * 2.55;
        const farT = Math.max(0, Math.min(1, (z + 0.48) / 2.55));
        const slopeY = -0.05 + (x / 2.25) * 0.24 * Math.exp(-farT * 2.4) + Math.sin(x * 1.45 - 0.5) * 0.045 * (1 - farT);
        const y = slopeY + (wrnd() - 0.5) * 0.026;
        const edgeFade = Math.min(1, (1 - Math.abs(x) / 2.45) * 3.8) * (1 - farT * 0.42);
        const sideT = Math.min(1, Math.abs(x) / 2.3);
        const c = farT < 0.42
          ? mix3([0.24, 0.78, 0.98], [0.16, 0.48, 0.92], farT / 0.42)
          : mix3([0.16, 0.48, 0.92], sideT > 0.5 ? [0.44, 0.34, 0.88] : [0.10, 0.26, 0.72], (farT - 0.42) / 0.58);
        emitW(x, y, z, c[0], c[1], c[2], (0.58 - farT * 0.18) * edgeFade, 0.62 + farT * 0.48, wrnd() * 6.28, 1.0);
      }

      // 3. Sculpted Underwater Seabed + Terraced Peripheral Coral Reef Ridges (37%, role = 2.0)
      const nBed = Math.floor(COUNT * 0.37);
      for (let k = 0; k < nBed; k++) {
        const th = wrnd() * Math.PI * 2;
        const rr = Math.pow(wrnd(), 0.64);
        // Organic irregular elliptical basin footprint (no flat rectangular edge!)
        const lobe = 1.0 + 0.16 * Math.sin(th * 3 + 0.6) + 0.10 * Math.cos(th * 5 - 1.1);
        const x = Math.cos(th) * rr * 2.45 * lobe;
        const z = -0.74 + (Math.sin(th) * rr * 0.5 + 0.5) * 2.55;
        const farT = Math.max(0, Math.min(1, (z + 0.74) / 2.55));

        // Sculpted rising peripheral underwater canyon walls & coral ledges on left, right, and far rim
        const edgeDist = Math.min(1.2, Math.abs(x) / 1.85);
        const rimRise = Math.pow(Math.max(0, edgeDist - 0.48), 1.65) * 0.58;
        const reefBumps =
          Math.sin(x * 2.4 + z * 2.1) * Math.cos(z * 2.6 - x * 1.5) * 0.09 +
          Math.sin(x * 5.2 - z * 4.3) * 0.032;
        const coralKnobs = edgeDist > 0.52 ? Math.max(0, Math.sin(x * 6.8 + z * 5.4)) * 0.11 * edgeDist : 0.0;
        const y = -0.98 + farT * 0.40 + rimRise + reefBumps + coralKnobs + (wrnd() - 0.5) * 0.028;

        const edgeFade = Math.max(0.14, 1.0 - Math.pow(rr, 2.2) * 0.75);
        const isPeripheralReef = rimRise > 0.06 || coralKnobs > 0.04;
        const isDeepTrough = reefBumps < -0.045;
        let c;
        if (isPeripheralReef) {
          // Rich deep-blue & luminous purple/violet coral terrain along underwater edges
          const hNorm = Math.min(1, (rimRise + coralKnobs) * 2.6);
          c = hNorm > 0.52
            ? mix3([0.46, 0.34, 0.90], [0.72, 0.48, 0.98], (hNorm - 0.52) / 0.48)
            : mix3([0.08, 0.20, 0.58], [0.42, 0.32, 0.86], hNorm / 0.52);
        } else if (isDeepTrough) {
          // Deep abyssal sapphire-navy shadows
          c = mix3([0.05, 0.16, 0.48], [0.14, 0.32, 0.72], wrnd());
        } else {
          // Sunlit sky-blue & turquoise-cyan sandy floor
          c = mix3([0.14, 0.62, 0.88], [0.34, 0.82, 0.98], (1 - farT * 0.42) * (0.5 + 0.5 * wrnd()));
        }
        emitW(x, y, z, c[0], c[1], c[2], (0.70 + wrnd() * 0.22) * edgeFade, 0.72 + farT * 0.32, wrnd() * 6.28, 2.0);
      }

      // 4. Sheer Translucent Underwater Sky-Blue / Deep-Blue / Violet Depth Volume (10%, role = 0.0)
      const nVol = Math.floor(COUNT * 0.10);
      for (let k = 0; k < nVol; k++) {
        const x = (wrnd() - 0.5) * 4.3;
        const z = -0.72 + wrnd() * 2.35;
        const farT = Math.max(0, Math.min(1, (z + 0.72) / 2.35));
        const topY = -0.08 + (x / 2.25) * 0.22 * Math.exp(-farT * 2.4);
        const botY = -0.92 + farT * 0.40;
        const y = botY + wrnd() * Math.max(0.12, topY - botY);
        const depthT = Math.max(0, Math.min(1, (y - botY) / Math.max(0.12, topY - botY)));
        const sideViolet = Math.min(1, Math.abs(x) / 2.1);
        const c = sideViolet > 0.55
          ? mix3([0.14, 0.22, 0.64], [0.48, 0.34, 0.88], depthT)
          : mix3([0.05, 0.24, 0.62], [0.22, 0.72, 0.96], depthT);
        emitW(x, y, z, c[0], c[1], c[2], 0.055 + wrnd() * 0.045, 2.15 + wrnd() * 1.45, wrnd(), 0.0);
      }

      // 5. Sea-foam Spray Droplets flung upward when waterline surges up (~2.3%, role = 4.0)
      const nSpray = Math.floor(COUNT * 0.023);
      for (let k = 0; k < nSpray; k++) {
        const x = (wrnd() - 0.5) * 4.2;
        const z = -0.78 + wrnd() * 0.52;
        const baseY = -0.04 + (x / 2.25) * 0.25 + Math.sin(x * 1.45 - 0.5) * 0.055;
        const edgeFade = Math.min(1, (1 - Math.abs(x) / 2.18) * 3.8);
        const c = wrnd() > 0.35 ? [0.95, 0.99, 1.0] : [0.64, 0.92, 1.0];
        emitW(x, baseY, z, c[0], c[1], c[2], 0.92 * edgeFade, 0.38 + Math.pow(wrnd(), 2.2) * 0.38, wrnd() * 6.28, 4.0);
      }

      // 6. Sparse, Delicate Rising Underwater Air Bubbles (~2.7%, role = 3.0)
      while (cur < COUNT) {
        const isTrail = wrnd() < 0.70;
        let bx, bz;
        if (isTrail) {
          const stream = cur % 5;
          bx = [-1.15, -0.52, 0.08, 0.68, 1.24][stream] + (wrnd() - 0.5) * 0.14;
          bz = [-0.60, -0.42, -0.55, -0.36, -0.50][stream] + (wrnd() - 0.5) * 0.12;
        } else {
          bx = (wrnd() - 0.5) * 3.4;
          bz = -0.68 + wrnd() * 1.2;
        }
        const c = wrnd() > 0.35 ? [0.90, 0.98, 1.0] : [0.58, 0.94, 0.98];
        emitW(bx, -0.5, bz, c[0], c[1], c[2], 0.84, 0.36 + Math.pow(wrnd(), 2.6) * 0.42, wrnd(), 3.0);
      }
    } else if (id === "BRACHIO") {
      // 3DGS BRACHIOSAURUS HERD (腕龙群): 5 seamless blue-violet-cyan Brachiosauri walking sequentially across a misty plain
      const GROUND_Y = -0.56;
      const herdSpec = [
        { share: 0.25, ox:  0.44, oz: -0.24, sc: 1.04, ph: 0.4, dt: 0.00 }, // Foreground lead giant
        { share: 0.20, ox: -0.46, oz:  0.14, sc: 0.88, ph: 2.2, dt: 0.22 }, // Mid-left adult
        { share: 0.13, ox: -0.04, oz: -0.06, sc: 0.56, ph: 4.1, dt: 0.10 }, // Juvenile walking alongside
        { share: 0.14, ox: -1.28, oz:  0.48, sc: 0.72, ph: 1.3, dt: 0.52 }, // Trailing adult
        { share: 0.11, ox:  1.24, oz:  0.64, sc: 0.64, ph: 3.6, dt: 0.72 }, // Distant background adult
      ];

      let cursor = 0;
      let seed = 1;
      function rnd() {
        seed = (seed * 1664525 + 1013904223) >>> 0;
        return seed / 4294967296;
      }

      function dinoColor(lx, ly, dt) {
        // Unified seamless 3D color field across legs, body, neck & tail (zero joint seams)
        const u = Math.max(0, Math.min(1, (ly + 0.48) / 1.48));
        const v = Math.max(0, Math.min(1, (lx + 1.05) / 1.95));
        const t = Math.max(0, Math.min(1, u * 0.68 + v * 0.32));
        const cLow = [
          0.28 * (1 - dt * 0.25) + 0.42 * (dt * 0.25),
          0.42 * (1 - dt * 0.25) + 0.34 * (dt * 0.25),
          0.88 * (1 - dt * 0.25) + 0.80 * (dt * 0.25),
        ];
        const cMid = [0.52, 0.46, 0.96];
        const cHigh = [0.36, 0.84, 0.96];
        return t < 0.55 ? mix3(cLow, cMid, t / 0.55) : mix3(cMid, cHigh, (t - 0.55) / 0.45);
      }

      function emitPoint(lx, ly, lz, ox, oy, oz, sc, dt, rigPhase, rigWeight) {
        if (cursor >= COUNT) return;
        const c = dinoColor(lx, ly, dt);
        pos[cursor * 3] = lx * sc + ox;
        pos[cursor * 3 + 1] = ly * sc + oy;
        pos[cursor * 3 + 2] = lz * sc + oz;
        col[cursor * 4] = c[0];
        col[cursor * 4 + 1] = c[1];
        col[cursor * 4 + 2] = c[2];
        col[cursor * 4 + 3] = 0.84 * (1.0 - dt * 0.16);
        size[cursor] = 0.64;
        fin[cursor * 2] = rigPhase;
        fin[cursor * 2 + 1] = rigWeight;
        cursor++;
      }

      function emitEllipsoid(n, cx, cy, cz, rx, ry, rz, pitch, ox, oy, oz, sc, dt, rigPhase, rigWeight, jitter) {
        const cp = Math.cos(pitch), sp = Math.sin(pitch);
        for (let k = 0; k < n && cursor < COUNT; k++) {
          const u = rnd() * 2 - 1;
          const th = rnd() * Math.PI * 2;
          const s = Math.sqrt(Math.max(0, 1 - u * u));
          const sh = 0.48 + 0.52 * Math.cbrt(rnd());
          const dx = s * Math.cos(th) * rx * sh;
          const dy = u * ry * sh;
          const dz = s * Math.sin(th) * rz * sh;
          const lx = cx + dx * cp - dy * sp + (rnd() - 0.5) * jitter;
          const ly = cy + dx * sp + dy * cp + (rnd() - 0.5) * jitter;
          const lz = cz + dz + (rnd() - 0.5) * jitter;
          emitPoint(lx, ly, lz, ox, oy, oz, sc, dt, rigPhase, rigWeight);
        }
      }

      function emitCapsule(n, p0, p1, r0, r1, ox, oy, oz, sc, dt, rigPhase, rigFn, jitter) {
        const ax = p1[0] - p0[0], ay = p1[1] - p0[1], az = p1[2] - p0[2];
        const len = Math.hypot(ax, ay, az) + 1e-9;
        const ux = ax / len, uy = ay / len, uz = az / len;
        const rx0 = Math.abs(uz) < 0.9 ? 0 : 1, ry0 = 0, rz0 = Math.abs(uz) < 0.9 ? 1 : 0;
        let vx = uy * rz0 - uz * ry0, vy = uz * rx0 - ux * rz0, vz = ux * ry0 - uy * rx0;
        const vl = Math.hypot(vx, vy, vz) + 1e-9;
        vx /= vl; vy /= vl; vz /= vl;
        const wx = uy * vz - uz * vy, wy = uz * vx - ux * vz, wz = ux * vy - uy * vx;

        for (let k = 0; k < n && cursor < COUNT; k++) {
          const t = rnd();
          const ang = rnd() * Math.PI * 2;
          const r = (r0 * (1 - t) + r1 * t) * (0.46 + 0.54 * Math.cbrt(rnd()));
          const ca = Math.cos(ang) * r, sa = Math.sin(ang) * r;
          const lx = p0[0] + ax * t + vx * ca + wx * sa + (rnd() - 0.5) * jitter;
          const ly = p0[1] + ay * t + vy * ca + wy * sa + (rnd() - 0.5) * jitter;
          const lz = p0[2] + az * t + vz * ca + wz * sa + (rnd() - 0.5) * jitter;
          emitPoint(lx, ly, lz, ox, oy, oz, sc, dt, rigPhase, rigFn(t));
        }
      }

      for (const d of herdSpec) {
        const nPts = Math.floor(COUNT * d.share);
        const oy = GROUND_Y + 0.44 * d.sc;
        const ph = d.ph;

        // 1. Sloping Barrel Torso + High Shoulder Hump (rigWeight = -1.0)
        emitEllipsoid(Math.floor(nPts * 0.28), 0.02, 0.05, 0.0, 0.36, 0.20, 0.18, 0.22, d.ox, oy, d.oz, d.sc, d.dt, ph, -1.0, 0.026);
        emitEllipsoid(Math.floor(nPts * 0.08), 0.22, 0.14, 0.0, 0.18, 0.16, 0.15, 0.10, d.ox, oy, d.oz, d.sc, d.dt, ph, -1.0, 0.024);

        // 2. Towering Neck (rigWeight = -2.0 - neckFrac)
        const n0 = [0.22, 0.14, 0.0], n1 = [0.46, 0.44, 0.0], n2 = [0.64, 0.76, 0.0], n3 = [0.74, 0.98, 0.0];
        emitCapsule(Math.floor(nPts * 0.11), n0, n1, 0.135, 0.090, d.ox, oy, d.oz, d.sc, d.dt, ph, (t) => -2.0 - t * 0.33, 0.022);
        emitCapsule(Math.floor(nPts * 0.10), n1, n2, 0.092, 0.064, d.ox, oy, d.oz, d.sc, d.dt, ph, (t) => -2.33 - t * 0.33, 0.022);
        emitCapsule(Math.floor(nPts * 0.07), n2, n3, 0.066, 0.045, d.ox, oy, d.oz, d.sc, d.dt, ph, (t) => -2.66 - t * 0.34, 0.020);

        // 3. Domed Head & Nasal Crest (rigWeight = -3.0)
        emitEllipsoid(Math.floor(nPts * 0.045), 0.80, 1.00, 0.0, 0.096, 0.058, 0.050, -0.12, d.ox, oy, d.oz, d.sc, d.dt, ph, -3.0, 0.015);
        emitEllipsoid(Math.floor(nPts * 0.015), 0.82, 1.042, 0.0, 0.044, 0.034, 0.028, 0.0, d.ox, oy, d.oz, d.sc, d.dt, ph, -3.0, 0.012);

        // 4. Long Tapering Tail (rigWeight = -4.0 - tailFrac)
        const t0 = [-0.22, -0.01, 0.0], t1 = [-0.56, -0.09, 0.0], t2 = [-0.88, -0.14, 0.0], t3 = [-1.14, -0.13, 0.0];
        emitCapsule(Math.floor(nPts * 0.065), t0, t1, 0.112, 0.068, d.ox, oy, d.oz, d.sc, d.dt, ph, (t) => -4.0 - t * 0.33, 0.022);
        emitCapsule(Math.floor(nPts * 0.050), t1, t2, 0.070, 0.035, d.ox, oy, d.oz, d.sc, d.dt, ph, (t) => -4.33 - t * 0.33, 0.020);
        emitCapsule(Math.floor(nPts * 0.030), t2, t3, 0.036, 0.013, d.ox, oy, d.oz, d.sc, d.dt, ph, (t) => -4.66 - t * 0.34, 0.015);

        // 5. Four Pillar Legs in natural 4-beat sequential gait (Rear-L -> Front-L -> Rear-R -> Front-R)
        const legs = [
          // [hip, foot, rTop, rBot, phaseOffset (0, 0.25, 0.5, 0.75 of 2pi)]
          { hip: [-0.20, 0.00,  0.11], foot: [-0.22, -0.44,  0.11], r0: 0.082, r1: 0.052, off: 0.00 * Math.PI * 2 }, // Rear-Left
          { hip: [ 0.22, 0.07,  0.11], foot: [ 0.24, -0.44,  0.11], r0: 0.078, r1: 0.054, off: 0.25 * Math.PI * 2 }, // Front-Left
          { hip: [-0.20, 0.00, -0.11], foot: [-0.22, -0.44, -0.11], r0: 0.082, r1: 0.052, off: 0.50 * Math.PI * 2 }, // Rear-Right
          { hip: [ 0.22, 0.07, -0.11], foot: [ 0.24, -0.44, -0.11], r0: 0.078, r1: 0.054, off: 0.75 * Math.PI * 2 }, // Front-Right
        ];
        const nLeg = Math.floor(nPts * 0.042);
        for (const lg of legs) {
          emitCapsule(nLeg, lg.hip, lg.foot, lg.r0, lg.r1, d.ox, oy, d.oz, d.sc, d.dt, ph + lg.off, (t) => t * d.sc, 0.022);
        }
      }

      // Remaining particles: 65% wide misty ground plain (rigWeight = 0.0) + 35% floating air particles (rigWeight = -6.0)
      const remTotal = COUNT - cursor;
      const groundTarget = cursor + Math.floor(remTotal * 0.65);
      while (cursor < groundTarget) {
        const th = rnd() * Math.PI * 2;
        const rr = Math.pow(rnd(), 0.62) * 3.85;
        const gx = Math.cos(th) * rr * 1.55;
        const gz = Math.sin(th) * rr * 1.25 + 0.12;
        const gy = GROUND_Y + (rnd() - 0.35) * 0.075 * Math.exp(-rr * 0.35);
        const tg = Math.max(0, Math.min(1, (gx + 4.2) / 8.4));
        const c = mix3([0.32, 0.62, 0.94], [0.66, 0.54, 0.98], tg);
        pos[cursor * 3] = gx;
        pos[cursor * 3 + 1] = gy;
        pos[cursor * 3 + 2] = gz;
        col[cursor * 4] = c[0];
        col[cursor * 4 + 1] = c[1];
        col[cursor * 4 + 2] = c[2];
        col[cursor * 4 + 3] = Math.max(0.12, Math.min(0.66, (1.0 - Math.pow(rr / 3.85, 1.5)) * 0.74));
        size[cursor] = 0.66;
        fin[cursor * 2] = 0.0;
        fin[cursor * 2 + 1] = 0.0;
        cursor++;
      }
      while (cursor < COUNT) {
        // Floating air / stardust motes drifting gracefully around and above the herd
        const th = rnd() * Math.PI * 2;
        const rr = Math.pow(rnd(), 0.58) * 3.1;
        const ax = Math.cos(th) * rr * 1.35;
        const az = Math.sin(th) * rr * 1.15;
        const ay = GROUND_Y + 0.08 + Math.pow(rnd(), 0.85) * 1.95;
        const c = rnd() > 0.55 ? mix3([0.52, 0.84, 1.0], [0.92, 0.96, 1.0], rnd()) : mix3([0.62, 0.54, 1.0], [0.40, 0.78, 0.98], rnd());
        pos[cursor * 3] = ax;
        pos[cursor * 3 + 1] = ay;
        pos[cursor * 3 + 2] = az;
        col[cursor * 4] = c[0];
        col[cursor * 4 + 1] = c[1];
        col[cursor * 4 + 2] = c[2];
        col[cursor * 4 + 3] = 0.38 + rnd() * 0.36;
        size[cursor] = 0.44 + rnd() * 0.28;
        fin[cursor * 2] = rnd() * Math.PI * 2;
        fin[cursor * 2 + 1] = -6.0;
        cursor++;
      }
    } else if (id === "FRACTAL") {
      // Lorenz-like fine particle texture with cool blue-violet-cyan 4-vertex palette
      const verts = [
        [0, 1.18, 0, 0.22, 0.91, 0.78],
        [1.14, -0.72, 0.68, 0.38, 0.65, 0.98],
        [-1.14, -0.72, 0.68, 0.75, 0.52, 0.99],
        [0, -0.72, -1.18, 0.46, 0.42, 0.98],
      ];
      let px = 0, py = 0, pz = 0, cr = 0.3, cg = 0.8, cb = 0.9;
      for (let k = 0; k < 20; k++) {
        const v = verts[Math.floor(hash(k * 7.31 + 3) * 4) % 4];
        px = (px + v[0]) * 0.5; py = (py + v[1]) * 0.5; pz = (pz + v[2]) * 0.5;
      }
      for (let i = 0; i < COUNT; i++) {
        const v = verts[Math.floor(hash(i * 11.17 + 91) * 4) % 4];
        px = (px + v[0]) * 0.5; py = (py + v[1]) * 0.5; pz = (pz + v[2]) * 0.5;
        cr = cr * 0.45 + v[3] * 0.55; cg = cg * 0.45 + v[4] * 0.55; cb = cb * 0.45 + v[5] * 0.55;
        const j1 = (hash(i * 3.17 + 5) - 0.5) * 0.022;
        const j2 = (hash(i * 5.41 + 19) - 0.5) * 0.022;
        const j3 = (hash(i * 7.83 + 41) - 0.5) * 0.022;
        pos[i * 3] = px + j1; pos[i * 3 + 1] = py + j2; pos[i * 3 + 2] = pz + j3;
        col[i * 4] = cr; col[i * 4 + 1] = cg; col[i * 4 + 2] = cb; col[i * 4 + 3] = 0.64;
        size[i] = 0.62;
      }
    } else if (id === "LORENZ") {
      // Original v1 colors & trajectory, slightly wider with subtle scatter
      let lx = 0.1, ly = 0, lz = 0;
      const dt = 0.0045;
      for (let k = 0; k < 250; k++) {
        const dx = 10 * (ly - lx), dy = lx * (28 - lz) - ly, dz = lx * ly - (8 / 3) * lz;
        lx += dx * dt; ly += dy * dt; lz += dz * dt;
      }
      for (let i = 0; i < COUNT; i++) {
        const dx = 10 * (ly - lx), dy = lx * (28 - lz) - ly, dz = lx * ly - (8 / 3) * lz;
        lx += dx * dt; ly += dy * dt; lz += dz * dt;
        const c = mix3([0.22, 0.91, 0.78], [0.68, 0.50, 0.99], Math.max(0, Math.min(1, (lx + 22) / 44)));
        const j1 = (hash(i * 2.31 + 7) - 0.5) * 0.036;
        const j2 = (hash(i * 3.89 + 29) - 0.5) * 0.036;
        const j3 = (hash(i * 5.23 + 71) - 0.5) * 0.036;
        pos[i * 3] = lx * 0.052 + j1;
        pos[i * 3 + 1] = (lz - 26) * 0.052 + j2;
        pos[i * 3 + 2] = ly * 0.052 + j3;
        col[i * 4] = c[0]; col[i * 4 + 1] = c[1]; col[i * 4 + 2] = c[2]; col[i * 4 + 3] = 0.64;
        size[i] = 0.62;
      }
    } else {
      for (let i = 0; i < COUNT; i++) {
        const u = i / COUNT;
        const h1 = hash(i * 1.13), h2 = hash(i * 2.71 + 17), h3 = hash(i * 4.37 + 53);
        let x = 0, y = 0, z = 0, c = [0.4, 0.8, 0.9], a = 0.78, sz = 0.75;

        if (id === "WHALE") {
          const W = 1.15;
          a = 0.90;
          if (i < COUNT * 0.56) {
            const t = h1;
            const rx = t < 0.28 ? Math.pow(t / 0.28, 0.55) * 0.26 : t < 0.62 ? 0.26 * (1 - ((t - 0.28) / 0.34) * 0.30) : 0.18 * Math.pow(1 - (t - 0.62) / 0.38, 0.85) + 0.026;
            const ang = h2 * Math.PI * 2;
            const shell = 0.86 + 0.14 * h3;
            x = (0.48 - t) * W * 1.9;
            y = Math.sin(ang) * rx * W * 0.92 * shell + Math.sin(t * Math.PI) * W * 0.06;
            z = Math.cos(ang) * rx * W * 0.78 * shell;
            const belly = Math.max(0, Math.min(1, (-Math.sin(ang) + 0.35) / 1.1));
            c = belly < 0.45 ? mix3([0.14, 0.34, 0.64], [0.32, 0.64, 0.94], belly / 0.45) : mix3([0.32, 0.64, 0.94], [0.95, 0.99, 1.0], (belly - 0.45) / 0.55);
          } else if (i < COUNT * 0.78) {
            // 3D Volumetric Airfoil Pectoral Fins with scalloped leading edge & dorsal/ventral shading
            const side = i % 2 === 0 ? 1 : -1;
            const span = h1; // 0 shoulder root .. 1 tip
            const chord = h2 * 2 - 1; // -1 trailing edge .. +1 leading edge
            const tubercle = 1.0 + 0.14 * Math.sin(span * Math.PI * 6.0) * Math.max(0, chord);
            const halfWidth = (1.0 - span * 0.56) * W * 0.125 * tubercle;
            // True 3D hydrofoil cross-section thickness (thickest near root & mid-chord, tapering to crisp edges)
            const airfoilThick = Math.sqrt(Math.max(0.0, 1.0 - chord * chord)) * (1.0 - span * 0.60) * W * 0.056;
            const surfSign = h3 > 0.5 ? 1 : -1;
            const surfShell = 0.55 + 0.45 * Math.abs(h3 * 2 - 1);
            const camber = Math.sin(span * Math.PI) * W * 0.035;

            x = W * (0.28 - span * 0.44) + chord * halfWidth;
            z = side * (W * 0.14 + span * W * 0.74);
            y = -W * 0.06 - span * W * 0.06 + camber + surfSign * airfoilThick * surfShell;

            // Dorsal side deep luminous ocean blue, ventral side bright ice-white, leading ridge highlighted
            const dorsalCol = mix3([0.16, 0.46, 0.80], [0.58, 0.86, 1.0], span * 0.75 + Math.max(0, chord) * 0.25);
            const ventralCol = mix3([0.62, 0.88, 1.0], [0.97, 0.99, 1.0], span * 0.55 + 0.45);
            c = surfSign > 0 ? dorsalCol : ventralCol;
            sz = 0.84;
            fin[i * 2] = side;
            fin[i * 2 + 1] = span;
          } else if (i < COUNT * 0.91) {
            const side = i % 2 === 0 ? 1 : -1;
            const span = 0.08 + h1 * 0.92;
            const chord = h2 * 2 - 1;
            const flukeThick = Math.sqrt(Math.max(0, 1 - chord * chord)) * (1 - span * 0.6) * W * 0.028;
            x = -W * 0.95 - span * span * W * 0.22 + chord * (Math.sin(span * Math.PI * 0.85) * W * 0.14 + W * 0.025);
            z = side * span * W * 0.58;
            y = (h3 > 0.5 ? 1 : -1) * flukeThick;
            c = mix3([0.20, 0.52, 0.82], [0.84, 0.97, 1.0], span * 0.8);
          } else {
            x = -W * (0.65 + h1 * 1.1);
            y = (h2 - 0.45) * W * 0.55;
            z = (h3 - 0.5) * W * 0.6;
            c = mix3([0.48, 0.94, 1.0], [0.98, 1.0, 1.0], h2);
            a = 0.68;
          }
        } else if (id === "DNA") {
          const turns = 3.2;
          if (i < COUNT * 0.64) {
            const strand = i % 2;
            const frac = h1;
            const ang = frac * Math.PI * 2 * turns + strand * Math.PI;
            const rad = 0.48 + (h3 - 0.5) * 0.05;
            x = Math.cos(ang) * rad; y = (frac - 0.5) * 2.1; z = Math.sin(ang) * rad;
            c = strand === 0 ? mix3([0.18, 0.86, 0.94], [0.38, 0.65, 0.98], frac) : mix3([0.96, 0.45, 0.71], [0.98, 0.75, 0.15], frac);
          } else {
            const rung = i % 24;
            const frac = (rung + 0.5) / 24;
            const ang = frac * Math.PI * 2 * turns;
            const along = h1 * 2 - 1;
            x = Math.cos(ang) * 0.48 * along; y = (frac - 0.5) * 2.1; z = Math.sin(ang) * 0.48 * along;
            c = rung % 2 === 0 ? (along >= 0 ? [0.98, 0.75, 0.15] : [0.20, 0.83, 0.60]) : (along >= 0 ? [0.38, 0.65, 0.98] : [0.75, 0.52, 0.99]);
          }
        } else if (id === "SAKURA") {
          if (i < COUNT * 0.16) {
            const t = h1, ang = h2 * Math.PI * 2, r = (1 - t * 0.65) * 0.075;
            x = Math.sin(t * Math.PI * 0.8) * 0.14 + Math.cos(ang) * r;
            y = -0.65 + t * 0.88; z = Math.sin(ang) * r;
            c = [0.52, 0.34, 0.27];
          } else if (i < COUNT * 0.84) {
            const theta = golden * i, phi = Math.acos(1 - 1.35 * h1), rad = (0.42 + 0.58 * Math.cbrt(h2)) * 0.82;
            x = Math.sin(phi) * Math.cos(theta) * rad * 1.25;
            y = 0.24 + Math.cos(phi) * rad * 0.72;
            z = Math.sin(phi) * Math.sin(theta) * rad * 1.15;
            c = mix3([0.96, 0.50, 0.70], [1.0, 0.88, 0.94], h3);
            sz = 1.05;
          } else {
            x = (h1 - 0.5) * 2.4; y = (h2 - 0.5) * 1.6; z = (h3 - 0.5) * 1.8;
            c = [0.99, 0.73, 0.84]; a = 0.65;
          }
        } else if (id === "PILLARS") {
          // PILLARS OF CREATION (创生之柱 · 鹰状星云 M16): 3 sculpted 3D gas towers + ionized teal-gold rims + newborn stars
          const h4 = hash(i * 6.19 + 83);
          const h5 = hash(i * 9.47 + 131);
          const pillars = [
            // Left tallest pillar (iconic main trunk)
            { bx: -0.62, by: -0.92, bz: 0.08, h: 1.88, leanX: 0.32, leanZ: -0.06, rBase: 0.33, rTip: 0.12, w: 0.36 },
            // Middle pillar
            { bx: 0.06, by: -0.96, bz: -0.06, h: 1.48, leanX: 0.24, leanZ: 0.08, rBase: 0.27, rTip: 0.10, w: 0.28 },
            // Right shorter pillar
            { bx: 0.64, by: -0.98, bz: 0.12, h: 1.06, leanX: 0.20, leanZ: -0.05, rBase: 0.23, rTip: 0.085, w: 0.18 },
          ];
          if (i < COUNT * 0.78) {
            const pNorm = i / (COUNT * 0.78);
            const pil = pNorm < 0.44 ? pillars[0] : pNorm < 0.78 ? pillars[1] : pillars[2];
            const t = Math.pow(h1, 0.88); // 0 base .. 1 tip
            const ang = h2 * Math.PI * 2;
            // Knobby organic ridges & evaporating gaseous globules (EGGs) along pillar surface
            const ridge = 1.0 + 0.22 * Math.sin(t * Math.PI * 5.0 + ang * 2.0) + 0.12 * Math.cos(t * Math.PI * 9.0 - ang * 3.0);
            const rRad = (pil.rBase * (1 - t * 0.64) + pil.rTip * t) * ridge * (0.48 + 0.52 * Math.cbrt(h3));
            const cxP = pil.bx + pil.leanX * t + Math.sin(t * Math.PI * 1.4) * 0.09;
            const cyP = pil.by + pil.h * t;
            const czP = pil.bz + pil.leanZ * t + Math.cos(t * Math.PI * 1.2) * 0.06;

            x = cxP + Math.cos(ang) * rRad;
            y = cyP + (h4 - 0.5) * 0.06;
            z = czP + Math.sin(ang) * rRad * 0.86;

            // Blue-violet Pillars palette (deep indigo dust -> royal violet -> ice-cyan & lavender crests)
            const rimScore = Math.max(0, Math.min(1, (h3 > 0.72 ? 0.55 : 0.0) + t * 0.48 + (Math.cos(ang + 0.7) * 0.25)));
            if (rimScore > 0.80) {
              c = mix3([0.68, 0.56, 1.0], [0.36, 0.88, 0.98], (rimScore - 0.80) / 0.20);
            } else if (rimScore > 0.44) {
              c = mix3([0.34, 0.32, 0.76], [0.58, 0.52, 0.98], (rimScore - 0.44) / 0.36);
            } else {
              c = mix3([0.16, 0.16, 0.40], [0.34, 0.32, 0.74], rimScore / 0.44);
            }
            a = 0.64;
            sz = 0.62;
          } else if (i < COUNT * 0.94) {
            // Organic irregular feathered nebula mist around the pillars (no rectangular box border!)
            const th = h1 * Math.PI * 2;
            const lobe = 1.0 + 0.34 * Math.sin(th * 3 + 0.7) + 0.22 * Math.cos(th * 5 - 1.1);
            const rCloud = Math.pow(h2, 0.78) * 1.38 * lobe;
            x = Math.cos(th) * rCloud * 1.18 + (h4 - 0.5) * 0.25;
            y = Math.sin(th) * rCloud * 0.92 - 0.08 + (h5 - 0.5) * 0.22;
            z = -0.28 + (h3 + h4 - 1.0) * 0.65;
            const edgeFade = Math.max(0.12, 1.0 - Math.pow(h2, 1.4) * 0.78);
            const topLight = Math.max(0, Math.min(1, (y + 1.0) / 2.0));
            c = mix3([0.14, 0.26, 0.58], [0.44, 0.62, 0.96], topLight * 0.75 + h4 * 0.25);
            a = 0.34 * edgeFade;
            sz = 0.62;
          } else {
            // Organically scattered newborn protostars with random irregular outer boundary
            const th = h1 * Math.PI * 2;
            const lobe = 1.0 + 0.38 * Math.sin(th * 2 + 1.4) + 0.26 * Math.cos(th * 4 - 0.6);
            const rStar = Math.pow(h2, 0.68) * 1.45 * lobe;
            x = Math.cos(th) * rStar * 1.2;
            y = Math.sin(th) * rStar * 0.95;
            z = (h3 + h5 - 1.0) * 0.95;
            c = h4 > 0.64 ? [0.84, 0.52, 0.96] : [0.90, 0.95, 1.0];
            a = 0.78 * Math.max(0.25, 1.0 - h2 * 0.65);
            sz = 0.60;
          }
        } else if (id === "CRAB") {
          // VOLUMETRIC 3D NEBULA (星云): 11 domain-warped 3D volumetric cloud lobes with genuine 虚实 contrast + crisp 3D starfield
          // Pre-compute deterministic PRNG for clean multi-lobe volumetric sampling
          let nSeed = 19;
          const nrnd = () => {
            nSeed = (nSeed * 1664525 + 1013904223) >>> 0;
            return nSeed / 4294967296;
          };
          const warp3 = (px, py, pz) => {
            const dx1 = Math.sin(py * 1.9 + pz * 1.5) * 0.24 + Math.cos(pz * 1.7 - px * 1.3) * 0.16;
            const dy1 = Math.sin(pz * 1.8 + px * 1.6) * 0.22 + Math.cos(px * 1.5 - py * 1.4) * 0.15;
            const dz1 = Math.sin(px * 1.7 + py * 1.5) * 0.24 + Math.cos(py * 1.6 - pz * 1.3) * 0.16;
            const x1 = px + dx1, y1 = py + dy1, z1 = pz + dz1;
            const dx2 = Math.sin(y1 * 4.1 - z1 * 3.3) * 0.10 + Math.cos(z1 * 3.7 + x1 * 2.9) * 0.07;
            const dy2 = Math.sin(z1 * 3.9 - x1 * 3.5) * 0.09 + Math.cos(x1 * 3.8 + y1 * 3.1) * 0.07;
            const dz2 = Math.sin(x1 * 4.0 - y1 * 3.2) * 0.10 + Math.cos(y1 * 3.6 + z1 * 3.0) * 0.07;
            const x2 = x1 + dx2, y2 = y1 + dy2, z2 = z1 + dz2;
            return [
              x2 + Math.sin(y2 * 8.5 + z2 * 7.1) * 0.032,
              y2 + Math.sin(z2 * 8.2 + x2 * 7.4) * 0.030,
              z2 + Math.sin(x2 * 8.3 + y2 * 7.2) * 0.032,
            ];
          };

          const lobes = [
            // Central Radiant Ionized Cavity (deep 3D volumetric heart, spread across Z)
            { share: 0.11, c: [ 0.02, -0.02,  0.18], r: [0.60, 0.48, 0.62], rz:  0.12, c1: [0.98, 0.34, 0.68], c2: [0.54, 0.22, 0.78], sr: 0.72 },
            { share: 0.08, c: [ 0.42,  0.04,  0.48], r: [0.54, 0.46, 0.60], rz: -0.18, c1: [0.44, 0.58, 1.00], c2: [0.28, 0.24, 0.72], sr: 0.72 },
            { share: 0.09, c: [-0.28,  0.18, -0.44], r: [0.48, 0.44, 0.54], rz:  0.35, c1: [0.82, 0.90, 1.00], c2: [0.46, 0.66, 1.00], sr: 0.56 },
            // Left Sweeping Billowing Copper-Gold & Ivory-Peach Wall (curving deeply through Z)
            { share: 0.09, c: [-0.80,  0.02, -0.58], r: [0.48, 0.54, 0.58], rz:  0.15, c1: [1.00, 0.90, 0.76], c2: [0.88, 0.48, 0.24], sr: 0.55 },
            { share: 0.08, c: [-1.08,  0.26,  0.32], r: [0.56, 0.58, 0.68], rz: -0.25, c1: [0.86, 0.46, 0.22], c2: [0.44, 0.18, 0.24], sr: 0.64 },
            { share: 0.07, c: [-0.58,  0.64,  0.62], r: [0.64, 0.42, 0.62], rz:  0.22, c1: [0.76, 0.44, 0.34], c2: [0.36, 0.24, 0.56], sr: 0.66 },
            { share: 0.07, c: [-0.88, -0.56,  0.42], r: [0.58, 0.46, 0.62], rz: -0.20, c1: [0.88, 0.50, 0.24], c2: [0.48, 0.20, 0.18], sr: 0.64 },
            // Upper-Right Sweeping Teal-Cyan Wing & Far-Right Violet Curtain
            { share: 0.09, c: [ 0.50,  0.54, -0.36], r: [0.58, 0.42, 0.62], rz: -0.28, c1: [0.46, 0.86, 0.96], c2: [0.22, 0.48, 0.72], sr: 0.60 },
            { share: 0.07, c: [ 0.98,  0.08,  0.54], r: [0.52, 0.58, 0.68], rz:  0.15, c1: [0.54, 0.42, 0.88], c2: [0.28, 0.18, 0.52], sr: 0.66 },
            // Lower-Right Rising Golden-Copper Foreground Dust Cliffs
            { share: 0.09, c: [ 0.40, -0.56, -0.64], r: [0.54, 0.46, 0.58], rz:  0.24, c1: [1.00, 0.80, 0.44], c2: [0.68, 0.28, 0.22], sr: 0.54 },
            { share: 0.06, c: [ 0.88, -0.44, -0.28], r: [0.52, 0.42, 0.58], rz: -0.22, c1: [0.94, 0.52, 0.36], c2: [0.54, 0.22, 0.38], sr: 0.60 },
          ];

          // Fill all COUNT points directly on first iteration of the loop and break!
          let cur = 0;
          for (const lb of lobes) {
            const nL = Math.floor(COUNT * lb.share);
            const cr = Math.cos(lb.rz), sr = Math.sin(lb.rz);
            for (let k = 0; k < nL && cur < COUNT; k++) {
              const th = nrnd() * Math.PI * 2;
              const ph = Math.acos(2 * nrnd() - 1);
              const isSheer = nrnd() < lb.sr;
              const radF = isSheer ? Math.pow(nrnd(), 0.55) * 1.18 : 0.42 + 0.56 * Math.pow(nrnd(), 0.85);
              const lx = Math.sin(ph) * Math.cos(th) * lb.r[0] * radF;
              const ly = Math.cos(ph) * lb.r[1] * radF;
              const lz = Math.sin(ph) * Math.sin(th) * lb.r[2] * radF;
              const [wx, wy, wz] = warp3(lx * cr - ly * sr + lb.c[0], lx * sr + ly * cr + lb.c[1], lz + lb.c[2]);
              const tc = Math.max(0, Math.min(1, radF * 0.72 + (nrnd() - 0.5) * 0.28));
              const cc = mix3(lb.c1, lb.c2, tc);
              pos[cur * 3] = wx; pos[cur * 3 + 1] = wy; pos[cur * 3 + 2] = wz;
              col[cur * 4] = cc[0]; col[cur * 4 + 1] = cc[1]; col[cur * 4 + 2] = cc[2];
              col[cur * 4 + 3] = isSheer ? (0.048 + nrnd() * 0.048) : (0.24 + nrnd() * 0.26);
              size[cur] = isSheer ? (2.05 + nrnd() * 1.65) : (0.52 + nrnd() * 0.46);
              cur++;
            }
          }
          // Remaining particles: glittering heart star cluster + crisp 3D surrounding starfield (极实!)
          const remStars = COUNT - cur;
          const clusterEnd = cur + Math.floor(remStars * 0.26);
          while (cur < clusterEnd) {
            const th = nrnd() * Math.PI * 2, ph = Math.acos(2 * nrnd() - 1);
            const rc = Math.pow(nrnd(), 1.35) * 0.58;
            pos[cur * 3] = Math.sin(ph) * Math.cos(th) * rc * 1.15 + 0.04;
            pos[cur * 3 + 1] = Math.cos(ph) * rc * 0.75 - 0.05;
            pos[cur * 3 + 2] = Math.sin(ph) * Math.sin(th) * rc * 0.75;
            const sc = nrnd() > 0.35 ? [1.0, 0.98, 0.95] : [0.74, 0.88, 1.0];
            col[cur * 4] = sc[0]; col[cur * 4 + 1] = sc[1]; col[cur * 4 + 2] = sc[2];
            col[cur * 4 + 3] = 0.88 + nrnd() * 0.12;
            size[cur] = 0.24 + Math.pow(nrnd(), 3.0) * 0.34;
            cur++;
          }
          while (cur < COUNT) {
            const th = nrnd() * Math.PI * 2, ph = Math.acos(2 * nrnd() - 1);
            const rf = 0.72 + Math.pow(nrnd(), 0.58) * 1.95;
            pos[cur * 3] = Math.sin(ph) * Math.cos(th) * rf * 1.35;
            pos[cur * 3 + 1] = Math.cos(ph) * rf * 1.02;
            pos[cur * 3 + 2] = Math.sin(ph) * Math.sin(th) * rf * 1.10;
            const ft = nrnd();
            const sc = ft > 0.72 ? [1.0, 0.90, 0.76] : ft > 0.35 ? [0.82, 0.91, 1.0] : [1.0, 0.98, 0.98];
            col[cur * 4] = sc[0]; col[cur * 4 + 1] = sc[1]; col[cur * 4 + 2] = sc[2];
            col[cur * 4 + 3] = 0.72 + nrnd() * 0.26;
            size[cur] = 0.20 + Math.pow(nrnd(), 3.6) * 0.24;
            cur++;
          }
          break;
        } else {
          // MILKY WAY (银河系): Grand scale, rich Pink-Blue-Purple palette + preserved crisp white starlight
          const h4 = hash(i * 6.19 + 83);
          const h5 = hash(i * 9.47 + 131);
          if (i < COUNT * 0.20) {
            const rBar = Math.pow(h1, 0.62) * 0.72;
            const th = h2 * Math.PI * 2;
            const ph = Math.acos(2 * h3 - 1);
            const bx = Math.sin(ph) * Math.cos(th) * rBar * 1.58;
            const by = Math.cos(ph) * rBar * 0.30;
            const bz = Math.sin(ph) * Math.sin(th) * rBar * 0.64;
            const cb = Math.cos(0.45), sb = Math.sin(0.45);
            x = bx * cb - bz * sb;
            y = by;
            z = bx * sb + bz * cb;
            const coreT = Math.min(1, rBar / 0.72);
            if (h5 > 0.80) {
              // Preserved crisp white starlight in galactic core
              c = [0.95, 0.96, 1.0];
              a = 0.74;
            } else if (coreT < 0.48) {
              // Vivid rose-pink -> lavender-purple core (stays colorful without clipping to white)
              c = mix3([0.88, 0.46, 0.78], [0.62, 0.46, 0.96], coreT / 0.48);
              a = 0.66;
            } else {
              c = mix3([0.62, 0.46, 0.96], [0.36, 0.66, 0.98], (coreT - 0.48) / 0.52);
              a = 0.64;
            }
            sz = 0.62;
          } else if (i < COUNT * 0.88) {
            // 5 Grand Open Sweeping Milky Way Arms that flare & feather outward at tips
            const armIdx = i % 5;
            const isMajor = armIdx === 0 || armIdx === 2;
            const armOffset = [0.45, 1.55, 3.59, 4.72, 2.52][armIdx];
            const armMaxLen = [2.25, 1.76, 2.20, 1.68, 1.56][armIdx];
            const tRad = Math.pow(h1, isMajor ? 0.78 : 0.85);
            const rad = 0.30 + tRad * armMaxLen;

            const tipFlare = Math.pow(tRad, 2.1);
            const angSpread = (h2 + h4 - 1.0) * (0.11 + tipFlare * 0.92);
            const radSpread = (h3 + h5 - 1.0) * (0.04 + tipFlare * 0.40);
            const finalR = Math.max(0.24, rad + radSpread);
            const ang = Math.log(1.0 + finalR * 2.2) * 3.85 + armOffset + angSpread;

            x = Math.cos(ang) * finalR;
            y = (h4 + h5 - 1.0) * (0.06 + tipFlare * 0.16) * (isMajor ? 1.0 : 0.8);
            z = Math.sin(ang) * finalR;
            const n = Math.min(1, tRad);
            if (h5 > 0.84) {
              // Preserved crisp white starlight sprinkled naturally along all arms
              c = [0.94, 0.96, 1.0];
            } else if (n < 0.30) {
              // Inner arm: rose-pink -> electric blue
              c = mix3([0.86, 0.44, 0.78], [0.38, 0.66, 0.98], n / 0.30);
            } else if (n < 0.66) {
              // Mid arm: sapphire blue -> royal violet + pink nebula pockets
              c = h4 > 0.72
                ? mix3([0.88, 0.46, 0.82], [0.66, 0.46, 0.96], h3)
                : mix3([0.36, 0.66, 0.98], [0.56, 0.42, 0.96], (n - 0.30) / 0.36);
            } else {
              // Outer arm: deep twilight violet -> indigo blue
              c = mix3([0.56, 0.42, 0.96], [0.32, 0.36, 0.82], (n - 0.66) / 0.34);
            }
            a = Math.max(0.20, (isMajor ? 0.68 : 0.56) * (1.0 - tipFlare * 0.62));
            sz = 0.64 - tipFlare * 0.16;
          } else {
            const rDust = 0.42 + Math.pow(h1, 0.65) * 2.22;
            const th = h2 * Math.PI * 2;
            x = Math.cos(th) * rDust;
            y = (h3 + h4 - 1.0) * 0.28;
            z = Math.sin(th) * rDust;
            c = h5 > 0.82 ? [0.94, 0.96, 1.0] : mix3([0.84, 0.48, 0.80], [0.42, 0.60, 0.96], h4);
            a = 0.42;
            sz = 0.58;
          }
        }

        pos[i * 3] = x; pos[i * 3 + 1] = y; pos[i * 3 + 2] = z;
        col[i * 4] = c[0]; col[i * 4 + 1] = c[1]; col[i * 4 + 2] = c[2]; col[i * 4 + 3] = a;
        size[i] = sz;
      }
    }

    const res = { pos, col, size, fin };
    sceneCache[id] = res;
    return res;
  }

  async function getSceneData(id) {
    return PHOTO_IDS.has(id) ? await decodePhotoScene(id) : buildProceduralScene(id);
  }

  // --- State & Animation Loop ---
  const urlFormParam = new URLSearchParams(window.location.search).get("form");
  const initialRequested = urlFormParam ? ALL_FORMS.find((f) => f.id.toUpperCase() === urlFormParam.toUpperCase()) : null;
  let currentForm = initialRequested || PROCEDURAL_FORMS.find((f) => f.id === "RAIN") || (PHOTO_FORMS.length ? PHOTO_FORMS[0] : ALL_FORMS[0]);
  let prevForm = currentForm;
  let prevBrachioWalk = -0.34;
  let lastBrachioWalk = -0.34;
  let prevSolarTime = 0.0;
  let lastSolarTime = 0.0;
  let smoothRotY = 0.0;
  let smoothRotX = 0.0;
  let morphProgress = 1.0;
  let formElapsedMs = 0;
  let lastFrameMs = performance.now();
  let time = 0;
  let rotY = 0;
  let rotX = 0.12;
  let isLeftHeld = false;
  let timeScale = 1.0;
  let pointerNDC = [-9, -9];
  let normX = 0, normY = 0;
  let ready = false;
  let switching = false;
  let isActive = true;

  const astroBgGlow = document.getElementById("astro-bg-glow");
  const ASTRO_3DGS_IDS = new Set(["RAIN", "SOLAR", "GALAXY", "PILLARS", "CRAB", "ASTROLABE"]);

  function updateStatusLabel() {
    if (astroBgGlow) {
      astroBgGlow.classList.toggle("active", isActive && ASTRO_3DGS_IDS.has(currentForm.id));
      astroBgGlow.setAttribute(
        "data-astro",
        currentForm.id === "CRAB" ? "nebula"
          : currentForm.id === "SOLAR" ? "solar"
          : currentForm.id === "RAIN" ? "rain"
          : ""
      );
    }
    if (!morphStatus || !isActive) return;
    const lbl = window.pocroFormatFormLabel(currentForm);
    morphStatus.textContent = isLeftHeld
      ? `3DGS: ${lbl} [SLOW]`
      : `3DGS: ${lbl}`;
  }

  async function morphToForm(nextForm) {
    if (switching) return;
    switching = true;
    try {
      const [prevData, nextData] = await Promise.all([
        getSceneData(currentForm.id),
        getSceneData(nextForm.id),
      ]);
      uploadSceneToSlot(prevData, "A");
      uploadSceneToSlot(nextData, "B");
      prevForm = currentForm;
      prevBrachioWalk = lastBrachioWalk;
      prevSolarTime = lastSolarTime;
      currentForm = nextForm;
      morphProgress = 0.0;
      formElapsedMs = 0;
      updateStatusLabel();
      requestSingleFrame();
      syncRunState();
    } finally {
      switching = false;
    }
  }

  function morphRandomForm() {
    const candidates = ALL_FORMS.filter((f) => f.id !== currentForm.id);
    const next = candidates[Math.floor(Math.random() * candidates.length)];
    morphToForm(next);
  }

  // Adaptive device-tier performance profile (reduces particle density & DPR on mobile / low-power devices)
  const reducedMotion = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const isCoarseMobile =
    !!(window.matchMedia && window.matchMedia("(pointer: coarse)").matches) ||
    Math.min(window.innerWidth, window.innerHeight) < 768;
  const cpuCores = navigator.hardwareConcurrency || 8;
  const devMem = navigator.deviceMemory || 8;
  const isLowPower = reducedMotion || cpuCores <= 4 || devMem <= 4;
  const drawStride = (isCoarseMobile && isLowPower) || reducedMotion ? 3 : (isCoarseMobile || isLowPower) ? 2 : 1;
  const drawPointBoost = Math.pow(drawStride, 0.36);
  const dprCap = drawStride >= 3 ? 1 : drawStride === 2 ? 1.5 : 2;

  let indexBuf = null;
  let drawCount = COUNT;
  if (drawStride > 1) {
    const indices = [];
    for (let idx = 0; idx < COUNT; idx += drawStride) indices.push(idx);
    drawCount = indices.length;
    indexBuf = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuf);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);
  }

  // Zero-idle-RAF lifecycle state: auto-pause when tab is hidden or detail modal is open (keeps animating while scrolling through flashcards)
  let rafId = null;
  let needsSingleFrame = false;
  function shouldRun() {
    if (!isActive || document.hidden) return false;
    if (document.body.classList.contains("modal-open")) return false;
    return true;
  }
  function scheduleLoop() {
    if (rafId !== null) return;
    lastFrameMs = performance.now();
    rafId = requestAnimationFrame(render);
  }
  function requestSingleFrame() {
    if (!isActive || document.hidden) return;
    needsSingleFrame = true;
    scheduleLoop();
  }
  function syncRunState() {
    if (shouldRun()) {
      scheduleLoop();
    } else if (rafId !== null && !needsSingleFrame) {
      cancelAnimationFrame(rafId);
      rafId = null;
    }
  }

  // Resize canvas
  let w = 1, h = 1;
  const dpr = Math.min(window.devicePixelRatio || 1, dprCap);
  function resize() {
    w = window.innerWidth;
    h = window.innerHeight;
    canvas.width = Math.floor(w * dpr);
    canvas.height = Math.floor(h * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    if (ready) requestSingleFrame();
  }
  resize();
  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", syncRunState);
  window.addEventListener("scroll", syncRunState, { passive: true });
  if (typeof MutationObserver !== "undefined") {
    new MutationObserver(syncRunState).observe(document.body, { attributes: true, attributeFilter: ["class"] });
    new MutationObserver(() => { if (ready) requestSingleFrame(); }).observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  }

  window.addEventListener("pointermove", (e) => {
    normX = e.clientX / Math.max(w, 1) - 0.5;
    normY = e.clientY / Math.max(h, 1) - 0.5;
    pointerNDC = [normX * 2, -normY * 2];
  });
  window.addEventListener("pointerleave", () => {
    pointerNDC = [-9, -9];
  });
  window.addEventListener("pointerdown", (e) => {
    if (e.button === 0) {
      isLeftHeld = true;
      updateStatusLabel();
    }
  });
  const releaseSlow = () => {
    if (isLeftHeld) {
      isLeftHeld = false;
      updateStatusLabel();
    }
  };
  window.addEventListener("pointerup", releaseSlow);
  window.addEventListener("pointercancel", releaseSlow);
  window.addEventListener("blur", releaseSlow);

  // Initialize first scene & start 60fps WebGL loop
  getSceneData(currentForm.id).then((firstData) => {
    uploadSceneToSlot(firstData, "A");
    uploadSceneToSlot(firstData, "B");
    bindAttr(bufs.posA, locs.aPosA, 3);
    bindAttr(bufs.posB, locs.aPosB, 3);
    bindAttr(bufs.colA, locs.aColA, 4);
    bindAttr(bufs.colB, locs.aColB, 4);
    bindAttr(bufs.sizeA, locs.aSizeA, 1);
    bindAttr(bufs.sizeB, locs.aSizeB, 1);
    bindAttr(bufs.finA, locs.aFinA, 2);
    bindAttr(bufs.finB, locs.aFinB, 2);
    ready = true;
    updateStatusLabel();
    requestSingleFrame();
    syncRunState();
  });

  gl.enable(gl.BLEND);
  gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

  function render() {
    rafId = null;
    if (!isActive || document.hidden) return;
    const running = shouldRun();
    if (!running && !needsSingleFrame) return;
    const singleShot = !running && needsSingleFrame;
    needsSingleFrame = false;

    const nowMs = performance.now();
    const dtMs = singleShot ? 0 : Math.min(50, Math.max(0, nowMs - lastFrameMs));
    lastFrameMs = nowMs;

    const motionMul = reducedMotion ? 0.28 : 1.0;
    const targetScale = isLeftHeld ? 0.16 : motionMul;
    timeScale += (targetScale - timeScale) * 0.12;
    const dt = (dtMs / 1000) * timeScale;

    if (ready) {
      time += dt * 1.2;
      morphProgress = Math.min(1.0, morphProgress + dt * 0.62);
      formElapsedMs += dtMs * timeScale;

      const duration = (currentForm.id === "BRACHIO" || currentForm.id === "SOLAR" || currentForm.id === "RAIN") ? 18000
        : currentForm.id === "WATERLINE" ? 13000
        : currentForm.id === "WHALE" ? 15000
        : (currentForm.id === "ASTROLABE" || currentForm.id === "HOPF" || currentForm.id === "LOTUS") ? 12000
        : 9000;
      if (formElapsedMs >= duration && !switching) {
        morphRandomForm();
      }

      const isPhoto = PHOTO_IDS.has(currentForm.id);
      const isWhale = currentForm.id === "WHALE";
      const isBrachio = currentForm.id === "BRACHIO";
      const wasBrachio = prevForm.id === "BRACHIO" && morphProgress < 0.999;
      const isWaterline = currentForm.id === "WATERLINE";
      const wasWaterline = prevForm.id === "WATERLINE" && morphProgress < 0.999;
      const slotModeFor = (fid) => (
        fid === "JELLYFISH" ? 3.0
        : fid === "HYPERKNOT" ? 4.0
        : fid === "MORPHO" ? 5.0
        : fid === "ASTROLABE" ? 6.0
        : fid === "HOPF" ? 7.0
        : fid === "SOLAR" ? 8.0
        : fid === "LOTUS" ? 9.0
        : fid === "RAIN" ? 10.0
        : 0.0
      );
      const slotModeB = slotModeFor(currentForm.id);
      const slotModeA = morphProgress < 0.999 ? slotModeFor(prevForm.id) : 0.0;
      const isMorpho = currentForm.id === "MORPHO";
      const isJelly = currentForm.id === "JELLYFISH";
      const isAstrolabe = currentForm.id === "ASTROLABE";
      const isHopf = currentForm.id === "HOPF";
      const isLotus = currentForm.id === "LOTUS";
      const isSolar = currentForm.id === "SOLAR";
      const isRain = currentForm.id === "RAIN";
      const isMilkyWay = currentForm.id === "GALAXY";
      const nebulaMode = currentForm.id === "PILLARS" ? 1.0 : currentForm.id === "CRAB" ? 2.0 : 0.0;

      const rotDir = isMilkyWay ? -0.18 : (isJelly || isAstrolabe || isLotus ? 0.18 : isHopf ? 0.22 : 0.28);
      rotY += (isPhoto || isWhale || isBrachio || isWaterline || isMorpho || isSolar || isRain ? 0 : rotDir * dt);

      const targetRotY = isPhoto
        ? Math.sin(time * 0.35) * 0.16 + normX * 0.42
        : isWaterline
          ? Math.sin(time * 0.28) * 0.09 + normX * 0.26
          : isMorpho
            ? Math.sin(time * 0.38) * 0.24 + normX * 0.36
            : isSolar
              ? normX * 0.095
              : isRain
                ? normX * 0.12
                : isHopf
                  ? 0.82 + rotY + normX * 0.35
                  : isWhale
                    ? -0.24 + normX * 0.25
                    : isBrachio
                      ? normX * 0.26
                      : rotY + normX * 0.35;

      const targetRotX = isPhoto
        ? Math.cos(time * 0.28) * 0.06 - normY * 0.24
        : isWaterline
          ? Math.sin(time * 0.42) * 0.035 - normY * 0.14
          : isMorpho
            ? -0.14 - normY * 0.22
            : isAstrolabe
              ? 0.28 - normY * 0.30
              : isHopf
                ? 0.58 - normY * 0.30
                : isLotus
                  ? -0.96 - normY * 0.28
                    : isJelly
                      ? 0.08 - normY * 0.22
                      : isWhale
                        ? -0.22 - normY * 0.20
                        : isBrachio
                          ? -normY * 0.16
                          : isSolar
                            ? -normY * 0.068
                            : isRain
                              ? -normY * 0.08
                              : isMilkyWay
                                ? 0.52 - normY * 0.32
                                : 0.14 - normY * 0.30;

      // Shortest-angle smooth camera interpolation (never unwinds extra 360-degree spins!)
      const camLerp = Math.min(1.0, dt * 4.2);
      const dRotY = Math.atan2(Math.sin(targetRotY - smoothRotY), Math.cos(targetRotY - smoothRotY));
      smoothRotY += dRotY * camLerp;
      smoothRotX += (targetRotX - smoothRotX) * camLerp;
      const activeRotY = smoothRotY;
      const activeRotX = smoothRotX;

      let offX = 0, offY = 0, wPitch = 0, brachioWalk = 0, solarTime = 0;
      if (isWhale) {
        const wp = Math.min(1.08, formElapsedMs / 15000);
        offX = -1.35 + wp * 2.75;
        offY = -0.35 + wp * 0.70 + Math.sin(wp * Math.PI * 2) * 0.22;
        wPitch = Math.atan2(0.70 + Math.cos(wp * Math.PI * 2) * Math.PI * 2 * 0.22, 2.75);
      } else if (isBrachio) {
        // True 3D forward walk along the herd's own +X axis (matched to leg stride, zero 2D skating!)
        const bp = Math.min(1.0, formElapsedMs / 18000);
        brachioWalk = -0.34 + bp * 0.68;
        lastBrachioWalk = brachioWalk;
      } else if (isSolar) {
        solarTime = formElapsedMs / 1000;
        lastSolarTime = solarTime;
      }

      const isDark = document.documentElement.getAttribute("data-theme") !== "light";
      gl.clearColor(0, 0, 0, 0);
      gl.clear(gl.COLOR_BUFFER_BIT);

      gl.uniform1f(locs.uMorph, morphProgress);
      gl.uniform1f(locs.uTime, time);
      gl.uniform1f(locs.uRotX, activeRotX);
      gl.uniform1f(locs.uRotY, activeRotY);
      gl.uniform1f(locs.uAspect, w / Math.max(h, 1));
      gl.uniform1f(locs.uPointScale, Math.min(w, h) * dpr * (isPhoto ? 0.022 : 0.015) * drawPointBoost);
      gl.uniform1f(locs.uIsDark, isDark ? 1.0 : 0.0);
      gl.uniform2f(locs.uPointer, pointerNDC[0], pointerNDC[1]);
      gl.uniform2f(locs.uOffset, offX, offY);
      gl.uniform1f(locs.uWhalePitch, wPitch);
      gl.uniform1f(locs.uIsWhale, isWhale ? 1.0 : 0.0);
      gl.uniform1f(locs.uIsMilkyWay, isMilkyWay ? 1.0 : 0.0);
      gl.uniform1f(locs.uNebulaMode, nebulaMode);
      gl.uniform1f(locs.uIsBrachio, isBrachio ? 1.0 : 0.0);
      gl.uniform1f(locs.uWasBrachio, wasBrachio ? 1.0 : 0.0);
      gl.uniform1f(locs.uBrachioWalk, brachioWalk);
      gl.uniform1f(locs.uPrevBrachioWalk, prevBrachioWalk);
      gl.uniform1f(locs.uIsWaterline, isWaterline ? 1.0 : 0.0);
      gl.uniform1f(locs.uWasWaterline, wasWaterline ? 1.0 : 0.0);
      gl.uniform1f(locs.uSolarTime, solarTime);
      gl.uniform1f(locs.uPrevSolarTime, prevSolarTime);
      gl.uniform1f(locs.uSlotModeA, slotModeA);
      gl.uniform1f(locs.uSlotModeB, slotModeB);

      if (indexBuf) {
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indexBuf);
        gl.drawElements(gl.POINTS, drawCount, gl.UNSIGNED_SHORT, 0);
      } else {
        gl.drawArrays(gl.POINTS, 0, COUNT);
      }
    }

    if (shouldRun() || needsSingleFrame) {
      rafId = requestAnimationFrame(render);
    }
  }
  syncRunState();

  return {
    setActive(flag) {
      isActive = !!flag;
      canvas.classList.toggle("hidden", !isActive);
      if (astroBgGlow) {
        astroBgGlow.classList.toggle("active", isActive && ASTRO_3DGS_IDS.has(currentForm.id));
      }
      if (isActive) {
        lastFrameMs = performance.now();
        updateStatusLabel();
        requestSingleFrame();
      }
      syncRunState();
    },
    morphRandom: morphRandomForm,
    updateStatus: updateStatusLabel,
  };
}

/* ==========================================================================
   2. Cursor Glow + Coordinate Telemetry + Magnetic Buttons
   ========================================================================== */
function initCursorDetails() {
  const glow = document.getElementById("cursor-glow");
  const telemetry = document.getElementById("cursor-telemetry");
  const posSpan = telemetry ? telemetry.querySelector("span") : null;

  window.addEventListener("pointermove", (e) => {
    if (glow) {
      glow.style.left = `${e.clientX}px`;
      glow.style.top = `${e.clientY}px`;
    }
    if (posSpan) {
      const px = String(Math.round(e.clientX)).padStart(4, "0");
      const py = String(Math.round(e.clientY)).padStart(4, "0");
      posSpan.textContent = `POS ${px} · ${py}`;
    }
  });
}

function attachMagneticButtons() {
  document.querySelectorAll(".magnetic").forEach((btn) => {
    btn.addEventListener("pointermove", (e) => {
      const r = btn.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
      btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    });
    btn.addEventListener("pointerleave", () => {
      btn.style.transform = "translate(0px, 0px)";
    });
  });
}

/* ==========================================================================
   3. Live Interactive Mini-App Stages inside Tool Panels
   ========================================================================== */
function buildDeskTranslateLiveStage() {
  const first = TRANSLATE_DEMOS[0];
  const tabsHtml = TRANSLATE_DEMOS.map(
    (d, i) =>
      `<button class="demo-tab ${i === 0 ? "active" : ""}" data-demo-idx="${i}" type="button">${escapeHtml(d.label)}</button>`
  ).join("");

  return `
    <div class="live-stage" id="desk-live-stage">
      <div class="mini-win-bar">
        <div class="traffic-dots"><i></i><i></i><i></i></div>
        <span class="mini-win-title mono">LIVE PREVIEW · DESKTRANSLATE.EXE</span>
      </div>
      <div class="demo-tabs">${tabsHtml}</div>
      <div class="demo-card">
        <div class="demo-source-row">
          <span class="demo-word" id="demo-word">${escapeHtml(first.word)}</span>
          <span class="demo-ipa mono" id="demo-ipa">${escapeHtml(first.ipa)}</span>
        </div>
        <div class="demo-trans" id="demo-trans">${escapeHtml(first.trans)}</div>
        <div class="demo-note" id="demo-note">${escapeHtml(first.note)}</div>
        <div class="wave-row">
          <button class="wave-btn mono" id="demo-wave-btn" type="button">
            <span>试听波形</span>
            <span class="bars" id="demo-bars"><span></span><span></span><span></span><span></span></span>
          </button>
          <span class="mini-win-title mono" id="demo-engine">${escapeHtml(first.engine)}</span>
        </div>
      </div>
    </div>
  `;
}

function buildVellanLiveStage() {
  return `
    <div class="live-stage" id="vellan-live-stage">
      <div class="mini-win-bar">
        <div class="traffic-dots"><i></i><i></i><i></i></div>
        <span class="mini-win-title mono">LIVE PREVIEW · VELLAN</span>
      </div>
      <div class="vellan-console">
        <div class="vellan-grid mono">
          <div class="vellan-tile"><span class="k">FOOTPRINT</span><span class="v">LIGHT</span></div>
          <div class="vellan-tile"><span class="k">RUNTIME</span><span class="v">NATIVE</span></div>
          <div class="vellan-tile"><span class="k">BUILD</span><span class="v">WIN11</span></div>
        </div>
        <div class="vellan-modes">
          <button class="demo-tab active" data-vmode="ready" type="button">运行状态</button>
          <button class="demo-tab" data-vmode="config" type="button">配置入口</button>
        </div>
        <div class="vellan-log mono" id="vellan-log">
          <div><span class="ok">●</span> Vellan desktop package ready</div>
          <div>› Clean native UI · HiDPI scaling enabled</div>
          <div>› Edit <code>tools.json</code> to bind release URL</div>
        </div>
      </div>
    </div>
  `;
}

function wireLiveDemoInteractions() {
  const stage = document.getElementById("desk-live-stage");
  if (stage) {
    const wordEl = document.getElementById("demo-word");
    const ipaEl = document.getElementById("demo-ipa");
    const transEl = document.getElementById("demo-trans");
    const noteEl = document.getElementById("demo-note");
    const engineEl = document.getElementById("demo-engine");
    const waveBtn = document.getElementById("demo-wave-btn");
    const bars = document.getElementById("demo-bars");

    stage.querySelectorAll("[data-demo-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        stage.querySelectorAll("[data-demo-idx]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const item = TRANSLATE_DEMOS[Number(btn.getAttribute("data-demo-idx"))];
        if (!item) return;
        wordEl.textContent = item.word;
        ipaEl.textContent = item.ipa;
        transEl.textContent = item.trans;
        noteEl.textContent = item.note;
        engineEl.textContent = item.engine;
      });
    });

    if (waveBtn && bars) {
      waveBtn.addEventListener("click", () => {
        bars.classList.add("playing");
        showToast("桌面端支持有道 / 百度 / Wiktionary 真实发声");
        setTimeout(() => bars.classList.remove("playing"), 1800);
      });
    }
  }

  const vStage = document.getElementById("vellan-live-stage");
  if (vStage) {
    const vLog = document.getElementById("vellan-log");
    vStage.querySelectorAll("[data-vmode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        vStage.querySelectorAll("[data-vmode]").forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        const mode = btn.getAttribute("data-vmode");
        if (mode === "config") {
          vLog.innerHTML =
            `<div><span class="ok">●</span> 配置文件：tools.json</div>` +
            `<div>› 替换 "id": "vellan" 中的 description / downloads</div>` +
            `<div>› 保存后刷新页面即自动同步最新安装包</div>`;
        } else {
          vLog.innerHTML =
            `<div><span class="ok">●</span> Vellan desktop package ready</div>` +
            `<div>› Clean native UI · HiDPI scaling enabled</div>` +
            `<div>› Edit <code>tools.json</code> to bind release URL</div>`;
        }
      });
    });
  }
}

/* ==========================================================================
   4. Main Catalog Rendering & Modal
   ========================================================================== */
const APP_GROUPS = [
  { id: "study", code: "01", title: "阅读与学习", tag: "READING & STUDY" },
  { id: "productivity", code: "02", title: "效率工具", tag: "PRODUCTIVITY" },
  { id: "creative", code: "03", title: "AI 与创意", tag: "AI & CREATIVE" },
];

function resolveToolGroup(tool) {
  if (tool.group === "study" || tool.group === "productivity" || tool.group === "creative") return tool.group;
  if (tool.group === "reading") return "study";
  if (tool.id === "try-dress") return "creative";
  if (tool.id === "vellan" || tool.id === "paper-translation" || tool.id === "knowledge-base") return "study";
  return "productivity";
}

let allTools = [];
let activeGroup = "all";
let activeFilter = "all";
let searchQuery = "";
let toastTimer = null;
let particleController = null;

const gridEl = document.getElementById("tools-grid");
const emptyEl = document.getElementById("empty-state");
const searchInput = document.getElementById("search-input");
const filterPills = document.getElementById("filter-pills");
const categoryTabs = document.getElementById("category-tabs");
const themeToggleBtn = document.getElementById("theme-toggle");
const langToggleBtn = document.getElementById("lang-toggle");
const uiToggleBtn = document.getElementById("ui-toggle");
const fullscreenToggleBtn = document.getElementById("fullscreen-toggle");
const zenShowUiBtn = document.getElementById("zen-show-ui");
const zenFullscreenBtn = document.getElementById("zen-fullscreen");
const zenMorphBtn = document.getElementById("zen-morph");
const toolCountLabel = document.getElementById("tool-count-label");

const modalBackdrop = document.getElementById("detail-modal");
const modalClose = document.getElementById("modal-close");
const modalTitle = document.getElementById("modal-title");
const modalVer = document.getElementById("modal-ver");
const modalSubtitle = document.getElementById("modal-subtitle");
const modalHighlights = document.getElementById("modal-highlights");
const modalGuide = document.getElementById("modal-guide");
const modalCmdSection = document.getElementById("modal-cmd-section");
const modalCmd = document.getElementById("modal-cmd");
const copyCmdBtn = document.getElementById("copy-cmd-btn");
const modalDownloads = document.getElementById("modal-downloads");
const toastEl = document.getElementById("toast");

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.remove("hidden");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.add("hidden"), 2300);
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  themeToggleBtn.textContent = theme === "dark" ? t("themeLight") : t("themeDark");
}

function initTheme() {
  const saved = localStorage.getItem("pocro-labs-theme") || "dark";
  applyTheme(saved);
  themeToggleBtn.addEventListener("click", () => {
    const next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("pocro-labs-theme", next);
  });
}

function buildToolArtwork(tool) {
  if (tool.coverImage) {
    return `
      <div class="relief-stage">
        <div class="relief-layer l-hero">
          <img class="card-cover-img" src="${escapeHtml(tool.coverImage)}" alt="${escapeHtml(tool.name)}">
        </div>
        <div class="relief-glare" aria-hidden="true"></div>
      </div>
    `;
  }

  const stampSvg = (svg, slotId) => {
    const safeSlot = String(slotId || "card").replace(/[^a-z0-9_-]/gi, "");
    const mark = `<metadata data-fp="FP-2026-758BEBD4E7AA" data-author="caballerodelespejo123-netizen" data-digest="758bebd4e7aa8ee40e92d39164b0ed837a741d366a1d60c24558d1744b45e56a" data-slot="${safeSlot}"/><defs><path id="fp-${safeSlot}" d="M0.4591663,0.9049463 L0.0569279,0.3933247 L0.4783343,0.4145108 L0.2708865,0.2940353"/></defs>`;
    return svg.replace(/(<svg\b[^>]*>)/, `$1${mark}`);
  };

  const wrapRelief = (bgSvg, midSvg, heroSvg, fgSvg) => `
    <div class="relief-stage" aria-label="${escapeHtml(tool.name)} 3D relief preview">
      <div class="relief-layer l-bg">${bgSvg.replace("<svg ", '<svg preserveAspectRatio="xMidYMid slice" ')}</div>
      <div class="relief-layer l-mid">${midSvg}</div>
      <div class="relief-layer l-hero">${stampSvg(heroSvg, tool.id)}</div>
      <div class="relief-layer l-fg">${fgSvg}</div>
      <div class="relief-glare" aria-hidden="true"></div>
      <div class="relief-foil" aria-hidden="true"></div>
    </div>
  `;

  if (tool.id === "desk-translate") {
    // Style 1: Dual-Source Acoustic Moiré Interference & Crystal Magnifying Lens
    let moire = "";
    for (let r = 18; r <= 230; r += 16) {
      const op = (0.34 - (r / 230) * 0.24).toFixed(3);
      moire += `<circle cx="156" cy="166" r="${r}" stroke="#38e8c6" stroke-opacity="${op}" stroke-width="1"/>`;
      moire += `<circle cx="328" cy="134" r="${r}" stroke="#a78bfa" stroke-opacity="${op}" stroke-width="1"/>`;
    }
    let waveBars = "";
    for (let i = 0; i < 34; i++) {
      const x = 42 + i * 11.8;
      const env = Math.sin((i / 33) * Math.PI);
      const h = (8 + Math.abs(Math.sin(i * 0.72) * Math.cos(i * 0.31)) * 68) * (0.28 + 0.72 * env);
      const op = (0.24 + 0.56 * env).toFixed(2);
      waveBars += `<rect x="${x.toFixed(1)}" y="${(150 - h / 2).toFixed(1)}" width="2.6" height="${h.toFixed(1)}" rx="1.3" fill="url(#dt-wave)" fill-opacity="${op}"/>`;
    }
    return wrapRelief(
      // Layer 0: Acoustic Dual-Focus Moiré Interference Field
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="dt-glow-l" cx="32%" cy="56%" r="52%">
            <stop offset="0%" stop-color="#38e8c6" stop-opacity="0.34"/>
            <stop offset="60%" stop-color="#3b82f6" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
          <radialGradient id="dt-glow-r" cx="70%" cy="44%" r="52%">
            <stop offset="0%" stop-color="#a78bfa" stop-opacity="0.36"/>
            <stop offset="60%" stop-color="#6366f1" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="480" height="300" fill="url(#dt-glow-l)"/>
        <rect width="480" height="300" fill="url(#dt-glow-r)"/>
        <g fill="none">${moire}</g>
      </svg>`,
      // Layer 1: Sweeping Acoustic Voiceprint Spectrum Ribbon
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="dt-wave" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38e8c6"/>
            <stop offset="50%" stop-color="#60a5fa"/>
            <stop offset="100%" stop-color="#c084fc"/>
          </linearGradient>
        </defs>
        <path d="M24,150 Q130,96 240,150 T456,150" fill="none" stroke="url(#dt-wave)" stroke-opacity="0.36" stroke-width="1.3"/>
        <path d="M24,150 Q130,204 240,150 T456,150" fill="none" stroke="#93c5fd" stroke-opacity="0.24" stroke-width="1"/>
        ${waveBars}
      </svg>`,
      // Layer 2: Sculpted Crystal Magnifying Optical Lens Refracting Pure Geometric Script Totems
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="dt-lens" cx="34%" cy="30%" r="72%">
            <stop offset="0%" stop-color="#e0f2fe" stop-opacity="0.26"/>
            <stop offset="46%" stop-color="#1e294d" stop-opacity="0.46"/>
            <stop offset="100%" stop-color="#090d1f" stop-opacity="0.70"/>
          </radialGradient>
          <linearGradient id="dt-rim" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.96"/>
            <stop offset="35%" stop-color="#38e8c6" stop-opacity="0.90"/>
            <stop offset="72%" stop-color="#60a5fa" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#c084fc" stop-opacity="0.92"/>
          </linearGradient>
          <linearGradient id="dt-handle" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.86"/>
            <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.82"/>
          </linearGradient>
        </defs>
        <!-- Angled optical handle -->
        <line x1="292" y1="196" x2="346" y2="250" stroke="url(#dt-handle)" stroke-width="14" stroke-linecap="round"/>
        <line x1="292" y1="196" x2="346" y2="250" stroke="#e0f2fe" stroke-opacity="0.55" stroke-width="2" stroke-linecap="round"/>
        <!-- Chromatic aberration offset rings -->
        <circle cx="238" cy="145" r="76" fill="none" stroke="#38e8c6" stroke-opacity="0.34" stroke-width="1.4"/>
        <circle cx="243" cy="149" r="76" fill="none" stroke="#c084fc" stroke-opacity="0.34" stroke-width="1.4"/>
        <!-- Main crystal lens body -->
        <circle cx="240" cy="147" r="74" fill="url(#dt-lens)" stroke="url(#dt-rim)" stroke-width="2.6"/>
        <circle cx="240" cy="147" r="63" fill="none" stroke="#bae6fd" stroke-opacity="0.36" stroke-width="0.9" stroke-dasharray="3 6"/>
        <!-- Pure geometric ancient-script inspired totems magnified inside the lens (zero text) -->
        <g stroke-linecap="round" stroke-linejoin="round">
          <!-- Cuneiform-inspired wedge triad -->
          <polygon points="198,128 214,134 198,140 202,134" fill="#38e8c6" fill-opacity="0.92"/>
          <line x1="204" y1="134" x2="232" y2="134" stroke="#38e8c6" stroke-width="2.4"/>
          <polygon points="212,113 218,125 224,113 218,116" fill="#7dd3fc" fill-opacity="0.88"/>
          <line x1="218" y1="118" x2="218" y2="152" stroke="#93c5fd" stroke-width="2.2"/>
          <!-- Celestial solar crescent & stepped pyramid glyph -->
          <path d="M254,116 A16,16 0 1 1 254,148 A11.5,11.5 0 1 0 254,116 Z" fill="#e0f2fe" fill-opacity="0.92"/>
          <circle cx="262" cy="132" r="4.2" fill="#c084fc"/>
          <path d="M200,174 L280,174 M212,165 L268,165 M226,156 L254,156" stroke="url(#dt-rim)" stroke-width="2.4"/>
        </g>
      </svg>`,
      // Layer 3: Lens Specular Caustic Arc & Harmonic Focal Jewels
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <path d="M196,104 A58,58 0 0 1 268,96" fill="none" stroke="#ffffff" stroke-opacity="0.72" stroke-width="2.6" stroke-linecap="round"/>
        <circle cx="156" cy="166" r="5" fill="#38e8c6" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1"/>
        <circle cx="328" cy="134" r="5" fill="#c084fc" stroke="#ffffff" stroke-opacity="0.7" stroke-width="1"/>
        <path d="M118,86 l2.5,6.5 l6.5,2.5 l-6.5,2.5 l-2.5,6.5 l-2.5,-6.5 l-6.5,-2.5 l6.5,-2.5 z" fill="#7dd3fc"/>
        <path d="M368,214 l2,5.5 l5.5,2 l-5.5,2 l-2,5.5 l-2,-5.5 l-5.5,-2 l5.5,-2 z" fill="#e9d5ff"/>
      </svg>`
    );
  }

  if (tool.id === "copy-remember") {
    // Style 2: Fanned Perspective Translucent Contact-Sheet Memory Slides & Magnetic Needle
    let sprockets = "";
    for (let x = 22; x <= 458; x += 26) {
      sprockets += `<rect x="${x}" y="12" width="10" height="5" rx="1.5"/>`;
      sprockets += `<rect x="${x}" y="283" width="10" height="5" rx="1.5"/>`;
    }
    return wrapRelief(
      // Layer 0: Darkroom Film-Strip Contact Sheet Sprocket Rails & Ambient Sapphire Glow
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="cr-glow" cx="50%" cy="54%" r="62%">
            <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.40"/>
            <stop offset="52%" stop-color="#6366f1" stop-opacity="0.20"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="480" height="300" fill="url(#cr-glow)"/>
        <g fill="#7dd3fc" fill-opacity="0.20">${sprockets}</g>
        <line x1="0" y1="24" x2="480" y2="24" stroke="#38bdf8" stroke-opacity="0.16" stroke-width="0.9"/>
        <line x1="0" y1="276" x2="480" y2="276" stroke="#818cf8" stroke-opacity="0.16" stroke-width="0.9"/>
      </svg>`,
      // Layer 1: Fanned Translucent Memory Slides (Alternating Text & Horizon Snapshot Cards)
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cr-slide" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#22355c" stop-opacity="0.42"/>
            <stop offset="100%" stop-color="#0c1226" stop-opacity="0.60"/>
          </linearGradient>
        </defs>
        <g transform="translate(240, 268)">
          <!-- Far-left slide (-24 deg): alpine horizon screenshot -->
          <g transform="rotate(-24) translate(-64, -198)">
            <rect width="128" height="156" rx="14" fill="url(#cr-slide)" stroke="#38bdf8" stroke-opacity="0.46" stroke-width="1.3"/>
            <rect x="14" y="16" width="100" height="62" rx="8" fill="#0c1730" fill-opacity="0.55" stroke="#38bdf8" stroke-opacity="0.45" stroke-width="1"/>
            <polyline points="22,68 48,38 68,54 88,32 106,68" fill="none" stroke="#38e8c6" stroke-width="1.6" stroke-linejoin="round"/>
            <circle cx="38" cy="30" r="5" fill="#7dd3fc" fill-opacity="0.8"/>
            <line x1="16" y1="96" x2="94" y2="96" stroke="#93c5fd" stroke-opacity="0.55" stroke-width="2.4" stroke-linecap="round"/>
            <line x1="16" y1="110" x2="72" y2="110" stroke="#60a5fa" stroke-opacity="0.40" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <!-- Mid-left slide (-12 deg): structured text snippet -->
          <g transform="rotate(-12) translate(-64, -206)">
            <rect width="128" height="160" rx="14" fill="url(#cr-slide)" stroke="#60a5fa" stroke-opacity="0.58" stroke-width="1.4"/>
            <line x1="18" y1="28" x2="86" y2="28" stroke="#e0f2fe" stroke-opacity="0.65" stroke-width="3" stroke-linecap="round"/>
            <line x1="18" y1="46" x2="108" y2="46" stroke="#7dd3fc" stroke-opacity="0.55" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="18" y1="60" x2="96" y2="60" stroke="#7dd3fc" stroke-opacity="0.45" stroke-width="2.2" stroke-linecap="round"/>
            <line x1="18" y1="74" x2="102" y2="74" stroke="#818cf8" stroke-opacity="0.45" stroke-width="2.2" stroke-linecap="round"/>
          </g>
          <!-- Far-right slide (+24 deg): geometric graphic capture -->
          <g transform="rotate(24) translate(-64, -198)">
            <rect width="128" height="156" rx="14" fill="url(#cr-slide)" stroke="#a78bfa" stroke-opacity="0.48" stroke-width="1.3"/>
            <circle cx="64" cy="54" r="24" fill="#8b5cf6" fill-opacity="0.22" stroke="#c4b5fd" stroke-width="1.3"/>
            <polygon points="64,34 82,66 46,66" fill="none" stroke="#38e8c6" stroke-width="1.4"/>
            <line x1="20" y1="98" x2="104" y2="98" stroke="#c4b5fd" stroke-opacity="0.55" stroke-width="2.4" stroke-linecap="round"/>
          </g>
          <!-- Mid-right slide (+12 deg): dual-pane capture -->
          <g transform="rotate(12) translate(-64, -206)">
            <rect width="128" height="160" rx="14" fill="url(#cr-slide)" stroke="#818cf8" stroke-opacity="0.60" stroke-width="1.4"/>
            <rect x="16" y="20" width="96" height="50" rx="8" fill="#1e1b4b" fill-opacity="0.5" stroke="#a78bfa" stroke-opacity="0.55" stroke-width="1.1"/>
            <path d="M24,56 Q44,30 64,46 T104,34" fill="none" stroke="#e879f9" stroke-width="1.8" stroke-linecap="round"/>
            <line x1="18" y1="88" x2="96" y2="88" stroke="#c4b5fd" stroke-opacity="0.62" stroke-width="2.6" stroke-linecap="round"/>
            <line x1="18" y1="102" x2="76" y2="102" stroke="#93c5fd" stroke-opacity="0.48" stroke-width="2.2" stroke-linecap="round"/>
          </g>
        </g>
      </svg>`,
      // Layer 2: Hero Center Glass Memory Slide Rising Forward
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="cr-hero-card" x1="8%" y1="0%" x2="92%" y2="100%">
            <stop offset="0%" stop-color="#2c4a7e" stop-opacity="0.58"/>
            <stop offset="48%" stop-color="#172445" stop-opacity="0.64"/>
            <stop offset="100%" stop-color="#0d152a" stop-opacity="0.72"/>
          </linearGradient>
          <linearGradient id="cr-stroke" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#f8fafc" stop-opacity="0.96"/>
            <stop offset="46%" stop-color="#38bdf8" stop-opacity="0.88"/>
            <stop offset="100%" stop-color="#a78bfa" stop-opacity="0.86"/>
          </linearGradient>
          <linearGradient id="cr-photo" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0c263e" stop-opacity="0.85"/>
            <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.85"/>
          </linearGradient>
        </defs>
        <g transform="translate(168, 56)">
          <rect width="144" height="184" rx="18" fill="url(#cr-hero-card)" stroke="url(#cr-stroke)" stroke-width="2.2"/>
          <!-- Mini crisp photo-capture viewport -->
          <rect x="16" y="18" width="112" height="76" rx="10" fill="url(#cr-photo)" stroke="#7dd3fc" stroke-opacity="0.62" stroke-width="1.2"/>
          <path d="M16,74 L46,48 L70,64 L96,36 L128,74 L128,94 L16,94 Z" fill="#38bdf8" fill-opacity="0.22"/>
          <polyline points="22,76 46,48 70,64 96,36 122,76" fill="none" stroke="#38e8c6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
          <circle cx="42" cy="36" r="6.5" fill="#e0f2fe" fill-opacity="0.92"/>
          <!-- Structured crisp text memory bars -->
          <line x1="18" y1="116" x2="122" y2="116" stroke="#f8fafc" stroke-opacity="0.94" stroke-width="3.4" stroke-linecap="round"/>
          <line x1="18" y1="133" x2="98" y2="133" stroke="#93c5fd" stroke-opacity="0.86" stroke-width="2.8" stroke-linecap="round"/>
          <line x1="18" y1="149" x2="72" y2="149" stroke="#c4b5fd" stroke-opacity="0.78" stroke-width="2.6" stroke-linecap="round"/>
          <!-- Quick-recall index dots -->
          <circle cx="24" cy="167" r="3" fill="#38e8c6"/>
          <circle cx="38" cy="167" r="3" fill="#60a5fa"/>
          <circle cx="52" cy="167" r="3" fill="#a78bfa"/>
        </g>
      </svg>`,
      // Layer 3: Sculpted Magnetic Pin Needle & Lock-On Caustic Rings
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="cr-pin" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="45%" stop-color="#38e8c6"/>
            <stop offset="100%" stop-color="#6366f1"/>
          </radialGradient>
        </defs>
        <g transform="translate(306, 62)">
          <circle r="24" fill="none" stroke="#38e8c6" stroke-opacity="0.40" stroke-width="1.1" stroke-dasharray="3 4"/>
          <circle r="14" fill="none" stroke="#7dd3fc" stroke-opacity="0.64" stroke-width="1.3"/>
          <line x1="0" y1="0" x2="-16" y2="20" stroke="#e0f2fe" stroke-width="2.2" stroke-linecap="round"/>
          <circle r="7.5" fill="url(#cr-pin)" stroke="#ffffff" stroke-opacity="0.88" stroke-width="1.2"/>
        </g>
        <path d="M116,74 l2.2,6 l6,2.2 l-6,2.2 l-2.2,6 l-2.2,-6 l-6,-2.2 l6,-2.2 z" fill="#7dd3fc"/>
      </svg>`
    );
  }

  if (tool.id === "paper-translation") {
    // Style 3: Diagonal Optical Laser Scan-Beam Split-Field Academic Diptych
    let leftLines = "";
    let rightLines = "";
    const rows = [48, 60, 72, 84, 152, 164, 176, 188, 224, 236, 248];
    rows.forEach((y, idx) => {
      const w1 = idx % 3 === 2 ? 56 : 74;
      const w2 = idx % 2 === 0 ? 70 : 54;
      leftLines += `<line x1="42" y1="${y}" x2="${42 + w1}" y2="${y}"/>`;
      leftLines += `<line x1="130" y1="${y}" x2="${130 + w2}" y2="${y}"/>`;
      rightLines += `<line x1="274" y1="${y}" x2="${274 + w1}" y2="${y}"/>`;
      rightLines += `<line x1="362" y1="${y}" x2="${362 + w2}" y2="${y}"/>`;
    });
    return wrapRelief(
      // Layer 0: Split Atmospheric Field Across the 14-deg Optical Seam
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pt-left-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#1e3a8a" stop-opacity="0.34"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0.06"/>
          </linearGradient>
          <linearGradient id="pt-right-bg" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#7c3aed" stop-opacity="0.36"/>
            <stop offset="58%" stop-color="#06b6d4" stop-opacity="0.22"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </linearGradient>
        </defs>
        <polygon points="0,0 264,0 216,300 0,300" fill="url(#pt-left-bg)"/>
        <polygon points="264,0 480,0 480,300 216,300" fill="url(#pt-right-bg)"/>
      </svg>`,
      // Layer 1: Left Half Raw Dual-Column Blueprint Wireframe Manuscript
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <g stroke="#93c5fd" stroke-opacity="0.42" stroke-width="2.2" stroke-linecap="round">
          ${leftLines}
        </g>
        <!-- Left figure wireframe box + Fourier waveform -->
        <rect x="42" y="100" width="160" height="38" rx="6" fill="#1e293b" fill-opacity="0.36" stroke="#60a5fa" stroke-opacity="0.46" stroke-width="1.1"/>
        <path d="M52,126 Q72,106 92,120 T132,114 T172,122 T192,112" fill="none" stroke="#93c5fd" stroke-opacity="0.65" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Left chart block -->
        <rect x="42" y="200" width="74" height="14" rx="4" fill="#3b82f6" fill-opacity="0.20" stroke="#60a5fa" stroke-opacity="0.42" stroke-width="1"/>
      </svg>`,
      // Layer 2: Right Half Illuminated Translated Columns + Alignment Vectors + OCR Frame
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pt-tr-line" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38e8c6"/>
            <stop offset="55%" stop-color="#93c5fd"/>
            <stop offset="100%" stop-color="#c4b5fd"/>
          </linearGradient>
        </defs>
        <!-- Illuminated translated dual columns -->
        <g stroke="url(#pt-tr-line)" stroke-opacity="0.90" stroke-width="2.6" stroke-linecap="round">
          ${rightLines}
        </g>
        <!-- Highlighted equation / figure card with crisp OCR crop corners -->
        <rect x="274" y="100" width="160" height="38" rx="7" fill="#6366f1" fill-opacity="0.22" stroke="#38e8c6" stroke-opacity="0.80" stroke-width="1.4"/>
        <path d="M284,126 Q304,106 324,120 T364,114 T404,122 T424,112" fill="none" stroke="#5eead4" stroke-width="2.1" stroke-linecap="round"/>
        <path d="M270,108 L270,96 L282,96 M426,96 L438,96 L438,108 M270,130 L270,142 L282,142 M426,142 L438,142 L438,130" fill="none" stroke="#f8fafc" stroke-width="1.6" stroke-linecap="round"/>
        <!-- Highlighted semantic translation callout bar -->
        <rect x="274" y="200" width="158" height="14" rx="5" fill="#38e8c6" fill-opacity="0.22" stroke="#5eead4" stroke-opacity="0.72" stroke-width="1.1"/>
        <!-- Cross-seam synchronization arcs -->
        <g fill="none" stroke="url(#pt-tr-line)" stroke-width="1.5" stroke-dasharray="4 5" stroke-opacity="0.75">
          <path d="M206,72 C226,64 246,80 270,72"/>
          <path d="M206,119 C226,112 246,126 270,119"/>
          <path d="M206,207 C226,200 246,214 270,207"/>
        </g>
      </svg>`,
      // Layer 3: Blazing Diagonal Optical Scan Laser Blade & Alignment Prism
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pt-laser-aura" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#60a5fa" stop-opacity="0"/>
            <stop offset="42%" stop-color="#60a5fa" stop-opacity="0.28"/>
            <stop offset="50%" stop-color="#ffffff" stop-opacity="0.72"/>
            <stop offset="58%" stop-color="#38e8c6" stop-opacity="0.28"/>
            <stop offset="100%" stop-color="#a78bfa" stop-opacity="0"/>
          </linearGradient>
          <linearGradient id="pt-laser-core" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#93c5fd"/>
            <stop offset="35%" stop-color="#ffffff"/>
            <stop offset="70%" stop-color="#5eead4"/>
            <stop offset="100%" stop-color="#c084fc"/>
          </linearGradient>
        </defs>
        <polygon points="242,0 286,0 238,300 194,300" fill="url(#pt-laser-aura)"/>
        <line x1="264" y1="0" x2="216" y2="300" stroke="url(#pt-laser-core)" stroke-width="2.6"/>
        <circle cx="240" cy="150" r="14" fill="#0b132b" fill-opacity="0.62" stroke="url(#pt-laser-core)" stroke-width="2"/>
        <polygon points="240,141 249,150 240,159 231,150" fill="#ffffff" fill-opacity="0.92"/>
      </svg>`
    );
  }

  if (tool.id === "knowledge-base") {
    // Style 4: Procedural Dither/Stipple Pointillist Neural Canopy & Hyperbolic Geodesic Graph
    let stipple = "";
    const N = 220;
    const golden = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i++) {
      const t = (i + 0.5) / N;
      const rr = Math.sqrt(t);
      const ang = i * golden;
      // Sculpted organic double-lobe canopy silhouette
      const lobe = 1 + 0.22 * Math.cos(ang * 2) - 0.10 * Math.sin(ang * 3);
      const x = 240 + Math.cos(ang) * rr * 146 * lobe;
      const y = 148 + Math.sin(ang) * rr * 102 * lobe;
      // Pseudo-3D directional lighting shading for true Dither Veil relief
      const nx = (x - 240) / 146;
      const ny = (y - 148) / 102;
      const nz = Math.sqrt(Math.max(0.04, 1 - Math.min(0.96, nx * nx + ny * ny)));
      const lum = Math.max(0.18, Math.min(1, -0.45 * nx - 0.55 * ny + 0.72 * nz));
      const rad = (0.95 + lum * 2.35).toFixed(2);
      const color = i % 5 === 0 ? "#a78bfa" : (i % 3 === 0 ? "#38bdf8" : (lum > 0.72 ? "#ecfeff" : "#34d399"));
      const op = (0.24 + lum * 0.68).toFixed(2);
      stipple += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${rad}" fill="${color}" fill-opacity="${op}"/>`;
    }
    const hubs = [
      [240, 146, 10, "#34d399"],
      [148, 108, 6.5, "#5eead4"],
      [332, 102, 7, "#60a5fa"],
      [134, 188, 6, "#818cf8"],
      [348, 192, 6.5, "#34d399"],
      [238, 72, 5.5, "#a7f3d0"],
      [246, 224, 5.5, "#c4b5fd"],
    ];
    let hubSvg = "";
    hubs.forEach(([x, y, s, c]) => {
      hubSvg += `<polygon points="${x},${y - s} ${x + s},${y} ${x},${y + s} ${x - s},${y}" fill="#0a1628" fill-opacity="0.72" stroke="${c}" stroke-width="1.8"/>`;
      hubSvg += `<circle cx="${x}" cy="${y}" r="${(s * 0.32).toFixed(1)}" fill="#ffffff"/>`;
    });
    return wrapRelief(
      // Layer 0: Hyperbolic Poincaré Disk & Deep Emerald-Indigo Atmosphere
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="kb-glow" cx="48%" cy="46%" r="60%">
            <stop offset="0%" stop-color="#10b981" stop-opacity="0.38"/>
            <stop offset="52%" stop-color="#6366f1" stop-opacity="0.18"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="480" height="300" fill="url(#kb-glow)"/>
        <g fill="none" stroke="#34d399" stroke-opacity="0.20" stroke-width="0.9">
          <circle cx="240" cy="148" r="134" stroke-dasharray="2 5"/>
          <circle cx="240" cy="148" r="96" stroke-opacity="0.14"/>
          <path d="M108,128 Q240,174 372,128"/>
          <path d="M126,210 Q240,120 354,210"/>
        </g>
      </svg>`,
      // Layer 1: Procedural Dithered Pointillist 3D Canopy Sculpture
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">${stipple}</svg>`,
      // Layer 2: Luminous Bi-Directional Geodesic Arcs & Faceted Diamond Knowledge Hubs
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="kb-arc" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#a7f3d0"/>
            <stop offset="50%" stop-color="#38bdf8"/>
            <stop offset="100%" stop-color="#a78bfa"/>
          </linearGradient>
        </defs>
        <g fill="none" stroke="url(#kb-arc)" stroke-linecap="round">
          <path d="M148,108 Q198,116 240,146" stroke-width="1.9" stroke-opacity="0.92"/>
          <path d="M332,102 Q284,114 240,146" stroke-width="1.9" stroke-opacity="0.92"/>
          <path d="M134,188 Q190,174 240,146" stroke-width="1.7" stroke-opacity="0.84"/>
          <path d="M348,192 Q290,176 240,146" stroke-width="1.7" stroke-opacity="0.84"/>
          <path d="M238,72 Q242,108 240,146 Q244,186 246,224" stroke-width="1.5" stroke-opacity="0.78"/>
          <path d="M148,108 Q240,56 332,102" stroke-width="1.2" stroke-dasharray="4 5" stroke-opacity="0.58"/>
          <path d="M134,188 Q240,242 348,192" stroke-width="1.2" stroke-dasharray="4 5" stroke-opacity="0.58"/>
        </g>
        <circle cx="240" cy="146" r="24" fill="none" stroke="#6ee7b7" stroke-opacity="0.46" stroke-width="1.1"/>
        ${hubSvg}
      </svg>`,
      // Layer 3: Radiant Bi-Link Core Flare & Orbiting Sparks
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <path d="M240,126 l3,17 l17,3 l-17,3 l-3,17 l-3,-17 l-17,-3 l17,-3 z" fill="#ffffff" fill-opacity="0.46"/>
        <circle cx="192" cy="124" r="3" fill="#6ee7b7"/>
        <circle cx="290" cy="122" r="3" fill="#7dd3fc"/>
        <circle cx="188" cy="172" r="2.8" fill="#c4b5fd"/>
        <circle cx="294" cy="174" r="2.8" fill="#5eead4"/>
      </svg>`
    );
  }

  if (tool.id === "project-management") {
    // Style 5: True 30-deg Isometric Exploded Glass Strata & Octagonal SHA-256 Wax-Seal Monolith
    let isoGrid = "";
    for (let k = -6; k <= 6; k++) {
      isoGrid += `<line x1="${240 + k * 42 - 220}" y1="${150 + 127}" x2="${240 + k * 42 + 220}" y2="${150 - 127}"/>`;
      isoGrid += `<line x1="${240 + k * 42 - 220}" y1="${150 - 127}" x2="${240 + k * 42 + 220}" y2="${150 + 127}"/>`;
    }
    const isoDeck = (cy, rx, ry, h, fillId, strokeCol, barSpec) => {
      const top = `240,${cy - ry} ${240 + rx},${cy} 240,${cy + ry} ${240 - rx},${cy}`;
      const leftEdge = `${240 - rx},${cy} 240,${cy + ry} 240,${cy + ry + h} ${240 - rx},${cy + h}`;
      const rightEdge = `${240 + rx},${cy} 240,${cy + ry} 240,${cy + ry + h} ${240 + rx},${cy + h}`;
      let bars = "";
      if (barSpec) {
        barSpec.forEach(([x1, y1, x2, y2, c]) => {
          bars += `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3.6" stroke-linecap="round"/>`;
        });
      }
      return `
        <polygon points="${leftEdge}" fill="#0a2538" fill-opacity="0.62" stroke="${strokeCol}" stroke-opacity="0.45" stroke-width="1"/>
        <polygon points="${rightEdge}" fill="#141e42" fill-opacity="0.62" stroke="${strokeCol}" stroke-opacity="0.45" stroke-width="1"/>
        <polygon points="${top}" fill="url(#${fillId})" stroke="${strokeCol}" stroke-width="1.7" stroke-linejoin="round"/>
        ${bars}
      `;
    };
    return wrapRelief(
      // Layer 0: Crisp 30-deg Axonometric Blueprint Plane
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="pm-glow" cx="50%" cy="48%" r="62%">
            <stop offset="0%" stop-color="#14b8a6" stop-opacity="0.42"/>
            <stop offset="54%" stop-color="#3b82f6" stop-opacity="0.20"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <rect width="480" height="300" fill="url(#pm-glow)"/>
        <g stroke="#2dd4bf" stroke-opacity="0.14" stroke-width="0.8">${isoGrid}</g>
      </svg>`,
      // Layer 1: Lower Floating Isometric Glass Archive Strata (3 Stepped Decks)
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pm-slab-a" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#0f3d47" stop-opacity="0.48"/>
            <stop offset="100%" stop-color="#0f172a" stop-opacity="0.68"/>
          </linearGradient>
          <linearGradient id="pm-slab-b" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#154759" stop-opacity="0.52"/>
            <stop offset="100%" stop-color="#172554" stop-opacity="0.66"/>
          </linearGradient>
        </defs>
        ${isoDeck(220, 122, 50, 9, "pm-slab-a", "#2dd4bf", [[196, 224, 246, 204, "#2dd4bf"], [224, 236, 286, 212, "#60a5fa"]])}
        ${isoDeck(174, 114, 46, 9, "pm-slab-b", "#38bdf8", [[186, 174, 244, 152, "#5eead4"], [216, 188, 284, 162, "#818cf8"]])}
      </svg>`,
      // Layer 2: Crown Translucent Strata Deck + Vertical Laser Milestone Alignment Pillars
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pm-slab-top" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#2dd4bf" stop-opacity="0.34"/>
            <stop offset="52%" stop-color="#1d4ed8" stop-opacity="0.42"/>
            <stop offset="100%" stop-color="#0f172a" stop-opacity="0.68"/>
          </linearGradient>
          <linearGradient id="pm-beam" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
            <stop offset="45%" stop-color="#5eead4" stop-opacity="0.72"/>
            <stop offset="100%" stop-color="#3b82f6" stop-opacity="0.10"/>
          </linearGradient>
        </defs>
        <!-- Vertical laser milestone alignment shafts piercing through strata -->
        <line x1="184" y1="126" x2="184" y2="232" stroke="url(#pm-beam)" stroke-width="1.6" stroke-dasharray="3 4"/>
        <line x1="296" y1="126" x2="296" y2="232" stroke="url(#pm-beam)" stroke-width="1.6" stroke-dasharray="3 4"/>
        <line x1="240" y1="64" x2="240" y2="254" stroke="url(#pm-beam)" stroke-width="2.2"/>
        ${isoDeck(126, 108, 44, 10, "pm-slab-top", "#99f6e4", [
          [188, 128, 242, 106, "#99f6e4"],
          [214, 140, 276, 115, "#38bdf8"],
          [242, 148, 294, 127, "#a78bfa"],
        ])}
        <!-- Milestone node pins on upper deck -->
        <circle cx="188" cy="128" r="4" fill="#ffffff"/>
        <circle cx="276" cy="115" r="4" fill="#ffffff"/>
        <circle cx="294" cy="127" r="3.6" fill="#5eead4"/>
      </svg>`,
      // Layer 3: Floating Octagonal Cryptographic SHA-256 Faceted Seal Jewel
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="pm-seal" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#ecfeff"/>
            <stop offset="48%" stop-color="#2dd4bf"/>
            <stop offset="100%" stop-color="#3b82f6"/>
          </linearGradient>
        </defs>
        <g transform="translate(240, 62)">
          <polygon points="0,-24 17,-17 24,0 17,17 0,24 -17,17 -24,0 -17,-17" fill="#091d2d" fill-opacity="0.72" stroke="url(#pm-seal)" stroke-width="2"/>
          <polygon points="0,-13 11,0 0,13 -11,0" fill="url(#pm-seal)" fill-opacity="0.92"/>
          <circle r="3.2" fill="#ffffff"/>
        </g>
        <path d="M126,92 l2,6 l6,2 l-6,2 l-2,6 l-2,-6 l-6,-2 l6,-2 z" fill="#5eead4"/>
        <path d="M358,202 l2,5.5 l5.5,2 l-5.5,2 l-2,5.5 l-2,-5.5 l-5.5,-2 l5.5,-2 z" fill="#93c5fd"/>
      </svg>`
    );
  }

  if (tool.id === "try-dress") {
    // Style 6: Editorial Chiaroscuro Spotlight & Parametric 18-Strand Kinetic Couture Ribbon Gown
    let ribbons = "";
    for (let i = -8; i <= 8; i++) {
      const k = i / 8; // -1..1 across dress width
      const colX = 240 + k * 14;
      const shX = 240 + k * 36;
      const waistX = 240 + k * 19;
      const hipX = 240 + k * 56;
      const hemX = 240 + k * 102 + Math.sin(k * 2.2) * 8;
      const hemY = 252 - Math.abs(k) * 14 + Math.cos(k * 3.1) * 7;
      const sw = (1.05 + (1 - Math.abs(k)) * 1.15).toFixed(2);
      const op = (0.38 + (1 - Math.abs(k)) * 0.54).toFixed(2);
      const stroke = k < -0.15 ? "url(#td-rib-l)" : (k > 0.15 ? "url(#td-rib-r)" : "#ffffff");
      ribbons += `<path d="M${colX.toFixed(1)},52 C${shX.toFixed(1)},78 ${waistX.toFixed(1)},114 ${waistX.toFixed(1)},136 C${hipX.toFixed(1)},168 ${hemX.toFixed(1)},216 ${hemX.toFixed(1)},${hemY.toFixed(1)}" fill="none" stroke="${stroke}" stroke-width="${sw}" stroke-opacity="${op}" stroke-linecap="round"/>`;
    }
    // Horizontal sculptural couture hoop contours
    const hoops = [
      [84, 30, 7, 0.56, "#f0abfc"],
      [136, 20, 5.5, 0.85, "#ffffff"],
      [182, 54, 12, 0.52, "#c084fc"],
      [230, 88, 17, 0.44, "#60a5fa"],
    ]
      .map(([y, rx, ry, op, c]) => `<ellipse cx="240" cy="${y}" rx="${rx}" ry="${ry}" fill="none" stroke="${c}" stroke-opacity="${op}" stroke-width="1.25"/>`)
      .join("");
    return wrapRelief(
      // Layer 0: Dramatic Editorial Runway Chiaroscuro Spotlight Beam
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="td-spot" x1="18%" y1="0%" x2="78%" y2="100%">
            <stop offset="0%" stop-color="#f0abfc" stop-opacity="0.34"/>
            <stop offset="48%" stop-color="#818cf8" stop-opacity="0.16"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </linearGradient>
          <radialGradient id="td-floor" cx="50%" cy="88%" r="44%">
            <stop offset="0%" stop-color="#e879f9" stop-opacity="0.32"/>
            <stop offset="60%" stop-color="#60a5fa" stop-opacity="0.14"/>
            <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
          </radialGradient>
        </defs>
        <polygon points="88,0 248,0 416,300 132,300" fill="url(#td-spot)"/>
        <rect width="480" height="300" fill="url(#td-floor)"/>
        <!-- Minimalist editorial framing ratio lines -->
        <line x1="76" y1="30" x2="76" y2="270" stroke="#e9d5ff" stroke-opacity="0.18" stroke-width="0.9"/>
        <line x1="404" y1="30" x2="404" y2="270" stroke="#93c5fd" stroke-opacity="0.18" stroke-width="0.9"/>
      </svg>`,
      // Layer 1: 360-deg Runway Turntable Ellipses & Golden-Ratio Drape Arcs
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="td-ring" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stop-color="#38bdf8"/>
            <stop offset="50%" stop-color="#f0abfc"/>
            <stop offset="100%" stop-color="#818cf8"/>
          </linearGradient>
        </defs>
        <ellipse cx="240" cy="252" rx="142" ry="26" fill="none" stroke="url(#td-ring)" stroke-opacity="0.54" stroke-width="1.5"/>
        <ellipse cx="240" cy="252" rx="108" ry="18" fill="none" stroke="#e9d5ff" stroke-opacity="0.36" stroke-width="1" stroke-dasharray="4 6"/>
        <path d="M110,168 C154,96 326,96 370,168" fill="none" stroke="#c084fc" stroke-opacity="0.28" stroke-width="1" stroke-dasharray="2 6"/>
      </svg>`,
      // Layer 2: Parametric 18-Strand Kinetic Haute-Couture Silk Ribbon Gown
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="td-rib-l" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#f8fafc"/>
            <stop offset="48%" stop-color="#60a5fa"/>
            <stop offset="100%" stop-color="#a78bfa"/>
          </linearGradient>
          <linearGradient id="td-rib-r" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="48%" stop-color="#f0abfc"/>
            <stop offset="100%" stop-color="#6366f1"/>
          </linearGradient>
          <linearGradient id="td-silhouette" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#60a5fa" stop-opacity="0.20"/>
            <stop offset="52%" stop-color="#a78bfa" stop-opacity="0.24"/>
            <stop offset="100%" stop-color="#e879f9" stop-opacity="0.16"/>
          </linearGradient>
        </defs>
        <!-- Translucent inner silk volume veil -->
        <path d="M226,52 C204,78 221,114 221,136 C184,168 138,216 138,242 Q240,266 342,242 C342,216 296,168 259,136 C259,114 276,78 254,52 Z" fill="url(#td-silhouette)"/>
        ${hoops}
        ${ribbons}
        <!-- Sculpted couture neckline collar -->
        <ellipse cx="240" cy="52" rx="15" ry="5" fill="#1e1b4b" fill-opacity="0.58" stroke="#f8fafc" stroke-width="1.6"/>
      </svg>`,
      // Layer 3: Atelier Pearl-Orchid Waist Clasp & Floating Editorial Stardust
      `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <radialGradient id="td-gem" cx="35%" cy="35%" r="65%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="48%" stop-color="#f0abfc"/>
            <stop offset="100%" stop-color="#6366f1"/>
          </radialGradient>
        </defs>
        <circle cx="240" cy="136" r="6.5" fill="url(#td-gem)" stroke="#ffffff" stroke-width="1.2"/>
        <path d="M240,118 l2,16 l16,2 l-16,2 l-2,16 l-2,-16 l-16,-2 l16,-2 z" fill="#ffffff" fill-opacity="0.55"/>
        <path d="M138,88 l2,6 l6,2 l-6,2 l-2,6 l-2,-6 l-6,-2 l6,-2 z" fill="#7dd3fc"/>
        <path d="M352,174 l2.4,6.5 l6.5,2.4 l-6.5,2.4 l-2.4,6.5 l-2.4,-6.5 l-6.5,-2.4 l6.5,-2.4 z" fill="#f0abfc"/>
      </svg>`
    );
  }

  // Style 7 — Vellan (Hero Wide Card): Architectural Micro-Louvers + Fanned Open Origami Folio + Spectral Crystal Prism
  let louvers = "";
  for (let i = 0; i < 32; i++) {
    const x = 10 + i * 14.8;
    const wave = 0.5 + 0.5 * Math.sin(i * 0.34 - 0.8);
    const op = (0.04 + wave * 0.17).toFixed(3);
    const col = i < 12 ? "#38e8c6" : (i < 22 ? "#60a5fa" : "#a78bfa");
    louvers += `<rect x="${x.toFixed(1)}" y="0" width="5.5" height="300" fill="${col}" fill-opacity="${op}"/>`;
  }
  // 6-band chromatic dispersion fan exiting the floating prism across the fanned book pages
  const specBands = [
    ["252,126 480,68 480,92 256,133", "#ecfeff", 0.30],
    ["256,133 480,92 480,120 259,140", "#38e8c6", 0.30],
    ["259,140 480,120 480,152 262,147", "#38bdf8", 0.28],
    ["262,147 480,152 480,186 265,154", "#818cf8", 0.26],
    ["265,154 480,186 480,220 268,160", "#a78bfa", 0.24],
    ["268,160 480,220 480,254 271,166", "#f0abfc", 0.20],
  ]
    .map(([pts, col, op]) => `<polygon points="${pts}" fill="${col}" fill-opacity="${op}"/>`)
    .join("");
  return wrapRelief(
    // Layer 0: Editorial Vertical Micro-Louvers (Fluted Glass Architectural Blinds)
    `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="vl-glow" cx="46%" cy="48%" r="64%">
          <stop offset="0%" stop-color="#38bdf8" stop-opacity="0.34"/>
          <stop offset="52%" stop-color="#8b5cf6" stop-opacity="0.22"/>
          <stop offset="100%" stop-color="#060812" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="480" height="300" fill="url(#vl-glow)"/>
      ${louvers}
    </svg>`,
    // Layer 1: Sweeping Asymmetric Open-Folio Sculptural Pages Fanning from Central Spine
    `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vl-page-l" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#1e3a5f" stop-opacity="0.32"/>
          <stop offset="100%" stop-color="#0c1328" stop-opacity="0.58"/>
        </linearGradient>
        <linearGradient id="vl-page-r" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#312e81" stop-opacity="0.36"/>
          <stop offset="100%" stop-color="#0f172a" stop-opacity="0.62"/>
        </linearGradient>
      </defs>
      <!-- Left fanned sculptural leaves -->
      <path d="M236,248 C178,224 114,228 54,238 L78,132 C136,122 192,136 236,166 Z" fill="url(#vl-page-l)" stroke="#38e8c6" stroke-opacity="0.40" stroke-width="1.3"/>
      <path d="M236,248 C184,214 128,206 72,210 L102,110 C154,108 198,130 236,166 Z" fill="url(#vl-page-l)" stroke="#60a5fa" stroke-opacity="0.58" stroke-width="1.5"/>
      <path d="M236,248 C192,206 144,190 96,188 L128,94 C172,98 206,126 236,166 Z" fill="url(#vl-page-l)" stroke="#bae6fd" stroke-opacity="0.72" stroke-width="1.6"/>
      <!-- Right fanned sculptural leaves -->
      <path d="M236,248 C296,224 362,228 426,238 L402,132 C342,122 284,136 236,166 Z" fill="url(#vl-page-r)" stroke="#a78bfa" stroke-opacity="0.46" stroke-width="1.3"/>
      <path d="M236,248 C290,214 348,206 406,210 L376,110 C322,108 276,130 236,166 Z" fill="url(#vl-page-r)" stroke="#c084fc" stroke-opacity="0.62" stroke-width="1.5"/>
      <path d="M236,248 C282,206 332,190 382,188 L350,94 C304,98 268,126 236,166 Z" fill="url(#vl-page-r)" stroke="#e9d5ff" stroke-opacity="0.78" stroke-width="1.6"/>
      <!-- Glowing book spine anchor -->
      <line x1="236" y1="166" x2="236" y2="252" stroke="#ffffff" stroke-opacity="0.75" stroke-width="2" stroke-linecap="round"/>
    </svg>`,
    // Layer 2: Floating Crystal Prism Splitting White Light into a 6-Band Chromatic Spectrum
    `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="vl-beam-in" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.08"/>
          <stop offset="100%" stop-color="#ffffff" stop-opacity="0.96"/>
        </linearGradient>
        <linearGradient id="vl-prism-l" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#38e8c6" stop-opacity="0.34"/>
          <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.58"/>
        </linearGradient>
        <linearGradient id="vl-prism-r" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#c084fc" stop-opacity="0.40"/>
          <stop offset="100%" stop-color="#172554" stop-opacity="0.62"/>
        </linearGradient>
        <linearGradient id="vl-edge" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ffffff" stop-opacity="0.98"/>
          <stop offset="50%" stop-color="#7dd3fc" stop-opacity="0.88"/>
          <stop offset="100%" stop-color="#f0abfc" stop-opacity="0.86"/>
        </linearGradient>
      </defs>
      <!-- Chromatic rainbow dispersion fan -->
      ${specBands}
      <!-- Incoming razor-sharp white light ray -->
      <polygon points="0,78 214,132 211,142 0,94" fill="url(#vl-beam-in)" opacity="0.34"/>
      <line x1="0" y1="86" x2="213" y2="137" stroke="url(#vl-beam-in)" stroke-width="2.6"/>
      <!-- Faceted 3D triangular crystal optical prism -->
      <polygon points="236,64 184,166 236,148" fill="url(#vl-prism-l)" stroke="url(#vl-edge)" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="236,64 288,166 236,148" fill="url(#vl-prism-r)" stroke="url(#vl-edge)" stroke-width="2" stroke-linejoin="round"/>
      <polygon points="184,166 288,166 236,148" fill="#0b1228" fill-opacity="0.54" stroke="url(#vl-edge)" stroke-width="1.5" stroke-linejoin="round"/>
      <!-- Internal refraction caustic bridge -->
      <line x1="213" y1="137" x2="262" y2="146" stroke="#ffffff" stroke-opacity="0.86" stroke-width="2.2"/>
    </svg>`,
    // Layer 3: Sharp Caustic Refraction Sparkles Riding the Light Path
    `<svg viewBox="0 0 480 300" xmlns="http://www.w3.org/2000/svg">
      <path d="M213,122 l2.5,12.5 l12.5,2.5 l-12.5,2.5 l-2.5,12.5 l-2.5,-12.5 l-12.5,-2.5 l12.5,-2.5 z" fill="#ffffff" fill-opacity="0.90"/>
      <path d="M236,48 l2,14 l14,2 l-14,2 l-2,14 l-2,-14 l-14,-2 l14,-2 z" fill="#ecfeff" fill-opacity="0.72"/>
      <circle cx="348" cy="116" r="3.6" fill="#38e8c6"/>
      <circle cx="394" cy="154" r="3.2" fill="#7dd3fc"/>
      <circle cx="372" cy="198" r="3.8" fill="#f0abfc"/>
    </svg>`
  );
}

function safeAccent(value, fallback) {
  return typeof value === "string" && /^#[0-9a-fA-F]{3,8}$/.test(value.trim()) ? value.trim() : fallback;
}

function shortPlatforms(platforms) {
  const out = [];
  (platforms || []).forEach((p) => {
    const s = String(p).toLowerCase();
    let tag = null;
    if (s.includes("windows")) tag = "WIN11";
    else if (s.includes("android")) tag = "ANDROID";
    else if (s.includes("ios")) tag = "iOS";
    else if (s.includes("gnome")) tag = "GNOME";
    else if (s.includes("linux")) tag = "LINUX";
    else if (s.includes("chrome") || s.includes("edge") || s.includes("扩展") || s.includes("extension")) tag = "EXT";
    else if (s.includes("pwa") || s.includes("mobile")) tag = "WEB·PWA";
    else if (s.includes("web") || s.includes("浏览器") || s.includes("browser") || s.includes("离线") || s.includes("offline")) tag = "WEB";
    if (tag && !out.includes(tag)) out.push(tag);
  });
  return out.slice(0, 3);
}

function renderSiteExtras() {
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  // Live stats
  const platformSet = new Set();
  allTools.forEach((tool) => shortPlatforms(tool.platforms).forEach((p) => platformSet.add(p.replace("WEB·PWA", "WEB"))));
  const appsEl = document.getElementById("stat-apps");
  if (appsEl) appsEl.setAttribute("data-count-to", String(allTools.length || 0));
  const platEl = document.getElementById("stat-platforms");
  if (platEl) platEl.setAttribute("data-count-to", String(platformSet.size || 0));
  if (typeof window.pocroRunCountUp === "function") window.pocroRunCountUp();
  else {
    if (appsEl) appsEl.textContent = String(allTools.length).padStart(2, "0");
    if (platEl) platEl.textContent = String(platformSet.size).padStart(2, "0");
  }

  // Footer app directory
  const footerApps = document.getElementById("footer-apps");
  if (footerApps) {
    footerApps.innerHTML = allTools
      .map((tool) => `<li><a href="#showcase" data-footer-tool="${escapeHtml(tool.id)}">${escapeHtml(tool.name)}</a></li>`)
      .join("");
    footerApps.querySelectorAll("[data-footer-tool]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const found = allTools.find((item) => item.id === a.getAttribute("data-footer-tool"));
        if (found) openModal(found);
      });
    });
  }
  setText("footer-year", String(new Date().getFullYear()));
}

function renderTools() {
  const q = searchQuery.trim().toLowerCase();
  const filtered = allTools.filter((tool) => {
    const grpId = resolveToolGroup(tool);
    if (activeGroup !== "all" && grpId !== activeGroup) return false;
    const matchFilter =
      activeFilter === "all" ||
      (tool.platforms || []).some((p) => p.toLowerCase().includes(activeFilter.toLowerCase()));
    if (!matchFilter) return false;
    if (!q) return true;
    const grpMeta = APP_GROUPS.find((g) => g.id === grpId);
    const enMeta = TOOLS_EN[tool.id];
    const hay = [
      tool.name,
      tool.subtitle,
      tool.description,
      tool.category,
      enMeta ? `${enMeta.subtitle} ${enMeta.description} ${enMeta.category} ${(enMeta.highlights || []).join(" ")}` : "",
      grpMeta ? `${grpMeta.title} ${grpMeta.tag}` : "",
      ...(tool.platforms || []),
      ...(tool.highlights || []),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  });

  if (toolCountLabel) {
    toolCountLabel.textContent = t("toolCount", filtered.length);
  }

  if (!filtered.length) {
    gridEl.innerHTML = "";
    gridEl.removeAttribute("data-count");
    gridEl.removeAttribute("data-has-vellan");
    emptyEl.classList.remove("hidden");
    return;
  }

  emptyEl.classList.add("hidden");

  const CARD_ORDER = {
    "vellan": 0,
    "paper-translation": 1,
    "knowledge-base": 2,
    "try-dress": 3,
    "project-management": 4,
    "desk-translate": 5,
    "copy-remember": 6,
  };

  const ordered = [...filtered].sort((a, b) => (CARD_ORDER[a.id] ?? 99) - (CARD_ORDER[b.id] ?? 99));
  const hasVellan = ordered.some((t) => t.id === "vellan");
  gridEl.setAttribute("data-count", String(ordered.length));
  gridEl.setAttribute("data-has-vellan", hasVellan ? "true" : "false");

  const renderCard = (rawTool, idx) => {
    const tool = localizeTool(rawTool);
    const isHero = tool.id === "vellan";
    const accent = safeAccent(rawTool.accent, "#7ab8ff");
    const accent2 = safeAccent(rawTool.accentSecondary, "#a78bfa");
    const chips = shortPlatforms(rawTool.platforms)
      .map((p) => `<span class="plat-chip mono">${escapeHtml(p)}</span>`)
      .join("");
    return `
      <article class="deck-panel bento-slot-${idx + 1}${isHero ? " is-hero" : ""}" style="--accent: ${accent}; --accent-2: ${accent2}; --i: ${idx};" data-detail-id="${escapeHtml(tool.id)}" tabindex="0" role="button" aria-label="${escapeHtml(t("cardAria", tool.name))}">
        <div class="card-visual-frame">
          ${buildToolArtwork(tool)}
        </div>
        <div class="deck-info">
          <div class="deck-meta">
            <span class="deck-cat"><i aria-hidden="true"></i>${escapeHtml(tool.category || "")}</span>
            ${tool.badge ? `<span class="deck-badge mono">${escapeHtml(tool.badge)}</span>` : ""}
            <span class="deck-ver mono">${escapeHtml(tool.version || "")}</span>
          </div>
          <h2 class="deck-title">${escapeHtml(tool.name)}</h2>
          <p class="deck-tagline">${escapeHtml(tool.subtitle || tool.description)}</p>
          <div class="deck-foot">
            <span class="deck-platforms">${chips}</span>
            <span class="deck-more mono">${escapeHtml(t("cardDetails"))}<b aria-hidden="true">→</b></span>
          </div>
        </div>
      </article>
    `;
  };

  gridEl.innerHTML = ordered.map(renderCard).join("");

  // Click card to open full detail & download modal; spring-damped gyroscope + pointer 3D relief parallax
  bindCardParallax();
  attachMagneticButtons();
  if (typeof window.pocroRevealCards === "function") window.pocroRevealCards(gridEl);
}

/* ==========================================================================
   4b. Flicker-Free Hover-Only 2D GPU Relief Parallax Engine
   (Zero idle RAF loop, zero mobile gyro jitter, stops RAF once settled)
   ========================================================================== */
let cardParallaxItems = [];
let cardParallaxRafId = null;

function scheduleCardParallax() {
  if (cardParallaxRafId !== null) return;
  const step = () => {
    cardParallaxRafId = null;
    if (document.hidden || document.body.classList.contains("modal-open") || !cardParallaxItems.length) {
      return;
    }
    let needsMore = false;
    for (let i = 0; i < cardParallaxItems.length; i++) {
      const item = cardParallaxItems[i];
      const tx = item.hovering ? item.tx : 0;
      const ty = item.hovering ? item.ty : 0;
      const dx = tx - item.cx;
      const dy = ty - item.cy;
      if (!item.hovering && Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) {
        if (item.cx !== 0 || item.cy !== 0) {
          item.cx = 0;
          item.cy = 0;
          item.el.style.setProperty("--px", "0");
          item.el.style.setProperty("--py", "0");
        }
        continue;
      }
      const ease = item.hovering ? 0.18 : 0.14;
      item.cx += dx * ease;
      item.cy += dy * ease;
      item.el.style.setProperty("--px", item.cx.toFixed(4));
      item.el.style.setProperty("--py", item.cy.toFixed(4));
      needsMore = true;
    }
    if (needsMore) {
      cardParallaxRafId = requestAnimationFrame(step);
    }
  };
  cardParallaxRafId = requestAnimationFrame(step);
}

function bindCardParallax() {
  if (cardParallaxRafId !== null) {
    cancelAnimationFrame(cardParallaxRafId);
    cardParallaxRafId = null;
  }
  cardParallaxItems = [];
  const canHover = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  gridEl.querySelectorAll(".deck-panel").forEach((card) => {
    const openCard = () => {
      const id = card.getAttribute("data-detail-id");
      const found = allTools.find((t) => t.id === id);
      if (found) openModal(found);
    };
    card.addEventListener("click", openCard);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        openCard();
      }
    });

    if (!canHover) return;

    const state = { el: card, hovering: false, tx: 0, ty: 0, cx: 0, cy: 0 };
    cardParallaxItems.push(state);

    card.addEventListener("pointerenter", () => {
      state.hovering = true;
      scheduleCardParallax();
    });
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      card.style.setProperty("--mx", `${x.toFixed(1)}px`);
      card.style.setProperty("--my", `${y.toFixed(1)}px`);
      state.hovering = true;
      state.tx = Math.max(-1, Math.min(1, (x / Math.max(r.width, 1) - 0.5) * 2));
      state.ty = Math.max(-1, Math.min(1, (y / Math.max(r.height, 1) - 0.5) * 2));
      scheduleCardParallax();
    });
    card.addEventListener("pointerleave", () => {
      state.hovering = false;
      state.tx = 0;
      state.ty = 0;
      scheduleCardParallax();
    });
  });
}

let activeModalToolId = null;

function syncSelectedCard(toolId) {
  if (!gridEl) return;
  gridEl.querySelectorAll(".deck-panel").forEach((card) => {
    card.classList.toggle("is-selected", !!toolId && card.getAttribute("data-detail-id") === toolId);
  });
}

function openModal(rawTool) {
  const tool = localizeTool(rawTool);
  activeModalToolId = tool.id;
  syncSelectedCard(tool.id);
  const accent = safeAccent(rawTool.accent, "#7ab8ff");
  const accent2 = safeAccent(rawTool.accentSecondary, "#a78bfa");
  const panel = document.getElementById("modal-panel");
  if (panel) {
    panel.style.setProperty("--accent", accent);
    panel.style.setProperty("--accent-2", accent2);
  }

  modalTitle.textContent = tool.name;
  modalVer.textContent = tool.version || "";
  modalSubtitle.textContent = tool.subtitle || "";

  const iconEl = document.getElementById("modal-icon");
  if (iconEl) iconEl.textContent = tool.iconText || rawTool.iconText || (tool.name || "?").charAt(0);
  const badgeEl = document.getElementById("modal-badge");
  if (badgeEl) {
    badgeEl.textContent = tool.badge || "";
    badgeEl.classList.toggle("hidden", !tool.badge);
  }
  const descEl = document.getElementById("modal-desc");
  if (descEl) descEl.textContent = tool.description || "";

  const visualEl = document.getElementById("modal-visual");
  if (visualEl) visualEl.innerHTML = buildToolArtwork(tool);

  const metaEl = document.getElementById("modal-meta");
  if (metaEl) {
    const platChips = (tool.platforms || [])
      .map((p) => `<span class="meta-chip">${escapeHtml(p)}</span>`)
      .join("");
    metaEl.innerHTML = `
      <div class="meta-row"><dt class="mono">${escapeHtml(t("metaVersion"))}</dt><dd class="mono">${escapeHtml(tool.version || "—")}</dd></div>
      <div class="meta-row"><dt class="mono">${escapeHtml(t("metaUpdated"))}</dt><dd class="mono">${escapeHtml(tool.updatedAt || "—")}</dd></div>
      <div class="meta-row"><dt class="mono">${escapeHtml(t("metaCategory"))}</dt><dd>${escapeHtml(tool.category || "—")}</dd></div>
      <div class="meta-row meta-row-stack"><dt class="mono">${escapeHtml(t("metaPlatforms"))}</dt><dd class="meta-chips">${platChips}</dd></div>
    `;
  }

  modalHighlights.innerHTML = (tool.highlights || [])
    .map(
      (h, i) => `
      <li class="feature-card" style="--fi: ${i};">
        <span class="feature-idx mono">${String(i + 1).padStart(2, "0")}</span>
        <p>${escapeHtml(h)}</p>
      </li>`
    )
    .join("");
  modalGuide.innerHTML = (tool.installGuide || [])
    .map(
      (g, i) => `
      <li class="step-item">
        <span class="step-num mono">${i + 1}</span>
        <p>${escapeHtml(g)}</p>
      </li>`
    )
    .join("");

  if (tool.quickCommand) {
    modalCmd.textContent = tool.quickCommand;
    modalCmdSection.classList.remove("hidden");
  } else {
    modalCmdSection.classList.add("hidden");
  }

  modalDownloads.innerHTML = (tool.downloads || [])
    .map((dl) => {
      const sub = [dl.platform, dl.note].filter(Boolean).join(" · ");
      return `
      <a class="dl-card ${dl.primary ? "is-primary" : ""}" href="${escapeHtml(sanitizeUrl(dl.url))}" target="_blank" rel="noopener">
        <span class="dl-icon" aria-hidden="true">${dl.primary ? "↓" : "↗"}</span>
        <span class="dl-copy">
          <span class="dl-label">${escapeHtml(dl.label)}</span>
          ${sub ? `<span class="dl-sub">${escapeHtml(sub)}</span>` : ""}
        </span>
        <span class="dl-arrow" aria-hidden="true">→</span>
      </a>`;
    })
    .join("");

  const wasHidden = modalBackdrop.classList.contains("hidden");
  modalBackdrop.classList.remove("hidden");
  document.body.classList.add("modal-open");
  if (wasHidden) {
    const mainEl = panel ? panel.querySelector(".modal-main") : null;
    if (mainEl) mainEl.scrollTop = 0;
    if (panel) panel.scrollTop = 0;
  }
}

function closeModal() {
  activeModalToolId = null;
  syncSelectedCard(null);
  modalBackdrop.classList.add("hidden");
  document.body.classList.remove("modal-open");
}

function initParticleStyleController() {
  const splatEngine = initSculptureCanvas();
  const classicEngine = typeof window.initClassicParticles === "function" ? window.initClassicParticles() : null;
  const styleBtn = document.getElementById("style-toggle");
  const morphBtn = document.getElementById("morph-btn");

  let activeStyle = localStorage.getItem("pocro-particle-style") || "3dgs";
  if (activeStyle === "3dgs" && !splatEngine && classicEngine) activeStyle = "classic";
  if (activeStyle === "classic" && !classicEngine) activeStyle = "3dgs";

  function syncLabels() {
    if (styleBtn) {
      styleBtn.textContent = activeStyle === "3dgs" ? t("style3dgs") : t("styleClassic");
      styleBtn.title = t("styleTitle");
    }
    if (activeStyle === "3dgs" && splatEngine && splatEngine.updateStatus) splatEngine.updateStatus();
    if (activeStyle === "classic" && classicEngine && classicEngine.updateStatus) classicEngine.updateStatus();
  }

  function applyStyle(style) {
    activeStyle = style;
    localStorage.setItem("pocro-particle-style", style);
    if (splatEngine) splatEngine.setActive(style === "3dgs");
    if (classicEngine) classicEngine.setActive(style === "classic");
    syncLabels();
  }

  applyStyle(activeStyle);

  if (styleBtn) {
    styleBtn.addEventListener("click", () => {
      const next = activeStyle === "3dgs" ? "classic" : "3dgs";
      applyStyle(next);
      showToast(next === "3dgs" ? t("styleToast3dgs") : t("styleToastClassic"));
    });
  }

  function triggerMorph() {
    if (activeStyle === "3dgs" && splatEngine) splatEngine.morphRandom();
    else if (activeStyle === "classic" && classicEngine) classicEngine.morphRandom();
  }

  if (morphBtn) {
    morphBtn.addEventListener("click", triggerMorph);
  }
  if (zenMorphBtn) {
    zenMorphBtn.addEventListener("click", triggerMorph);
  }

  return { triggerMorph, syncLabels };
}

function initViewControls() {
  let uiHidden = false;

  function syncLabels() {
    const isFs = !!document.fullscreenElement;
    const fsLabel = isFs ? t("exitFullscreen") : t("fullscreen");
    if (uiToggleBtn) {
      uiToggleBtn.textContent = uiHidden ? t("showUi") : t("hideUi");
      uiToggleBtn.title = uiHidden ? t("showUiTitle") : t("hideUiTitle");
      uiToggleBtn.classList.toggle("is-active", uiHidden);
    }
    if (zenShowUiBtn) {
      zenShowUiBtn.textContent = t("showUi");
      zenShowUiBtn.title = t("showUiTitle");
    }
    if (fullscreenToggleBtn) {
      fullscreenToggleBtn.textContent = fsLabel;
      fullscreenToggleBtn.title = t("fullscreenTitle");
      fullscreenToggleBtn.classList.toggle("is-active", isFs);
    }
    if (zenFullscreenBtn) {
      zenFullscreenBtn.textContent = fsLabel;
      zenFullscreenBtn.title = t("fullscreenTitle");
    }
    if (zenMorphBtn) {
      zenMorphBtn.textContent = t("zenMorph");
      zenMorphBtn.title = t("zenMorphTitle");
    }
  }

  function setUiHidden(hidden, silent = false) {
    uiHidden = !!hidden;
    document.body.classList.toggle("ui-hidden", uiHidden);
    if (uiHidden && !modalBackdrop.classList.contains("hidden")) {
      closeModal();
    }
    syncLabels();
    if (!silent) {
      showToast(uiHidden ? t("zenEnteredToast") : t("zenExitedToast"));
    }
  }

  function syncFullscreenUI() {
    syncLabels();
    requestAnimationFrame(() => window.dispatchEvent(new Event("resize")));
  }

  async function toggleFullscreen() {
    try {
      if (!document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showToast(t("fullscreenUnsupported"));
    }
  }

  if (uiToggleBtn) {
    uiToggleBtn.addEventListener("click", () => setUiHidden(!uiHidden));
  }
  if (zenShowUiBtn) {
    zenShowUiBtn.addEventListener("click", () => setUiHidden(false));
  }
  if (fullscreenToggleBtn) {
    fullscreenToggleBtn.addEventListener("click", toggleFullscreen);
  }
  if (zenFullscreenBtn) {
    zenFullscreenBtn.addEventListener("click", toggleFullscreen);
  }
  document.addEventListener("fullscreenchange", syncFullscreenUI);
  syncFullscreenUI();

  return {
    isUiHidden: () => uiHidden,
    setUiHidden,
    toggleFullscreen,
    syncLabels,
  };
}

/* ==========================================================================
   4c. Live 8-Sector Global Wire (World · Academic · Science · Tech · Finance · Military · Gaming · Space)
   ========================================================================== */
const NEWS_CACHE_PREFIX = "pocro-global-wire-v3-";
const NEWS_SECTOR_ORDER = ["world", "academic", "science", "tech", "finance", "military", "gaming", "space"];
const NEWS_FALLBACK_BY_LANG = {
  zh: [
    { kind: "world", src: "WIKI", title: "二十国集团峰会在美国佛罗里达州迈阿密举行", url: "https://zh.wikipedia.org/zh-cn/Portal:%E6%96%B0%E9%97%BB%E5%8A%A8%E6%80%81" },
    { kind: "academic", src: "科学网", title: "亚马孙地下考古发现距今约 750 年的古代食物遗存", url: "https://paper.sciencenet.cn/" },
    { kind: "science", src: "SCIENCE", title: "Science 2026 年度突破：人工智能重塑前沿数学研究范式", url: "https://www.science.org/" },
    { kind: "tech", src: "SOLIDOT", title: "中国研究团队在高压条件下观测到 270 K 及以上超导转变信号", url: "https://www.solidot.org/" },
    { kind: "finance", src: "CNBC", title: "美联储重估利率前瞻指引机制，讨论替代点阵图的新方案", url: "https://www.cnbc.com/finance/" },
    { kind: "military", src: "DEFENSE", title: "德国与雷神签署 19 亿美元爱国者防空火力单元采购合同", url: "https://www.defensenews.com/" },
    { kind: "gaming", src: "机核", title: "《007》新作正式公开，由 IOI 负责开发与发行", url: "https://www.gcores.com/" },
    { kind: "space", src: "SPACE", title: "ESA 调整月球门户空间站舱段规划并评估月面部署方案", url: "https://www.esa.int/" },
  ],
  en: [
    { kind: "world", src: "WIKI", title: "Click ↻ on the right when online to sync live headlines across all 8 sectors", url: "https://en.wikipedia.org/wiki/Portal:Current_events" },
    { kind: "academic", src: "AEON", title: "Plato's ship of state — revisiting classical political philosophy", url: "https://aeon.co/" },
    { kind: "science", src: "NATURE", title: "Peptide cuts weight and appetite without side effects of GLP-1 drugs", url: "https://www.nature.com/" },
    { kind: "tech", src: "HN", title: "Live engineering, AI & open-source breakthroughs via Hacker News", url: "https://news.ycombinator.com/" },
    { kind: "finance", src: "CNBC", title: "The Fed is rethinking how it signals interest rates beyond the dot plot", url: "https://www.cnbc.com/finance/" },
    { kind: "military", src: "NAVAL", title: "U.S. Navy receives Virginia-class submarine Arkansas (SSN 800)", url: "https://www.navalnews.com/" },
    { kind: "gaming", src: "PCGAMER", title: "Ace Combat 8: Wings of Theve launches a free playable demo on Steam", url: "https://www.pcgamer.com/" },
    { kind: "space", src: "SPACE", title: "ESA revises Lunar Gateway module roadmap and evaluates lunar surface role", url: "https://www.esa.int/" },
  ],
};

function sanitizeUrl(url, fallback = "#") {
  return typeof url === "string" && /^https?:\/\//i.test(url.trim()) ? url.trim() : fallback;
}

function cleanWireTitle(raw, maxLen = 76) {
  let text = String(raw || "");
  if (typeof DOMParser !== "undefined" && /[&<>]/.test(text)) {
    try {
      const d1 = new DOMParser().parseFromString(text, "text/html").body.textContent || text;
      text = /[<>]/.test(d1) ? (new DOMParser().parseFromString(d1, "text/html").body.textContent || d1) : d1;
    } catch {
      text = text.replace(/<[^>]+>/g, "");
    }
  } else {
    text = text.replace(/<[^>]+>/g, "");
  }
  const clean = text.replace(/\u00a0/g, " ").replace(/\s+/g, " ").trim();
  return clean.length > maxLen ? `${clean.slice(0, maxLen - 1)}…` : clean;
}

async function fetchJsonWithTimeout(url, timeoutMs = 7500) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const resp = await fetch(url, { signal: ctrl.signal, cache: "no-store" });
    if (!resp.ok) throw new Error(`HTTP ${resp.status}`);
    return await resp.json();
  } finally {
    clearTimeout(timer);
  }
}

async function fetchWikiWorldNews(lang) {
  if (lang === "en") {
    const url = "https://en.wikipedia.org/w/api.php?action=parse&page=Template:In_the_news&prop=text&format=json&origin=*";
    const data = await fetchJsonWithTimeout(url, 8000);
    const rawHtml = data && data.parse && data.parse.text && data.parse.text["*"];
    if (!rawHtml) return [];
    const doc = new DOMParser().parseFromString(rawHtml, "text/html");
    const firstUl = doc.querySelector("ul");
    if (!firstUl) return [];
    const items = [];
    firstUl.querySelectorAll(":scope > li").forEach((li) => {
      if (items.length >= 4) return;
      const primaryA = li.querySelector("b a[href^='/wiki/']") || li.querySelector("a[href^='/wiki/']");
      const href = primaryA ? `https://en.wikipedia.org${primaryA.getAttribute("href")}` : "https://en.wikipedia.org/wiki/Portal:Current_events";
      const text = cleanWireTitle((li.textContent || "").replace(/\s*\(pictured\)\s*/gi, " "), 80);
      if (text.length >= 12) items.push({ kind: "world", src: "WIKI", title: text, url: href });
    });
    return items;
  }

  const url = "https://zh.wikipedia.org/w/api.php?action=parse&page=Template:Itn&variant=zh-cn&prop=text&format=json&origin=*";
  const data = await fetchJsonWithTimeout(url, 8000);
  const rawHtml = data && data.parse && data.parse.text && data.parse.text["*"];
  if (!rawHtml) return [];
  const doc = new DOMParser().parseFromString(rawHtml, "text/html");
  const items = [];
  doc.querySelectorAll("#column-itn ul > li").forEach((li) => {
    if (items.length >= 4) return;
    const primaryA = li.querySelector("b a[href^='/wiki/']") || li.querySelector("a[href^='/wiki/']");
    const href = primaryA ? `https://zh.wikipedia.org${primaryA.getAttribute("href")}` : "https://zh.wikipedia.org/zh-cn/Portal:%E6%96%B0%E9%97%BB%E5%8A%A8%E6%80%81";
    const text = cleanWireTitle((li.textContent || "").replace(/（图）|\(图\)|\[图\]/g, ""), 66);
    if (text.length >= 8) items.push({ kind: "world", src: "WIKI", title: text, url: href });
  });
  return items;
}

async function fetchRssSector(rssUrl, kind, srcLabel, limit = 3, maxLen = 74) {
  const api = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(rssUrl)}`;
  const data = await fetchJsonWithTimeout(api, 8500);
  if (!data || data.status !== "ok" || !Array.isArray(data.items)) return [];
  const out = [];
  for (const item of data.items) {
    if (out.length >= limit) break;
    const title = cleanWireTitle(item.title, maxLen);
    if (!title) continue;
    out.push({ kind, src: srcLabel, title, url: sanitizeUrl(item.link, "#") });
  }
  return out;
}

async function fetchSpaceflightSector(limit = 3) {
  const data = await fetchJsonWithTimeout(`https://api.spaceflightnewsapi.net/v4/articles/?limit=${limit + 1}`, 7500);
  return ((data && data.results) || []).slice(0, limit).map((item) => ({
    kind: "space",
    src: "SPACE",
    title: cleanWireTitle(item.title, 74),
    url: sanitizeUrl(item.url, "https://spaceflightnewsapi.net/"),
  })).filter((x) => x.title);
}

async function fetchHackerNewsSector(limit = 3) {
  const ids = await fetchJsonWithTimeout("https://hacker-news.firebaseio.com/v0/topstories.json", 7000);
  if (!Array.isArray(ids)) return [];
  const settled = await Promise.allSettled(
    ids.slice(0, limit + 4).map((id) => fetchJsonWithTimeout(`https://hacker-news.firebaseio.com/v0/item/${id}.json`, 5500))
  );
  const out = [];
  for (const res of settled) {
    if (out.length >= limit) break;
    if (res.status !== "fulfilled" || !res.value || !res.value.title) continue;
    const it = res.value;
    out.push({
      kind: "tech",
      src: "HN",
      title: cleanWireTitle(it.title, 74),
      url: sanitizeUrl(it.url, `https://news.ycombinator.com/item?id=${it.id}`),
    });
  }
  return out;
}

async function fetchOpenAlexSector(limit = 4) {
  const fromDate = new Date(Date.now() - 21 * 86400000).toISOString().slice(0, 10);
  const url = `https://api.openalex.org/works?sort=publication_date:desc&filter=from_publication_date:${fromDate},type:article,has_abstract:true&per-page=${limit}`;
  const data = await fetchJsonWithTimeout(url, 8000);
  return ((data && data.results) || []).map((w) => ({
    kind: "academic",
    src: "OPENALEX",
    title: cleanWireTitle(w.title, 74),
    url: sanitizeUrl(w.doi || (w.primary_location && w.primary_location.landing_page_url) || w.id, "https://openalex.org/"),
  })).filter((x) => x.title && x.title.length >= 12);
}

function interleaveSectorStreams(lists) {
  const buckets = {};
  NEWS_SECTOR_ORDER.forEach((k) => { buckets[k] = []; });
  const seen = new Set();
  for (const list of lists) {
    for (const item of list || []) {
      if (!item || !item.title) continue;
      const key = item.title.slice(0, 26).toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      const b = buckets[item.kind] || buckets.world;
      b.push(item);
    }
  }
  const active = NEWS_SECTOR_ORDER.map((k) => buckets[k]).filter((b) => b.length > 0);
  const mixed = [];
  const maxLen = Math.max(0, ...active.map((b) => b.length));
  for (let i = 0; i < maxLen; i++) {
    for (const bucket of active) {
      if (bucket[i]) mixed.push(bucket[i]);
    }
  }
  return mixed;
}

function initLiveNewsMarquee() {
  const trackEl = document.getElementById("news-marquee-track");
  const dotEl = document.getElementById("news-live-dot");
  const statusEl = document.getElementById("news-status-label");
  const sectorBtn = document.getElementById("news-sector-btn");
  const refreshBtn = document.getElementById("news-refresh-btn");
  if (!trackEl) return null;

  let fetchEpoch = 0;
  let activeSector = "all";
  let lastItems = [];
  let lastStateMode = "loading";

  const SECTOR_TAG_KEYS = {
    world: "tagWorld",
    academic: "tagAcademic",
    science: "tagScience",
    tech: "tagTech",
    finance: "tagFinance",
    military: "tagMilitary",
    gaming: "tagGaming",
    space: "tagSpace",
  };

  function tagLabelForKind(kind) {
    return t(SECTOR_TAG_KEYS[kind] || "tagWorld");
  }

  function getFallbackList(lang) {
    return NEWS_FALLBACK_BY_LANG[lang] || NEWS_FALLBACK_BY_LANG.zh;
  }

  function syncBadgeText() {
    if (dotEl) {
      dotEl.classList.toggle("is-loading", lastStateMode === "loading");
      dotEl.classList.toggle("is-offline", lastStateMode === "offline");
    }
    if (statusEl) {
      if (activeSector !== "all") {
        statusEl.textContent = t("newsSectorPrefix", tagLabelForKind(activeSector));
      } else {
        statusEl.textContent = lastStateMode === "offline" ? t("newsSnapshotBadge") : t("newsLiveBadge");
      }
    }
    if (sectorBtn) sectorBtn.title = t("newsSectorTitle");
  }

  function renderNewsItems(items, stateMode = "live") {
    lastItems = items && items.length ? items : getFallbackList(currentLang);
    lastStateMode = stateMode;

    const visible = activeSector === "all"
      ? lastItems
      : lastItems.filter((it) => it.kind === activeSector);
    const list = visible.length ? visible : lastItems;

    const renderOne = (item) => {
      const safeKind = SECTOR_TAG_KEYS[item.kind] ? item.kind : "world";
      const safeHref = escapeHtml(sanitizeUrl(item.url, "#"));
      return `
        <a class="news-item" href="${safeHref}" target="_blank" rel="noopener noreferrer">
          <span class="news-tag mono tag-${safeKind}">${escapeHtml(tagLabelForKind(safeKind))}</span>
          <span class="news-src mono">${escapeHtml(item.src)}</span>
          <span class="news-title">${escapeHtml(item.title)}</span>
          <span class="news-arrow mono">↗</span>
        </a>
        <span class="dot" aria-hidden="true">◆</span>
      `;
    };
    const halfHtml = list.map(renderOne).join("");
    trackEl.innerHTML = halfHtml + halfHtml;

    const totalChars = list.reduce((sum, it) => sum + (it.title ? it.title.length : 12) + 8, 0);
    const durSec = Math.max(40, Math.min(260, Math.round(totalChars * 0.21)));
    trackEl.style.setProperty("--marquee-dur", `${durSec}s`);
    syncBadgeText();
  }

  function hydrateFromCache(lang) {
    try {
      const cachedRaw = localStorage.getItem(`${NEWS_CACHE_PREFIX}${lang}`);
      if (cachedRaw) {
        const cached = JSON.parse(cachedRaw);
        if (cached && Array.isArray(cached.items) && cached.items.length && Date.now() - cached.ts < 86400000) {
          renderNewsItems(cached.items, "loading");
          return;
        }
      }
    } catch {
      // ignore storage errors
    }
    renderNewsItems(getFallbackList(lang), "loading");
  }

  async function refreshLiveNews(manual = false) {
    const reqEpoch = ++fetchEpoch;
    const reqLang = currentLang;
    if (refreshBtn) refreshBtn.classList.add("is-spinning");
    if (dotEl) dotEl.classList.add("is-loading");

    try {
      const tasks = reqLang === "en"
        ? [
            fetchWikiWorldNews("en"),
            fetchRssSector("https://aeon.co/feed.rss", "academic", "AEON", 2, 74),
            fetchRssSector("https://phys.org/rss-feed/science-news/archaeology-fossils/", "academic", "ARCHAEOLOGY", 2, 76),
            fetchRssSector("https://www.nature.com/nature.rss", "science", "NATURE", 2, 76),
            fetchRssSector("https://www.science.org/rss/news_current.xml", "science", "SCIENCE", 2, 76),
            fetchHackerNewsSector(3),
            fetchRssSector("https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664", "finance", "CNBC", 2, 76),
            fetchRssSector("https://feeds.content.dowjones.io/public/rss/mw_topstories", "finance", "MKTWATCH", 2, 76),
            fetchRssSector("https://www.defensenews.com/arc/outboundfeeds/rss/", "military", "DEFENSE", 2, 76),
            fetchRssSector("https://www.navalnews.com/feed/", "military", "NAVAL", 2, 76),
            fetchRssSector("https://www.pcgamer.com/rss/", "gaming", "PCGAMER", 2, 76),
            fetchRssSector("https://www.eurogamer.net/feed/news", "gaming", "EUROGAMER", 2, 76),
            fetchSpaceflightSector(3),
          ]
        : [
            fetchWikiWorldNews("zh"),
            fetchRssSector("https://www.sciencenet.cn/xml/paper.aspx", "academic", "科学网", 4, 62),
            fetchRssSector("https://aeon.co/feed.rss", "academic", "AEON·人文", 2, 72),
            fetchRssSector("https://www.nature.com/nature.rss", "science", "NATURE", 2, 74),
            fetchRssSector("https://www.science.org/rss/news_current.xml", "science", "SCIENCE", 2, 74),
            fetchRssSector("https://www.solidot.org/index.rss", "tech", "SOLIDOT", 3, 62),
            fetchHackerNewsSector(2),
            fetchRssSector("https://search.cnbc.com/rs/search/combinedcms/view.xml?partnerId=wrss01&id=10000664", "finance", "CNBC", 2, 74),
            fetchRssSector("https://feeds.content.dowjones.io/public/rss/mw_topstories", "finance", "MKTWATCH", 2, 74),
            fetchRssSector("https://www.defensenews.com/arc/outboundfeeds/rss/", "military", "DEFENSE", 2, 74),
            fetchRssSector("https://www.navalnews.com/feed/", "military", "NAVAL", 2, 74),
            fetchRssSector("https://www.gcores.com/rss", "gaming", "机核", 3, 62),
            fetchRssSector("https://www.eurogamer.net/feed/news", "gaming", "EUROGAMER", 2, 74),
            fetchSpaceflightSector(3),
          ];

      const settled = await Promise.allSettled(tasks);
      if (reqEpoch !== fetchEpoch || reqLang !== currentLang) return;

      const lists = settled.map((r) => (r.status === "fulfilled" ? r.value : []));
      let combined = interleaveSectorStreams(lists);

      if (!combined.some((x) => x.kind === "academic")) {
        try {
          const oa = await fetchOpenAlexSector(4);
          if (reqEpoch !== fetchEpoch || reqLang !== currentLang) return;
          combined = interleaveSectorStreams([combined, oa]);
        } catch {
          // ignore fallback error
        }
      }

      if (combined.length > 0) {
        renderNewsItems(combined, "live");
        try {
          localStorage.setItem(`${NEWS_CACHE_PREFIX}${reqLang}`, JSON.stringify({ ts: Date.now(), items: combined }));
        } catch {
          // Ignore quota errors
        }
        if (manual) showToast(t("newsRefreshedToast", combined.length));
      } else {
        renderNewsItems(getFallbackList(reqLang), "offline");
        if (manual) showToast(t("newsOfflineToast"));
      }
    } catch {
      if (reqEpoch !== fetchEpoch) return;
      renderNewsItems(getFallbackList(reqLang), "offline");
      if (manual) showToast(t("newsErrorToast"));
    } finally {
      if (reqEpoch === fetchEpoch && refreshBtn) {
        refreshBtn.classList.remove("is-spinning");
      }
    }
  }

  if (sectorBtn) {
    sectorBtn.addEventListener("click", () => {
      const cycle = ["all", ...NEWS_SECTOR_ORDER];
      const nextIdx = (cycle.indexOf(activeSector) + 1) % cycle.length;
      activeSector = cycle[nextIdx];
      renderNewsItems(lastItems, lastStateMode);
      const label = activeSector === "all" ? t("newsSectorAll") : tagLabelForKind(activeSector);
      showToast(t("newsSectorToast", label));
    });
  }

  if (refreshBtn) {
    refreshBtn.addEventListener("click", () => refreshLiveNews(true));
  }

  hydrateFromCache(currentLang);
  refreshLiveNews(false);
  setInterval(() => {
    if (!document.hidden) refreshLiveNews(false);
  }, 600000);

  return {
    onLangChange() {
      hydrateFromCache(currentLang);
      refreshLiveNews(false);
    },
  };
}

let viewControls = null;
let liveNewsController = null;

function applyLanguageUI() {
  document.documentElement.lang = currentLang === "en" ? "en" : "zh-CN";
  document.title = t("pageTitle");

  if (langToggleBtn) {
    langToggleBtn.textContent = t("langToggleText");
    langToggleBtn.title = t("langToggleTitle");
  }
  const setText = (id, text) => {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  };
  const heroTitleEl = document.getElementById("hero-title");
  if (heroTitleEl) heroTitleEl.innerHTML = t("heroTitleHtml");

  setText("hero-status-text", t("heroStatus"));
  setText("hero-status-new", t("heroStatusNew"));
  setText("hero-cta-text", t("heroCta"));
  setText("morph-btn", t("heroMorph"));
  setText("filter-all-btn", t("filterAll"));
  setText("showcase-header-title", t("showcaseHeader"));
  setText("cat-all-btn", t("catAll"));
  setText("cat-study-btn", t("catStudy"));
  setText("cat-productivity-btn", t("catProductivity"));
  setText("cat-creative-btn", t("catCreative"));
  setText("empty-state", t("emptyState"));
  setText("footer-config-label", t("footerConfig"));
  setText("modal-spec-heading", t("modalSpec"));
  setText("modal-install-heading", t("modalInstall"));
  setText("modal-cmd-heading", t("modalCmd"));
  setText("copy-cmd-btn", t("modalCopy"));
  setText("brand-sub", t("brandSub"));
  setText("nav-link-showcase", t("navShowcase"));
  setText("nav-link-news", t("navNews"));
  setText("nav-link-about", t("navAbout"));
  setText("hero-desc", t("heroDesc"));
  setText("stat-apps-label", t("statApps"));
  setText("stat-platforms-label", t("statPlatforms"));
  setText("stat-scenes-label", t("statScenes"));
  setText("stat-open-label", t("statOpen"));
  setText("scroll-cue-text", t("scrollCue"));
  setText("showcase-eyebrow", t("showcaseEyebrow"));
  setText("showcase-desc", t("showcaseDesc"));
  setText("modal-overview-heading", t("modalOverview"));
  setText("modal-downloads-heading", t("modalDownloads"));
  setText("footer-tagline", t("footerTagline"));
  setText("footer-apps-title", t("footerApps"));
  setText("footer-res-title", t("footerRes"));
  setText("footer-top-link", t("footerTop"));
  setText("footer-rights", t("footerRights"));
  const backTopEl = document.getElementById("back-to-top");
  if (backTopEl) {
    backTopEl.title = t("backToTop");
    backTopEl.setAttribute("aria-label", t("backToTop"));
  }
  if (modalClose) modalClose.setAttribute("aria-label", t("closeLabel"));

  if (searchInput) searchInput.placeholder = t("searchPlaceholder");
  const newsRefreshEl = document.getElementById("news-refresh-btn");
  if (newsRefreshEl) newsRefreshEl.title = t("newsRefreshTitle");

  // Re-sync theme button, particle engine labels, fullscreen/zen buttons, cards & open modal
  applyTheme(document.documentElement.getAttribute("data-theme") || "dark");
  if (particleController && particleController.syncLabels) particleController.syncLabels();
  if (viewControls && viewControls.syncLabels) viewControls.syncLabels();
  if (allTools.length) renderTools();
  if (activeModalToolId && !modalBackdrop.classList.contains("hidden")) {
    const found = allTools.find((item) => item.id === activeModalToolId);
    if (found) openModal(found);
  }
}

function setLanguage(nextLang, notify = false) {
  currentLang = nextLang === "en" ? "en" : "zh";
  window.POCRO_LANG = currentLang;
  try {
    localStorage.setItem(LANG_STORAGE_KEY, currentLang);
  } catch {
    // Ignore storage errors
  }
  applyLanguageUI();
  if (liveNewsController && liveNewsController.onLangChange) {
    liveNewsController.onLangChange();
  }
  if (notify) showToast(t("langSwitchedToast"));
}

function initLangToggle() {
  applyLanguageUI();
  if (langToggleBtn) {
    langToggleBtn.addEventListener("click", () => {
      setLanguage(currentLang === "zh" ? "en" : "zh", true);
    });
  }
}

async function bootstrap() {
  initTheme();
  initCursorDetails();
  particleController = initParticleStyleController();
  viewControls = initViewControls();
  liveNewsController = initLiveNewsMarquee();
  initLangToggle();
  attachMagneticButtons();

  let data = FALLBACK_DATA;
  try {
    const resp = await fetch("tools.json", { cache: "no-store" });
    if (resp.ok) data = await resp.json();
  } catch {
    // Offline file:// fallback
  }

  if (data.site) {
    if (data.site.author) {
      document.getElementById("footer-author").textContent = data.site.author;
    }
    if (data.site.github) {
      document.getElementById("github-link").href = data.site.github;
      const footerGh = document.getElementById("footer-github");
      if (footerGh) footerGh.href = data.site.github;
    }
  }
  allTools = data.tools || [];
  renderTools();
  renderSiteExtras();
}

searchInput.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderTools();
});

document.addEventListener("keydown", (e) => {
  const tag = (document.activeElement && document.activeElement.tagName) || "";
  const isTyping = tag === "INPUT" || tag === "TEXTAREA";

  if (e.key === "/" && !isTyping && modalBackdrop.classList.contains("hidden")) {
    if (viewControls && viewControls.isUiHidden()) viewControls.setUiHidden(false, true);
    e.preventDefault();
    searchInput.focus();
    return;
  }
  if (e.key === "Escape") {
    if (!modalBackdrop.classList.contains("hidden")) {
      closeModal();
    } else if (viewControls && viewControls.isUiHidden()) {
      viewControls.setUiHidden(false);
    }
    return;
  }
  if (!isTyping && !e.ctrlKey && !e.metaKey && !e.altKey) {
    const k = e.key.toLowerCase();
    if (k === "h" && viewControls) {
      e.preventDefault();
      viewControls.setUiHidden(!viewControls.isUiHidden());
    } else if (k === "f" && viewControls) {
      e.preventDefault();
      viewControls.toggleFullscreen();
    }
  }
});

if (categoryTabs) {
  categoryTabs.addEventListener("click", (e) => {
    const btn = e.target.closest(".seg");
    if (!btn) return;
    categoryTabs.querySelectorAll(".seg").forEach((p) => {
      p.classList.remove("active");
      p.setAttribute("aria-selected", "false");
    });
    btn.classList.add("active");
    btn.setAttribute("aria-selected", "true");
    activeGroup = btn.getAttribute("data-group") || "all";
    renderTools();
  });
}

filterPills.addEventListener("click", (e) => {
  const btn = e.target.closest(".seg");
  if (!btn) return;
  filterPills.querySelectorAll(".seg").forEach((p) => p.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.getAttribute("data-filter") || "all";
  renderTools();
});

modalClose.addEventListener("click", closeModal);
modalBackdrop.addEventListener("click", (e) => {
  if (e.target === modalBackdrop) closeModal();
});

copyCmdBtn.addEventListener("click", async () => {
  const txt = modalCmd.textContent || "";
  if (!txt) return;
  try {
    await navigator.clipboard.writeText(txt);
    showToast(t("copiedToast"));
  } catch {
    showToast(t("copyFailedToast"));
  }
});

bootstrap();
