export const ACCENT = "#E8FF47";
export const BG = "#F0EDE7";
export const DARK = "#0E0E0E";

export const T = {
  zh: {
    name: "刘同学",
    role: "AI 应用开发工程师 / 后端开发方向",
    tagline: "热爱技术 · 自驱学习 · 追求极致",
    langToggle: "EN",
    status: "求职中",
    navLinks: [
      { label: "首页", href: "/" },
      { label: "技能", href: "/skills" },
      { label: "项目", href: "/projects" },
      { label: "经历", href: "/experience" },
      { label: "联系", href: "/contact" },
    ],
    school: "湖南农业大学 · 教育技术学（本科）",
    location: "湖南长沙",
    email: "2714698410@qq.com",
    github: "github.com/qiyan233",
    githubUrl: "https://github.com/qiyan233",
    jobIntent: "AI 应用开发 / 后端开发实习或初级岗位（大模型方向优先）",
    jobIntentLabel: "求职意向",

    // Home
    heroLine1: "构建智能、",
    heroLine2: "可靠落地的",
    heroLine3: "AI 应用。",
    heroDesc:
      "对人工智能与软件开发充满热情，具备扎实的编程基础与工程实践能力。熟悉大模型应用开发流程，具备 AI Agent、RAG 系统开发经验，同时具备嵌入式与后端系统开发能力。",
    contactBtn: "联系我",
    viewProjects: "查看项目",
    scrollHint: "向下探索",

    // Skills
    skillsHero: "技术技能",
    skillsDesc: "六大技术方向，覆盖 AI 大模型、后端开发到嵌入式系统。",
    skillGroups: [
      {
        label: "编程语言",
        emoji: "⌨️",
        items: [
          {
            name: "Python",
            level: 90,
            desc: "主力语言，用于 AI / 后端 / 数据处理",
          },
          { name: "C", level: 65, desc: "嵌入式开发，底层系统编程" },
        ],
      },
      {
        label: "后端开发",
        emoji: "🛠",
        items: [
          { name: "FastAPI", level: 85, desc: "异步高性能 Python Web 框架" },
          { name: "Flask", level: 75, desc: "轻量级 Python Web 框架" },
          { name: "RESTful API", level: 85, desc: "标准 HTTP 接口设计与开发" },
          { name: "WebSocket", level: 70, desc: "实时双向通信协议" },
          { name: "Celery", level: 72, desc: "分布式异步任务队列" },
        ],
      },
      {
        label: "AI & 大模型",
        emoji: "🤖",
        items: [
          { name: "LangChain", level: 82, desc: "大模型应用开发框架" },
          { name: "OpenAI API", level: 88, desc: "GPT 系列模型调用与集成" },
          { name: "Prompt Engineering", level: 85, desc: "提示词设计与优化" },
          { name: "RAG", level: 80, desc: "检索增强生成系统构建" },
          { name: "AI Agent", level: 78, desc: "自主规划与工具调用智能体" },
        ],
      },
      {
        label: "数据库 & 中间件",
        emoji: "🗄️",
        items: [
          { name: "MySQL", level: 78, desc: "关系型数据库设计与优化" },
          { name: "Redis", level: 75, desc: "缓存、消息队列、会话管理" },
          { name: "FAISS", level: 72, desc: "高效向量检索库" },
        ],
      },
      {
        label: "嵌入式开发",
        emoji: "🔌",
        items: [
          { name: "STM32", level: 70, desc: "ARM Cortex-M 系列微控制器开发" },
          { name: "FreeRTOS", level: 65, desc: "实时操作系统，任务调度与管理" },
          { name: "MQTT", level: 75, desc: "物联网轻量级消息协议" },
          { name: "ESP8266", level: 72, desc: "Wi-Fi 模块，IoT 网络连接" },
        ],
      },
      {
        label: "工具与平台",
        emoji: "⚙️",
        items: [
          { name: "Git", level: 85, desc: "版本控制与团队协作" },
          { name: "Docker", level: 78, desc: "容器化部署与环境管理" },
          { name: "Linux", level: 75, desc: "服务器运维与脚本编写" },
          { name: "VS Code", level: 90, desc: "主力开发编辑器" },
        ],
      },
    ],

    // Projects
    projectsHero: "项目经历",
    projectsDesc: "三个独立设计、独立开发、独立部署的核心工程项目。",
    resultLabel: "项目成果",
    projects: [
      {
        num: "01",
        icon: "bot",
        color: "#6366f1",
        title: "AI Agent 多工具智能任务系统",
        sub: "类 AutoGPT",
        period: "2024.10 – 2025.02",
        tags: [
          "Python",
          "FastAPI",
          "LangChain",
          "Redis",
          "MySQL",
          "Docker",
          "Celery",
        ],
        result:
          "支持 10+ 工具接入，稳定支持 100+ 并发，已部署至云服务器对外提供接口。",
        overview:
          "设计并实现了一套类 AutoGPT 的 AI Agent 系统，能够根据用户输入自动拆解任务、调用外部工具并整合结果，支持多轮复杂任务执行。",
        points: [
          "设计并实现 AI Agent 架构，完成任务拆解 → 工具调用 → 结果整合完整流程。",
          "实现多工具调用系统（搜索 / 计算 / 文本分析），支持动态扩展工具能力。",
          "基于 Prompt Engineering 优化任务规划逻辑，任务执行成功率提升 40%+。",
          "使用 Redis 实现上下文记忆与任务状态管理，支持多轮复杂任务执行。",
          "引入 Celery 异步任务队列提升吞吐能力，Docker 容器化部署。",
        ],
        progress: 100,
      },
      {
        num: "02",
        icon: "database",
        color: "#0ea5e9",
        title: "基于 RAG 的智能知识问答系统",
        sub: "教育场景",
        period: "2024.12 – 2025.03",
        tags: [
          "Python",
          "LangChain",
          "FAISS",
          "LLM",
          "FastAPI",
          "Vue3",
          "MySQL",
        ],
        result: "系统已在校园内部试用，累计服务 500+ 次问答请求。",
        overview:
          "面向教育场景构建的智能问答系统，基于 RAG 架构将本地课程文档与大模型能力结合，有效降低幻觉问题，提升答案准确性。",
        points: [
          "构建本地知识库（课程资料 / 文档），实现基于向量检索的智能问答系统。",
          "使用 FAISS 构建向量索引，实现高相似度检索，检索准确率提升 35%+。",
          "实现 RAG 架构，有效降低大模型幻觉问题，提升回答准确性与可靠性。",
          "对比不同 Embedding 模型，优化召回率与响应速度。",
          "支持多轮对话与上下文理解，搭建前后端分离系统（Vue3 + FastAPI）。",
        ],
        progress: 95,
      },
      {
        num: "03",
        icon: "wifi",
        color: "#10b981",
        title: "STM32 + MQTT 物联网数据平台",
        sub: "",
        period: "2024.07 – 2024.10",
        tags: [
          "STM32",
          "ESP8266",
          "MQTT",
          "Python",
          "Flask",
          "MySQL",
          "ECharts",
        ],
        result: "系统稳定运行 3+ 月，支持 50+ 设备同时在线，可视化平台已部署。",
        overview:
          "基于 STM32 微控制器与 MQTT 协议的完整物联网数据采集平台，实现从硬件传感器到云端可视化的全链路数据流。",
        points: [
          "使用 STM32 采集多传感器数据（温湿度 / 光照 / PM2.5），通过 ESP8266 连接网络。",
          "基于 MQTT 协议实现设备与服务器通信，支持 QoS 1/2，保证数据可靠传输。",
          "搭建 Python 后端服务，完成数据接收、解析、存储与管理。",
          "实现设备断线重连机制与数据缓存，提升系统稳定性。",
          "实时数据可视化与异常报警（邮件 / 短信）；优化通信策略降低延迟约 30%。",
        ],
        progress: 88,
      },
    ],

    // Experience
    expHero: "经历 & 荣誉",
    expDesc: "实习经历、校园活动与个人荣誉。",
    expLabel: "工作经历",
    experience: [
      {
        role: "AI 应用开发实习生",
        company: "某互联网公司（AI 应用团队）",
        period: "2025.06 – 2025.09",
        type: "work",
        points: [
          "参与 AI Agent 系统开发，负责工具调用模块设计与接口开发。",
          "使用 FastAPI 编写后端接口，优化接口性能，QPS 提升 25%。",
          "参与 Prompt 策略优化，提升模型输出稳定性与准确性。",
          "参与系统部署与性能监控，使用 Docker + Linux 完成服务上线。",
        ],
      },
      {
        role: "技术成员",
        company: "湖南农业大学 AI 技术社团",
        period: "2025.03 – 至今",
        type: "club",
        points: [
          "组织技术分享与项目实践活动，带领成员完成个人技术项目。",
          "负责社团技术方向规划与成员培训，提升团队整体技术能力。",
          "策划并举办校内 AI 创新挑战赛，参与人数 100+。",
        ],
      },
    ],
    awardsLabel: "荣誉 & 证书",
    awards: [
      { text: "2024年 湖南农业大学科技创新奖", type: "prize" },
      { text: "2024年 全国大学生嵌入式设计竞赛 省级二等奖", type: "prize" },
      { text: "2025年 蓝桥杯 省级三等奖", type: "prize" },
      { text: "CET-4", type: "cert" },
      { text: "普通话二级甲等", type: "cert" },
    ],
    selfLabel: "关于我",
    self: [
      "对 AI 与技术开发方向充满热情，具备扎实的编程基础与工程实践能力。",
      "善于独立思考与解决问题，能够快速学习并落地新技术。",
      "具备良好的沟通能力与团队协作精神，责任心强，追求高质量产品。",
    ],

    // Contact
    contactHero: "联系我",
    contactDesc:
      "正在寻找 AI 应用开发 / 后端开发方向的实习或全职机会，欢迎联系！",
    contactInfo: [
      {
        label: "邮箱",
        value: "2714698410@qq.com",
        href: "mailto:2714698410@qq.com",
      },
      {
        label: "GitHub",
        value: "github.com/qiyan233",
        href: "https://github.com/qiyan233",
      },
      { label: "所在地", value: "湖南长沙", href: null },
      { label: "学校", value: "湖南农业大学", href: null },
    ],
    formName: "姓名",
    formEmail: "邮箱",
    formMsg: "留言",
    formSend: "发送消息",
    formPlaceholderName: "请输入你的姓名",
    formPlaceholderEmail: "请输入你的邮箱",
    formPlaceholderMsg: "你好，我想...",
    formSuccess: "消息已发送！感谢联系 🎉",
    footerNote: "用代码与热情构建 · 持续成长",
  },

  en: {
    name: "Liu Tongxue",
    role: "AI Application & Backend Developer",
    tagline: "Tech Enthusiast · Self-driven · Pursuing Excellence",
    langToggle: "中文",
    status: "Open to Work",
    navLinks: [
      { label: "Home", href: "/" },
      { label: "Skills", href: "/skills" },
      { label: "Projects", href: "/projects" },
      { label: "Experience", href: "/experience" },
      { label: "Contact", href: "/contact" },
    ],
    school: "Hunan Agricultural University · Educational Technology (B.S.)",
    location: "Changsha, Hunan, China",
    email: "2714698410@qq.com",
    github: "github.com/qiyan233",
    githubUrl: "https://github.com/qiyan233",
    jobIntent: "AI Application / Backend Development Internship or Junior Role (LLM preferred)",
    jobIntentLabel: "Looking For",

    heroLine1: "Building",
    heroLine2: "Intelligent &",
    heroLine3: "Reliable AI Apps.",
    heroDesc:
      "Passionate about AI and software engineering with solid coding fundamentals and hands-on experience. Proficient in LLM application development, AI Agent & RAG systems, alongside embedded and backend engineering.",
    contactBtn: "Get in touch",
    viewProjects: "View Projects",
    scrollHint: "Scroll to explore",

    skillsHero: "Tech Skills",
    skillsDesc:
      "Six skill domains covering AI/LLM, backend engineering, and embedded systems.",
    skillGroups: [
      {
        label: "Languages",
        emoji: "⌨️",
        items: [
          {
            name: "Python",
            level: 90,
            desc: "Primary language for AI / backend / data processing",
          },
          {
            name: "C",
            level: 65,
            desc: "Embedded development and low-level systems",
          },
        ],
      },
      {
        label: "Backend",
        emoji: "🛠",
        items: [
          {
            name: "FastAPI",
            level: 85,
            desc: "Async high-performance Python web framework",
          },
          {
            name: "Flask",
            level: 75,
            desc: "Lightweight Python web framework",
          },
          {
            name: "RESTful API",
            level: 85,
            desc: "Standard HTTP interface design",
          },
          {
            name: "WebSocket",
            level: 70,
            desc: "Real-time bidirectional communication",
          },
          { name: "Celery", level: 72, desc: "Distributed async task queue" },
        ],
      },
      {
        label: "AI & LLM",
        emoji: "🤖",
        items: [
          {
            name: "LangChain",
            level: 82,
            desc: "LLM application development framework",
          },
          {
            name: "OpenAI API",
            level: 88,
            desc: "GPT model integration and usage",
          },
          {
            name: "Prompt Engineering",
            level: 85,
            desc: "Prompt design and optimization",
          },
          {
            name: "RAG",
            level: 80,
            desc: "Retrieval-Augmented Generation systems",
          },
          {
            name: "AI Agent",
            level: 78,
            desc: "Autonomous planning and tool-calling agents",
          },
        ],
      },
      {
        label: "DB & Middleware",
        emoji: "🗄️",
        items: [
          {
            name: "MySQL",
            level: 78,
            desc: "Relational database design and optimization",
          },
          {
            name: "Redis",
            level: 75,
            desc: "Caching, queues, session management",
          },
          {
            name: "FAISS",
            level: 72,
            desc: "Efficient vector similarity search",
          },
        ],
      },
      {
        label: "Embedded",
        emoji: "🔌",
        items: [
          {
            name: "STM32",
            level: 70,
            desc: "ARM Cortex-M microcontroller development",
          },
          {
            name: "FreeRTOS",
            level: 65,
            desc: "Real-time OS, task scheduling",
          },
          {
            name: "MQTT",
            level: 75,
            desc: "Lightweight IoT messaging protocol",
          },
          {
            name: "ESP8266",
            level: 72,
            desc: "Wi-Fi module for IoT networking",
          },
        ],
      },
      {
        label: "Tools",
        emoji: "⚙️",
        items: [
          {
            name: "Git",
            level: 85,
            desc: "Version control and team collaboration",
          },
          { name: "Docker", level: 78, desc: "Containerized deployment" },
          { name: "Linux", level: 75, desc: "Server ops and shell scripting" },
          { name: "VS Code", level: 90, desc: "Primary development editor" },
        ],
      },
    ],

    projectsHero: "Projects",
    projectsDesc:
      "Three core projects independently designed, developed, and deployed.",
    resultLabel: "Result",
    projects: [
      {
        num: "01",
        icon: "bot",
        color: "#6366f1",
        title: "AI Agent Multi-Tool Task System",
        sub: "AutoGPT-style",
        period: "2024.10 – 2025.02",
        tags: [
          "Python",
          "FastAPI",
          "LangChain",
          "Redis",
          "MySQL",
          "Docker",
          "Celery",
        ],
        result:
          "Supports 10+ tools, 100+ concurrent requests, deployed with public API.",
        overview:
          "An AutoGPT-style AI Agent system that autonomously decomposes tasks, calls external tools, and integrates results, supporting complex multi-turn task execution.",
        points: [
          "Designed AI Agent architecture: decompose → call tools → integrate results.",
          "Multi-tool system (search/compute/text analysis) with dynamic tool expansion.",
          "Prompt Engineering optimized task planning, boosting success rate by 40%+.",
          "Redis for context memory and task state; supports multi-round complex tasks.",
          "Celery async task queue for throughput; Docker containerized deployment.",
        ],
        progress: 100,
      },
      {
        num: "02",
        icon: "database",
        color: "#0ea5e9",
        title: "RAG-based Intelligent Q&A System",
        sub: "Education Scenario",
        period: "2024.12 – 2025.03",
        tags: [
          "Python",
          "LangChain",
          "FAISS",
          "LLM",
          "FastAPI",
          "Vue3",
          "MySQL",
        ],
        result: "Deployed on campus, serving 500+ cumulative Q&A requests.",
        overview:
          "An intelligent Q&A system for education, combining local course documents with LLM capabilities via RAG architecture to reduce hallucinations and improve accuracy.",
        points: [
          "Built local knowledge base with vector-search-powered Q&A.",
          "FAISS vector indexing improved retrieval accuracy by 35%+.",
          "RAG architecture reduced LLM hallucinations effectively.",
          "Benchmarked Embedding models to optimize recall and response speed.",
          "Multi-turn dialogue with full-stack app (Vue3 + FastAPI).",
        ],
        progress: 95,
      },
      {
        num: "03",
        icon: "wifi",
        color: "#10b981",
        title: "IoT Platform (STM32 + MQTT)",
        sub: "",
        period: "2024.07 – 2024.10",
        tags: [
          "STM32",
          "ESP8266",
          "MQTT",
          "Python",
          "Flask",
          "MySQL",
          "ECharts",
        ],
        result:
          "Stable 3+ months, 50+ devices online simultaneously, dashboard deployed.",
        overview:
          "A complete IoT data collection platform from hardware sensors to cloud visualization, based on STM32 microcontrollers and MQTT protocol.",
        points: [
          "STM32 collected multi-sensor data (temp/humidity/light/PM2.5) via ESP8266.",
          "MQTT with QoS 1/2 for reliable device-to-server communication.",
          "Python backend: receive, parse, store, and manage sensor data.",
          "Reconnect mechanism and data buffering for improved stability.",
          "Real-time dashboard with anomaly alerts; latency reduced ~30%.",
        ],
        progress: 88,
      },
    ],

    expHero: "Experience & Awards",
    expDesc:
      "Internship experience, campus activities, and personal achievements.",
    expLabel: "Work Experience",
    experience: [
      {
        role: "AI Application Dev Intern",
        company: "Internet Company (AI Application Team)",
        period: "2025.06 – 2025.09",
        type: "work",
        points: [
          "Participated in AI Agent development, designed tool-call module and APIs.",
          "Built FastAPI backend endpoints; improved QPS by 25%.",
          "Optimized Prompt strategies to improve model output stability.",
          "Deployed services using Docker + Linux, monitored performance.",
        ],
      },
      {
        role: "Technical Member",
        company: "HNAU AI Technology Club",
        period: "2025.03 – Present",
        type: "club",
        points: [
          "Organized tech sharing sessions and project practice activities.",
          "Led technical planning and member training.",
          "Hosted campus AI Innovation Challenge with 100+ participants.",
        ],
      },
    ],
    awardsLabel: "Awards & Certs",
    awards: [
      {
        text: "2024 HNAU Science & Technology Innovation Award",
        type: "prize",
      },
      {
        text: "2024 National Embedded Design Competition – Provincial 2nd",
        type: "prize",
      },
      { text: "2025 Lanqiao Cup – Provincial 3rd Prize", type: "prize" },
      { text: "CET-4", type: "cert" },
      { text: "Mandarin Level 2A", type: "cert" },
    ],
    selfLabel: "About Me",
    self: [
      "Passionate about AI development with solid engineering skills and real project experience.",
      "Strong independent problem-solver; quick learner who ships working products.",
      "Great communicator, responsible, committed to high-quality code.",
    ],

    contactHero: "Contact Me",
    contactDesc:
      "Open to internship or full-time opportunities in AI / backend development.",
    contactInfo: [
      {
        label: "Email",
        value: "2714698410@qq.com",
        href: "mailto:2714698410@qq.com",
      },
      {
        label: "GitHub",
        value: "github.com/qiyan233",
        href: "https://github.com/qiyan233",
      },
      { label: "Location", value: "Changsha, Hunan, China", href: null },
      { label: "School", value: "Hunan Agricultural University", href: null },
    ],
    formName: "Name",
    formEmail: "Email",
    formMsg: "Message",
    formSend: "Send Message",
    formPlaceholderName: "Your name",
    formPlaceholderEmail: "Your email",
    formPlaceholderMsg: "Hi, I'd like to...",
    formSuccess: "Message sent! Thanks for reaching out 🎉",
    footerNote: "Built with code & passion · Keep growing",
  },
};
