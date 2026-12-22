// Curated portfolio data; private projects have no source links or implementation details.

export const PROFILE = {
  "handle": "XiaoMa-77",
  "displayName": "Xiaoma",
  "avatarUrl": "assets/avatar.jpg",
  "githubUrl": "https://github.com/XiaoMa-77",
  "siteUrl": "https://xiaoma-77.github.io/",
  "socials": [
    {
      "id": "github",
      "label": "GitHub",
      "url": "https://github.com/XiaoMa-77"
    },
    {
      "id": "release",
      "label": "Codex Bridges Releases",
      "url": "https://github.com/XiaoMa-77/codex-bridges/releases/latest"
    }
  ]
};

export const CATEGORIES = [
  {
    "id": "all",
    "zh": "全部项目",
    "en": "All Projects"
  },
  {
    "id": "academic",
    "zh": "AI 科研工具",
    "en": "Academic & AI"
  },
  {
    "id": "robotics",
    "zh": "机器人与视觉",
    "en": "Robotics & Vision"
  },
  {
    "id": "systems",
    "zh": "自托管系统",
    "en": "Self-Hosted"
  }
];

export const PROJECTS = [
  {
    "id": "codex-bridges",
    "repo": "codex-bridges",
    "title": "Codex Bridges",
    "subtitle": {
      "zh": "双向 AI Agent 协作桥接 · 原生桌面监看",
      "en": "Bidirectional AI Agent Bridge & Native Desktop Monitor"
    },
    "category": "academic",
    "featured": true,
    "version": "v3.0.1",
    "language": "Node.js / C#",
    "stars": 1,
    "forks": 0,
    "preview": "assets/previews/codex-bridges.webp",
    "repoUrl": "https://github.com/XiaoMa-77/codex-bridges",
    "releaseUrl": "https://github.com/XiaoMa-77/codex-bridges/releases/latest",
    "enReadmeUrl": "",
    "zhReadmeUrl": "https://github.com/XiaoMa-77/codex-bridges#readme",
    "liveUrl": "",
    "pitch": {
      "zh": "连接 Codex 与 Antigravity 的 Windows 本机协作系统，双向委派、附件与上下文共享、独立验收返工，网页版和原生桌面端实时同步。",
      "en": "Local Windows bridge for Codex and Antigravity, with bidirectional delegation, shared task context and artifacts, independent review, and synchronized browser and desktop monitoring."
    },
    "highlights": {
      "zh": [
        "双向 MCP 指挥与执行，原会话续接、结果验收和返工闭环",
        "文件附件、上下文和结果归档，共享本机 SQLite 任务状态",
        "一键完整安装，WebView2 桌面与网页共用前端；14 项离线回归和隔离安装测试通过"
      ],
      "en": [
        "Bidirectional MCP supervision with same-session continuation and review/revision loops",
        "Original attachments, context and artifacts in a shared local SQLite task archive",
        "Full installer and shared WebView2/browser UI; 14 offline regressions and isolated installation verified"
      ]
    },
    "tags": [
      "AI Agents",
      "MCP",
      "WebView2",
      "Local-First",
      "MIT"
    ],
    "cloneCmd": "git clone https://github.com/XiaoMa-77/codex-bridges.git"
  },
  {
    "id": "academic-ppt",
    "repo": "academic-ppt",
    "title": "Academic PPT",
    "subtitle": {
      "zh": "Lyceum · AI Agent 学术演示引擎",
      "en": "Lyceum · AI Agent Presentation Engine"
    },
    "category": "academic",
    "featured": true,
    "version": "v2.0.0",
    "language": "Python / Node.js",
    "stars": 2,
    "forks": 0,
    "preview": "assets/previews/academic-ppt.webp",
    "repoUrl": "https://github.com/XiaoMa-77/academic-ppt",
    "releaseUrl": "https://github.com/XiaoMa-77/academic-ppt/releases/tag/v2.0.0",
    "enReadmeUrl": "https://github.com/XiaoMa-77/academic-ppt#readme",
    "zhReadmeUrl": "https://github.com/XiaoMa-77/academic-ppt/blob/main/README.zh-CN.md",
    "liveUrl": "",
    "pitch": {
      "zh": "Beamer Metropolis 理性高密度极简风原生可编辑 PPT 引擎：8 套顶会/项目申请布局（含路线图、甘特图、问题拆解）、书刊学术混排字体与 56 项自动化质检门禁。",
      "en": "Beamer Metropolis-inspired natively editable academic PowerPoint engine: 8 research & grant layouts (roadmap, Gantt, RQ decomposition), editorial hybrid typography, and a 56-test QA gate."
    },
    "highlights": {
      "zh": [
        "统一 Beamer Metropolis 深色极窄顶栏 + 思源宋体/思源黑体/Cambria 书刊学术混排，告别泛用营销模板感",
        "覆盖论文汇报与基金/项目申请 8 套原生可编辑版式（原生图表、三线表、路线图含 Plan B、甘特图、科学问题拆解）",
        "内置 56 项单元与 PowerPoint 真机渲染门禁，附带 SimCLR 论文汇报与项目申请书双范例"
      ],
      "en": [
        "Unified Beamer Metropolis slim dark header + Noto Serif SC / Noto Sans SC / Cambria editorial academic typography",
        "8 natively editable layouts for papers and grant proposals (charts, booktabs tables, roadmap + Plan B, Gantt, RQ decomposition)",
        "56 automated tests + desktop PowerPoint verification with full SimCLR paper and grant proposal demo decks"
      ]
    },
    "tags": [
      "Beamer Metropolis",
      "PPTX",
      "8 Layouts",
      "QA Gate",
      "MIT"
    ],
    "cloneCmd": "git clone https://github.com/XiaoMa-77/academic-ppt.git"
  },
  {
    "id": "conveyor-vision-sorter",
    "repo": "conveyor-vision-sorter",
    "title": "Conveyor Vision Sorter",
    "subtitle": {
      "zh": "双向传送带动态视觉分拣与 MuJoCo 物理仿真",
      "en": "Bidirectional Conveyor Sorting & MuJoCo FR5 Sim"
    },
    "category": "robotics",
    "featured": true,
    "version": "v0.5.0",
    "language": "Python",
    "stars": 2,
    "forks": 1,
    "preview": "assets/previews/conveyor-vision-sorter.webp",
    "repoUrl": "https://github.com/XiaoMa-77/conveyor-vision-sorter",
    "releaseUrl": "https://github.com/XiaoMa-77/conveyor-vision-sorter/releases/tag/v0.5.0",
    "enReadmeUrl": "https://github.com/XiaoMa-77/conveyor-vision-sorter/blob/main/README_EN.md",
    "zhReadmeUrl": "https://github.com/XiaoMa-77/conveyor-vision-sorter#readme",
    "liveUrl": "",
    "pitch": {
      "zh": "集 2D 动态预测拦截、红外换向互锁、FR5 六轴 MuJoCo 双指摩擦抓取（72 场景全通过）与合成 YOLO/ONNX 训练闭环于一体的离线分拣仿真框架。",
      "en": "Offline bidirectional conveyor sorting suite uniting predictive moving-target interception, IR reversal interlocks, 6-DOF FR5 MuJoCo contact physics (72/72 checks), and a synthetic YOLO/ONNX loop."
    },
    "highlights": {
      "zh": [
        "FR5 六轴 MuJoCo 接触验收：正向/反向抓取 12/12、双端红外 6/6、故障中止 54/54",
        "同域合成数据 → YOLOv8n 训练 → ONNX 导出闭环（mAP@0.5 0.9942，CPU 39.4 FPS）",
        "97 项离线测试覆盖 200 组参数回归、TCP/GPIO 回环与硬件适配隔离边界"
      ],
      "en": [
        "FR5 6-DOF MuJoCo contact trials: 12/12 picks, 6/6 IR reversals, 54/54 safe fault aborts",
        "Synthetic dataset -> YOLOv8n -> ONNX closed loop (0.9942 mAP@0.5, 39.4 FPS CPU)",
        "97 offline unit/loopback/regression tests across Python 3.10–3.14 CI"
      ]
    },
    "tags": [
      "Robotics",
      "MuJoCo",
      "YOLO",
      "ONNX",
      "Simulation"
    ],
    "cloneCmd": "git clone https://github.com/XiaoMa-77/conveyor-vision-sorter.git"
  },
  {
    "id": "cloudflow",
    "repo": "cloudflow",
    "title": "CloudFlow",
    "subtitle": {
      "zh": "云流端 · 内容寻址去重与 RAG 问答私有云盘",
      "en": "Self-Hosted CAS Cloud Drive with Semantic RAG"
    },
    "category": "systems",
    "featured": true,
    "version": "v0.1.1",
    "language": "Vue 3 / Flask",
    "stars": 2,
    "forks": 0,
    "preview": "assets/previews/cloudflow.webp",
    "repoUrl": "https://github.com/XiaoMa-77/cloudflow",
    "releaseUrl": "https://github.com/XiaoMa-77/cloudflow/releases/tag/v0.1.1",
    "enReadmeUrl": "https://github.com/XiaoMa-77/cloudflow/blob/master/README_EN.md",
    "zhReadmeUrl": "https://github.com/XiaoMa-77/cloudflow#readme",
    "liveUrl": "",
    "pitch": {
      "zh": "部署在自有服务器的现代私有网盘：支持 SHA-256 秒传、4 MB 断点续传、内容寻址块存储去重，以及可选多模态文档分析、带引用 RAG 问答与 Fernet 加密密码本。",
      "en": "Self-hosted cloud drive combining SHA-256 instant deduplication, 4 MB resumable chunked uploads, content-addressable blob storage, optional multimodal RAG Q&A, and a Fernet vault."
    },
    "highlights": {
      "zh": [
        "内容寻址存储（blobs/<hash>）配合引用计数，多用户相同文件零重复存储占用",
        "支持 MiniMax embo-01、任意 OpenAI 兼容向量接口或内置离线特征哈希语义检索",
        "PBKDF2 密码哈希、Fernet 静态加密密码本，前后端构建与安全单测纳入 CI"
      ],
      "en": [
        "Content-addressable blob store with reference counting and streaming SHA-256 verification",
        "Semantic search & cited RAG via MiniMax embo-01, OpenAI-compatible embeddings, or offline fallback",
        "PBKDF2 hashing, Fernet-encrypted password vault, and automated Flask + Vue CI checks"
      ]
    },
    "tags": [
      "Vue 3",
      "Flask",
      "CAS Storage",
      "RAG",
      "Self-Hosted"
    ],
    "cloneCmd": "git clone https://github.com/XiaoMa-77/cloudflow.git"
  },
  {
    "id": "openharmony-equipment-orchestrator",
    "repo": "",
    "title": "OpenHarmony Equipment Orchestrator",
    "subtitle": {
      "zh": "私有项目 · 源码不公开",
      "en": "Private project · Source not public"
    },
    "category": "robotics",
    "featured": false,
    "private": true,
    "version": "Private",
    "language": "",
    "preview": "assets/previews/private-project.svg",
    "repoUrl": "",
    "releaseUrl": "",
    "enReadmeUrl": "",
    "zhReadmeUrl": "",
    "liveUrl": "",
    "pitch": {
      "zh": "",
      "en": ""
    },
    "highlights": {
      "zh": [],
      "en": []
    },
    "tags": [],
    "cloneCmd": ""
  }
];

export const PILLARS = [
  {
    "icon": "sparkles",
    "zhTitle": "AI 科研与智能体协作",
    "enTitle": "AI Research & Agent Tooling",
    "zhBody": "探索可复现、可验收的本地智能体协作，以及学术演示自动化。",
    "enBody": "Reproducible local agent collaboration, verifiable research workflows and academic presentation automation.",
    "tags": [
      "MCP",
      "AI Agents",
      "PPTX"
    ]
  },
  {
    "icon": "cube",
    "zhTitle": "机器人视觉与仿真",
    "enTitle": "Robotics, Physics & Vision",
    "zhBody": "关注视觉感知、机器人控制、动态拦截与仿真验证。",
    "enBody": "Robotic perception, dynamic moving-target interception, simulation and engineering verification.",
    "tags": [
      "MuJoCo",
      "YOLO / ONNX",
      "OpenCV"
    ]
  },
  {
    "icon": "cpu",
    "zhTitle": "端侧系统与自主托管",
    "enTitle": "Edge Systems & Self-Hosting",
    "zhBody": "关注本地优先、清晰的系统边界、端侧协作与自主数据管理。",
    "enBody": "Local-first systems, explicit boundaries, edge orchestration and self-hosted data management.",
    "tags": [
      "Edge AI",
      "Local-First",
      "Storage"
    ]
  }
];

export const I18N = {
  "zh": {
    "navProjects": "精选项目",
    "navFocus": "技术方向",
    "navLive": "Codex Bridges",
    "navGithub": "GitHub",
    "statusPill": "精选项目 · 本地优先 · 独立工程实践",
    "heroEyebrow": "AI 科研工具 · 机器人视觉 · 端侧嵌入式系统",
    "heroTitlePrefix": "打造",
    "heroTitleAccent": "本地优先、可验证",
    "heroTitleSuffix": "的科研与工程工具",
    "heroDesc": "我是 Xiaoma（XiaoMa-77）。这里精选展示我的 AI 科研工具、机器人视觉和自托管系统方向项目。",
    "ctaExplore": "浏览全部项目",
    "ctaLive": "了解 Codex Bridges",
    "ctaGithub": "访问 GitHub 主页",
    "statRepos": "精选项目",
    "statCI": "公开项目",
    "statHealth": "私有项目",
    "statLive": "技术方向",
    "spotlightTitle": "近期亮点",
    "spotlightHint": "点击卡片了解开源项目与最新版本",
    "sectionProjectsEyebrow": "SELECTED PROJECTS",
    "sectionProjectsTitle": "精选项目",
    "sectionProjectsDesc": "四个公开项目，以及一个仅展示名称的私有项目。支持分类、关键词搜索和开源项目预览。",
    "searchPlaceholder": "搜索项目、技术栈或关键词…",
    "emptyState": "没有匹配的项目，试试清空关键词或切换分类。",
    "btnInspect": "详情预览",
    "btnLive": "在线体验",
    "btnRepo": "源码",
    "sectionFocusEyebrow": "ENGINEERING PRINCIPLES",
    "sectionFocusTitle": "专注方向与工程标准",
    "sectionFocusDesc": "宁可多写一套离线验证与边界测试，也不把脆弱的演示脚本直接丢给用户。",
    "footerTitle": "欢迎交流与开源合作",
    "footerDesc": "公开项目仓库提供使用文档与贡献入口；私有项目源码不对外开放。",
    "footerShortcuts": "快捷键：/ 搜索 · T 切换明暗主题 · L 切换中英 · Esc 关闭弹窗",
    "modalHighlights": "核心亮点",
    "modalClone": "快速克隆",
    "modalCopy": "复制命令",
    "modalCopied": "已复制到剪贴板",
    "modalOpenRepo": "打开 GitHub 仓库",
    "modalOpenRelease": "查看 Release",
    "modalOpenEn": "English README",
    "modalOpenZh": "中文文档",
    "modalOpenLive": "打开在线站点",
    "privateLabel": "私有项目",
    "privateDesc": "源码不公开"
  },
  "en": {
    "navProjects": "Projects",
    "navFocus": "Focus",
    "navLive": "Codex Bridges",
    "navGithub": "GitHub",
    "statusPill": "Selected Projects · Local-First Engineering",
    "heroEyebrow": "AI Research Tooling · Robotics & RGB-D Vision · Edge Systems",
    "heroTitlePrefix": "Building ",
    "heroTitleAccent": "local-first, verifiable",
    "heroTitleSuffix": " research & robotics tools",
    "heroDesc": "Hi, I'm Xiaoma (XiaoMa-77). Explore selected projects across AI research tooling, robotics and self-hosted systems.",
    "ctaExplore": "Explore Projects",
    "ctaLive": "Explore Codex Bridges",
    "ctaGithub": "GitHub Profile",
    "statRepos": "Selected Projects",
    "statCI": "Public Projects",
    "statHealth": "Private Project",
    "statLive": "Focus Areas",
    "spotlightTitle": "Featured Highlights",
    "spotlightHint": "Inspect an open-source project and its latest release",
    "sectionProjectsEyebrow": "SELECTED PROJECTS",
    "sectionProjectsTitle": "Selected Projects",
    "sectionProjectsDesc": "Four public projects and one private project listed by name only. Filter, search or inspect the open-source projects.",
    "searchPlaceholder": "Search projects, stack, or tags…",
    "emptyState": "No matching projects found. Try clearing your filter or query.",
    "btnInspect": "Inspect",
    "btnLive": "Live Demo",
    "btnRepo": "Source",
    "sectionFocusEyebrow": "ENGINEERING PRINCIPLES",
    "sectionFocusTitle": "Core Focus & Engineering Craft",
    "sectionFocusDesc": "Every repository prioritizes deterministic offline verification, clear architectural boundaries, and zero unnecessary cloud lock-in.",
    "footerTitle": "Open to Collaboration",
    "footerDesc": "Public repositories offer documentation and contribution pathways; private source remains closed.",
    "footerShortcuts": "Shortcuts: / Search · T Theme · L Language · Esc Close",
    "modalHighlights": "Key Highlights",
    "modalClone": "Quick Clone",
    "modalCopy": "Copy",
    "modalCopied": "Copied to clipboard",
    "modalOpenRepo": "View on GitHub",
    "modalOpenRelease": "Latest Release",
    "modalOpenEn": "English README",
    "modalOpenZh": "中文文档",
    "modalOpenLive": "Open Live Site",
    "privateLabel": "Private project",
    "privateDesc": "Source not public"
  }
};
