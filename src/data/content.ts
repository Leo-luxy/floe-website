import type { ScreenshotItem, VideoQuality } from '../types';

export const VIDEO_SOURCES: Record<VideoQuality, string> = {
  sd: '/media/floe-product-tour-sd.mp4',
  hd: '/media/floe-product-tour.mp4',
};

export const REPO_URL = 'https://github.com/Leo-luxy/Floe';
export const RELEASES_URL = 'https://github.com/Leo-luxy/Floe/releases';
export const RELEASES_LATEST_URL = 'https://github.com/Leo-luxy/Floe/releases/latest';
export const ISSUES_URL = 'https://github.com/Leo-luxy/Floe/issues';
export const CONTACT_EMAIL = 'luleo856@gmail.com';
export const FALLBACK_VERSION = 'v2.1.0';
export const FALLBACK_DATE = '2026-11-24';

export const ALL_SCREENSHOTS: ScreenshotItem[] = [
  {
    id: 'screener',
    src: '/screenshots/01_market_screener.webp',
    category: { zh: '01 · 市场选股', en: '01 · Market Screener' },
    title: { zh: '全市场趋势选股筛查台', en: 'All-Market Trend Screener' },
    caption: {
      zh: '整批冻结唯一交易日快照，严格过滤当日新入场信号并自动归档复盘历史。',
      en: 'Freezes a single verified trade-day snapshot, surfacing strictly same-day entries with archived review history.',
    },
  },
  {
    id: 'watchlist',
    src: '/screenshots/02_watchlist_pool.webp',
    category: { zh: '02 · 关注股票池', en: '02 · Watchlist Pool' },
    title: { zh: '关注股票池指挥台', en: 'Watchlist Command Deck' },
    caption: {
      zh: '同步最新回测信号徽章（可入场 / 持有 / 观望），支持行内改名与一键联动图、AI、台账。',
      en: 'Syncs verified backtest signals (Entry / Hold / Watch) with inline renaming and one-click jumps to charts, AI, and ledger.',
    },
  },
  {
    id: 'backtest',
    src: '/screenshots/03_strategy_backtest.webp',
    category: { zh: '03 · 策略回测监控', en: '03 · Backtest & Monitor' },
    title: { zh: '策略回测与本机选股追踪', en: 'Strategy Backtest & Track Record' },
    caption: {
      zh: '默认简化版 MA5 > MA20 策略与 3 日冷却期，实时追踪本机历次选股的累计收益与胜率。',
      en: 'Responsive MA5 > MA20 trend strategy with 3-day cooldown plus real-time tracking of local screening hit rates.',
    },
  },
  {
    id: 'kline',
    src: '/screenshots/08_backtest_kline_chart.webp',
    category: { zh: '03 · 回测图表', en: '03 · K-Line Chart' },
    title: { zh: 'K 线买卖点与资金曲线图', en: 'K-Line Signals & Equity Curve' },
    caption: {
      zh: '清晰标注历次触发的买入点、离场点、止损位及对应策略资金净值曲线，便于逐笔复盘。',
      en: 'Plots every entry trigger, exit point, stop level, and strategy equity curve for trade-by-trade review.',
    },
  },
  {
    id: 'ai-hub',
    src: '/screenshots/04_ai_research_hub.webp',
    category: { zh: '五维两层 AI', en: '5D Two-Layer AI' },
    title: { zh: '五维两层 AI 深度研判中心', en: '5-Dimension Two-Layer AI Research Hub' },
    caption: {
      zh: '风险经理先提取五维矛盾与失效阈值，交易教练再结合 FIFO 均价生成情景价格树。',
      en: 'Risk Manager isolates cross-dimension conflicts first; Trading Coach then maps FIFO cost basis into scenario price trees.',
    },
  },
  {
    id: 'ledger',
    src: '/screenshots/05_trading_ledger_fifo.webp',
    category: { zh: '实盘台账', en: 'Trading Ledger' },
    title: { zh: '三位小数（0.001 元）FIFO 买卖台账', en: '3-Decimal (0.001) FIFO Trading Ledger' },
    caption: {
      zh: '原生适配 ETF、可转债与低价 A 股，按先进先出逐手配对计算已实现与浮动盈亏。',
      en: 'Built for ETFs, convertible bonds, and A-shares at 0.001 precision with lot-by-lot FIFO realized & unrealized P&L.',
    },
  },
  {
    id: 'settings',
    src: '/screenshots/06_settings_and_icons.webp',
    category: { zh: '系统设置', en: 'Settings & Privacy' },
    title: { zh: '系统设置 · 双态企鹅图标 · 全项体检', en: 'Settings · Dual Penguin Icons · Diagnostics' },
    caption: {
      zh: '仅监听 127.0.0.1:3130，支持主备 Tushare Token 自动容灾、AI 连通校验与一键 ZIP 备份。',
      en: 'Binds strictly to 127.0.0.1:3130 with primary/backup Tushare failover, live LLM checks, and one-click ZIP backups.',
    },
  },
  {
    id: 'dark-en',
    src: '/screenshots/07_dark_en_workbench.webp',
    category: { zh: '深色 + 英文', en: 'Dark Mode + EN' },
    title: { zh: '深色看盘模式与全英文工作台', en: 'Dark Trading Mode & Full English Workbench' },
    caption: {
      zh: 'pywebview 轻量原生窗口与 macOS 菜单栏小企鹅，切换英文连带输出专业英文 AI 研报。',
      en: 'Lightweight pywebview desktop shell with macOS menubar penguin; English mode also generates native English AI reports.',
    },
  },
];

export const DIMENSIONS_DATA = [
  {
    id: 'tech',
    weight: 40,
    colorClass: 'bg-red-600 dark:bg-red-400',
    textClass: 'text-red-600 dark:text-red-400',
    label: { zh: '技术趋势', en: 'Technical Trend' },
    question: {
      zh: '是否处于确认上升趋势？均线排列、量价配合与关键支撑/阻力位在哪？',
      en: 'Is an uptrend confirmed? Where are MA alignment, volume-price structure, and key support/resistance levels?',
    },
  },
  {
    id: 'finance',
    weight: 25,
    colorClass: 'bg-blue-600 dark:bg-blue-400',
    textClass: 'text-blue-600 dark:text-blue-400',
    label: { zh: '财务质量', en: 'Financial Quality' },
    question: {
      zh: '利润含金量（经营现金流）、ROE 趋势与资产负债结构是否健康？',
      en: 'Are earnings backed by operating cash flow, healthy ROE trends, and sustainable leverage?',
    },
  },
  {
    id: 'sentiment',
    weight: 15,
    colorClass: 'bg-sky-500 dark:bg-sky-400',
    textClass: 'text-sky-600 dark:text-sky-400',
    label: { zh: '情绪估值', en: 'Sentiment & Valuation' },
    question: {
      zh: '主力资金净流入节奏、换手率以及 PE/PB 历史分位处于何种区间？',
      en: 'What do institutional money flows, turnover, and historical PE/PB percentiles indicate?',
    },
  },
  {
    id: 'shareholder',
    weight: 10,
    colorClass: 'bg-slate-600 dark:bg-slate-400',
    textClass: 'text-slate-700 dark:text-slate-300',
    label: { zh: '股东结构', en: 'Shareholder Structure' },
    question: {
      zh: '股东户数是否在筹码集中？北向资金与机构持股在增持还是减仓？',
      en: 'Are shareholder counts concentrating? Are northbound and institutional funds accumulating or trimming?',
    },
  },
  {
    id: 'research',
    weight: 10,
    colorClass: 'bg-emerald-700 dark:bg-emerald-400',
    textClass: 'text-emerald-700 dark:text-emerald-400',
    label: { zh: '研报观点', en: 'Analyst Consensus' },
    question: {
      zh: '近一季度卖方机构评级分布、目标价与一致预期盈利走势如何？',
      en: 'How are recent sell-side ratings, target prices, and consensus earnings revisions trending?',
    },
  },
];

export const COPY = {
  zh: {
    nav: {
      workflow: '核心工作流',
      ai: '五维 AI',
      gallery: '实机画廊',
      download: '下载安装',
      faq: 'FAQ',
      github: 'GitHub',
      downloadCta: '免费下载',
      switchThemeDark: '切换深色看盘模式',
      switchThemeLight: '切换浅色冰川模式',
      switchLang: 'EN',
      penguinTooltipBull: '今日市场偏暖，小企鹅正在瞭望信号',
      penguinTooltipBear: '市场回调，小企鹅先闭眼避风头',
      penguinToggleHint: '点击切换小企鹅状态',
    },
    hero: {
      kickerParts: ['开源免费', '本地隐私', '适合中国宝宝体质的 A 股选股与 AI 量化工作台'],
      headline: '用量化纪律管住手，让每次买卖有据可依',
      subcopy:
        '全市场 5000+ 日线扫描、五维财务与资金交叉核验、两层 AI 冲突决策、三位小数 FIFO 实盘台账——把原本要翻十几个网页、看几十页财报才能拼出的判断，浓缩进运行在你本地电脑上的桌面工作台。',
      primaryCtaPrefix: '立即下载',
      secondaryCta: '在 GitHub 查看源码',
      moodBullLabel: '红涨瞭望款',
      moodBearLabel: '绿跌闭眼款',
      moodHint: '点击企鹅切换红涨 / 绿跌彩蛋与页面图标',
      stats: [
        { value: '5,000+', label: 'A 股全市场日线扫描' },
        { value: '5 维', label: '财务与资金交叉核验' },
        { value: '0.001 元', label: 'FIFO 实盘精度（ETF/可转债）' },
        { value: '343 项', label: '自动化回归测试护航' },
      ],
      videoTitle: 'Floe 实机工作流导览',
      videoExpand: '全屏放大观看',
      videoFallbackNote: '点击全屏预览高清界面导览',
      qualitySdBadge: '720p 流畅',
      qualityHdBadge: '2.5K 高清',
      switchToHd: '切换 2.5K 高清',
      switchToSd: '切回 720p 流畅',
      switchingToHd: '加载 2.5K 高清中...',
      switchingToSd: '切换 720p 中...',
    },
    pipeline: {
      kicker: '三步量化闭环',
      heading: '从全市场扫描到逐笔跟踪，拒绝拍脑袋交易',
      subheading: '选股、盯盘、回测三条主线严格解耦又无缝衔接，每个信号都有可追溯的交易日快照。',
      steps: [
        {
          num: '01',
          title: '市场选股',
          subtitle: '冻结唯一交易日快照，严格只看当日新入场',
          description:
            '基于 Tushare 全市场 5000+ 标的批量扫描，整批冻结唯一截止交易日快照，自动剔除早期已入场的存量副产物与北交所标的，并按交易日归档留存，方便盘后复盘。',
          highlights: [
            '整批唯一交易日快照校验，杜绝跨日脏数据混入',
            '严格过滤当日新触发入场信号，不拿老信号充数',
            '自动按日归档历史批次，支持随时回溯检验',
          ],
          screenshotIndex: 0,
        },
        {
          num: '02',
          title: '关注股票池',
          subtitle: '同步回测信号徽章，一站直达图表、AI 与记账',
          description:
            '沉淀你的核心自选池，自动同步最新验证过的策略信号状态（可入场 / 持有 / 观望），支持行内快速改名，单行即可一键跳转 K 线回测、五维 AI 研判或录入实盘成交。',
          highlights: [
            'A 股语义信号徽章：红涨可入场 · 蓝标趋势持有 · 冷静观望',
            '行内即时改名与状态筛选，信息密度清晰克制',
            '每只标的直连回测图表、快速/完整 AI 研判与 FIFO 台账',
          ],
          screenshotIndex: 1,
        },
        {
          num: '03',
          title: '策略回测与监控',
          subtitle: '默认 MA5 > MA20 + 3 日冷却期，历次表现透明可查',
          description:
            '默认启用响应灵敏的简化版趋势策略（MA5 > MA20），支持一键切换严格四线多头与 3 个交易日离场冷却期，防止震荡市频繁打脸；内置本机历次选股表现追踪与 K 线买卖点净值图。',
          highlights: [
            '简化版 MA5 > MA20 与严格四线多头自由切换',
            '内置 3 个交易日离场冷却期，过滤假突破噪音',
            '本机历次选股收益与胜率统计 + K 线买卖点资金曲线',
          ],
          screenshotIndex: 2,
          altScreenshotIndex: 3,
          viewTabs: ['策略回测与监控面板', 'K 线买卖点与资金曲线'],
        },
      ],
      zoomHint: '点击截图全屏查看 2x Retina 细节',
      signalBadges: {
        entry: '可入场',
        hold: '持有中',
        watch: '观望 / 冷却',
      },
    },
    aiEngine: {
      kicker: '五维交叉核验 · 两层冲突推理',
      heading: '先让 AI 自己“吵一架”，再给你可执行的价格计划',
      subheading:
        '拒绝和稀泥式的“一方面…另一方面…”研报模板。Floe 将量化五维数据拆解后交给两层角色依次推理，把矛盾与失效条件直接摆在台面上。',
      matrixTitle: '五维加权量化评估体系',
      matrixTotal: '权重合计 100%',
      matrixHint: '点击任意维度查看核心核验问题',
      layersTitle: '两层 LLM 冲突决策架构',
      layer1: {
        tag: 'Layer 1 · 风险经理',
        title: '专门找茬与冲突检测',
        body: '把技术面、财务质量、资金估值、股东动向与研报观点中的矛盾点逐条拎出，明确标注“什么价格或指标跌破即宣告逻辑失效”，拒绝模棱两可的套话。',
      },
      bridgeNote: '注入实时行情 + 你的真实 FIFO 持仓均价与浮盈亏',
      layer2: {
        tag: 'Layer 2 · 交易教练',
        title: '可执行的情景价格树',
        body: '结合第一层风险清单与你的真实成本线，强制输出「如果站稳 X 元则… / 如果跌破 Y 元则…」的分支应对预案，直接服务盘中纪律执行。',
      },
      enginesTitle: '云端 API + 本地 Ollama 双模驱动',
      cloudEngine: {
        title: 'DeepSeek / OpenAI 兼容 API',
        desc: '零显卡门槛，原生支持 DeepSeek、SiliconFlow、通义千问、Moonshot 等接口；设置页提供两步实时连通校验与远端模型自动拉取。',
      },
      localEngine: {
        title: '本地 Ollama 离线隐私模式',
        desc: '一键切回本地 localhost:11434 推理，行情、财报与你的持仓均价全程不离开本机，兼顾深度研究与数据主权。',
      },
      screenshotCaption: '点击查看五维两层 AI 深度研判中心 2x Retina 实机截图',
    },
    gallery: {
      kicker: '实机细节画廊',
      heading: '为实盘细节打磨，而非只做表面演示',
      subheading: '从分厘级 FIFO 持仓核算到本地隐私安全体检，每处细节都面向高频看盘与长期复盘设计。',
      viewAllBtn: '全屏浏览全部 8 张实机截图',
      cards: [
        {
          id: 'fifo',
          screenshotIndex: 5,
          label: '三位小数 FIFO 实盘台账',
          metric: '0.001 元精度',
          title: '专为 ETF、可转债与低价股设计的先进先出账本',
          desc: '告别两位小数四舍五入导致的成本漂移。按成交时间 FIFO 逐手配对，精确算清每一笔已实现盈亏、剩余持仓均价与浮动盈亏，并实时喂给 AI 交易教练作为决策依据。',
          points: ['支持 0.001 元分厘级成交价录入', 'FIFO 逐手配对核算已实现与浮动盈亏', '实时联动 AI 研判注入个人真实成本线'],
        },
        {
          id: 'privacy',
          screenshotIndex: 6,
          label: '零隐私采集 · 安全体检',
          metric: '127.0.0.1:3130',
          title: '数据与密钥严格留在本机，内置多源容灾与一键备份',
          desc: '服务端仅绑定本地回环地址 127.0.0.1:3130，不申请任何冗余系统隐私权限，不上传持仓与 API Key。内置 35 项能力路由、主备 Tushare Token 自动切换与一键 .zip 完整备份恢复。',
          points: ['纯本地监听，零遥测零隐私上传', '主备 Tushare Token 容灾与代理绕过护盾', '全量自选、台账与配置一键 ZIP 备份'],
        },
        {
          id: 'native',
          screenshotIndex: 7,
          label: '双语 · 双主题 · 原生桌面壳',
          metric: 'pywebview 轻量原生',
          title: '免臃肿 Chromium，切换英文连带生成专业英文 AI 研报',
          desc: '基于系统原生 WebView（pywebview）打包，冷启动快、内存占用克制，附带 macOS 菜单栏小企鹅常驻与后台完成桌面通知。切换 English 后，界面与 AI 研报同步输出地道金融英文。',
          points: ['macOS / Windows / Linux 轻量原生桌面体验', '全局单任务互斥保护与任务完成系统通知', '简体中文 / English 完整双语界面与 AI 报告'],
        },
      ],
    },
    install: {
      kicker: '开箱即用 · 跨平台交付',
      heading: '选择你顺手的方式，1 分钟启动 Floe',
      subheading: '自动同步 GitHub Releases 最新稳定版本，无需配置复杂 Python 环境即可直接双击使用。',
      latestLabel: '最新版本',
      releasedLabel: '发布日期',
      releaseNotes: '查看更新日志',
      detectedBadge: '已匹配你的系统',
      downloadBtn: '下载安装包',
      fallbackHint: '当前显示内置稳定版链接，点击可直接前往 GitHub Releases 获取最新构建。',
      tabs: [
        { id: 'installer', label: '桌面安装包（推荐）' },
        { id: 'homebrew', label: 'Homebrew (macOS)' },
        { id: 'npm', label: 'npm 全局 CLI' },
        { id: 'source', label: '源码运行' },
      ],
      platforms: {
        'macos-arm64': {
          title: 'macOS (Apple Silicon)',
          arch: 'M1 / M2 / M3 / M4 · .dmg',
          note: '拖入 Applications 即可运行，原生适配 ARM64',
        },
        'macos-x64': {
          title: 'macOS (Intel)',
          arch: 'x86_64 · .dmg',
          note: '适用于 Intel 处理器 Mac 机型',
        },
        windows: {
          title: 'Windows 10 / 11',
          arch: 'x64 绿色压缩包 · .zip',
          note: '解压后直接双击 Floe.exe 启动，免安装',
        },
        linux: {
          title: 'Linux Desktop',
          arch: 'x86_64 · .AppImage',
          note: '赋予可执行权限后直接运行：chmod +x Floe-*.AppImage',
        },
      },
      gatekeeperTitle: 'macOS 首次打开提示“无法验证开发者”？',
      gatekeeperDesc: '由于免费开源项目未购买苹果企业付费签名，首次拖入应用程序文件夹后在终端执行一次以下命令即可正常放行：',
      homebrewDesc: '推荐 macOS 开发者使用 Homebrew Cask 安装，后续升级只需一行 brew upgrade --cask floe。',
      npmDesc: '适用于已安装 Node.js >= 18 的跨平台用户，安装后支持原生窗口、纯 Web 服务及环境自检命令。',
      sourceDesc: '适用于希望二次开发、自定义策略参数或调试源码的量化研究者（需 Python 3.9–3.12）。',
      copy: '复制命令',
      copied: '已复制',
    },
    faq: {
      kicker: '常见问题与隐私承诺',
      heading: '开始之前，你可能想确认的几件事',
      items: [
        {
          q: '需要自己配 Python 环境或懂编程吗？',
          a: '完全不需要。桌面安装包（.dmg / .zip / .AppImage）、Homebrew 以及 npm 全局命令均已打包或自动托管运行环境，双击或一行命令即可开箱即用，零代码门槛。',
        },
        {
          q: '我的自选股、实盘持仓和 API Key 会上传到云端吗？',
          a: '绝不上传。所有自选股、FIFO 买卖台账、历史研报与配置密钥均隔离保存在你电脑的本地用户数据目录（如 macOS 的 ~/Library/Application Support/Floe）。本地服务严格仅监听 127.0.0.1 回环端口，不收集任何遥测或隐私数据。',
        },
        {
          q: 'Tushare 积分不够怎么办？哪些功能免积分？',
          a: '仅「01 市场选股」全市场 5000+ 日线批量筛选需要 Tushare Pro 达到 120 积分（注册完善资料即可快速达标）。「02 关注股票池」回测监控、K 线买卖点图表、FIFO 实盘台账与五维 AI 个股研判均可直接使用公开多源容灾行情通道，零积分即可完整体验。',
        },
        {
          q: 'macOS 首次启动提示“已损坏”或“无法验证开发者”怎么处理？',
          a: '这是 macOS Gatekeeper 对未签名开源软件的默认拦截。将 Floe 拖入 /Applications 后，打开系统「终端」粘贴并运行一次 xattr -cr /Applications/Floe.app 清除隔离属性，之后即可正常双击启动。',
        },
        {
          q: 'AI 研判必须要有高配显卡吗？支持哪些大模型？',
          a: '不需要显卡。你可以直接接入 DeepSeek、SiliconFlow、通义千问、Moonshot 或任意 OpenAI 兼容 API，按量计费成本极低，设置页内置两步连通测试；如果你偏好 100% 离线隐私，也可以一键切换到本地 Ollama。',
        },
      ],
    },
    footer: {
      tagline: '开源免费、本地隐私优先的 A 股趋势选股与五维 AI 量化桌面工作台。',
      links: {
        repo: 'GitHub 仓库',
        releases: '版本发布',
        issues: '问题反馈',
        email: '联系作者',
      },
      license: 'MIT License · 开源自由使用',
      disclaimerTitle: '风险提示与免责声明',
      disclaimerBody:
        'Floe 仅为开源个人量化研究与技术辅助工具。软件内展示与生成的所有行情数据、选股筛查结果、策略回测绩效、FIFO 盈亏统计及 AI 研判报告均不构成任何形式的证券投资建议、收益承诺或交易邀约。证券市场存在波动风险，请结合自身风险承受能力独立审慎决策。',
    },
    lightbox: {
      close: '关闭预览',
      prev: '上一张',
      next: '下一张',
      videoCaption: 'Floe 实机全流程工作台导览',
    },
  },
  en: {
    nav: {
      workflow: 'Workflow',
      ai: '5D AI',
      gallery: 'Gallery',
      download: 'Download',
      faq: 'FAQ',
      github: 'GitHub',
      downloadCta: 'Download Free',
      switchThemeDark: 'Switch to Dark Mode',
      switchThemeLight: 'Switch to Light Mode',
      switchLang: '中文',
      penguinTooltipBull: 'Market feels constructive — penguin is scouting entry signals',
      penguinTooltipBear: 'Pullback ahead — penguin is resting its eyes to avoid noise',
      penguinToggleHint: 'Click to toggle penguin mood',
    },
    hero: {
      kickerParts: ['Open Source', 'Local-First Privacy', 'China A-Share Screener & AI Quantitative Workbench'],
      headline: 'Disciplined A-Share Screening & Conflict-Aware AI Workbench',
      subcopy:
        'All-market 5,000+ daily scanning, 5-dimensional fundamental & flow cross-verification, two-layer conflict-aware AI reasoning, and 3-decimal FIFO trading ledger — all running privately on your own desktop.',
      primaryCtaPrefix: 'Download',
      secondaryCta: 'View Source on GitHub',
      moodBullLabel: 'Bullish Scout',
      moodBearLabel: 'Bearish Rest',
      moodHint: 'Click the penguin to switch Bull / Bear easter egg & tab favicon',
      stats: [
        { value: '5,000+', label: 'A-Share Daily Universe Scan' },
        { value: '5D', label: 'Cross-Verified Factor Matrix' },
        { value: '0.001', label: 'FIFO Ledger Precision (ETF/CB)' },
        { value: '343', label: 'Automated Regression Tests' },
      ],
      videoTitle: 'Floe Live Workflow Walkthrough',
      videoExpand: 'Expand Fullscreen',
      videoFallbackNote: 'Click to inspect high-resolution walkthrough preview',
      qualitySdBadge: '720p Fast',
      qualityHdBadge: '2.5K QHD',
      switchToHd: 'Switch to 2.5K HD',
      switchToSd: 'Back to 720p Fast',
      switchingToHd: 'Loading 2.5K HD...',
      switchingToSd: 'Switching to 720p...',
    },
    pipeline: {
      kicker: 'Three-Step Quant Pipeline',
      heading: 'From Full-Market Scan to Trade-by-Trade Discipline',
      subheading:
        'Screening, watchlist monitoring, and strategy backtesting operate as a tightly coupled loop anchored to verified single-day snapshots.',
      steps: [
        {
          num: '01',
          title: 'Market Screener',
          subtitle: 'Single frozen trade-day snapshot, strictly same-day entries',
          description:
            'Scans 5,000+ A-share symbols via Tushare, freezes one verified trade-day cutoff across the entire batch, automatically filters out stale carry-over entries and BSE tickers, and archives each day for post-market review.',
          highlights: [
            'Batch-locked single trading-day snapshot prevents cross-day data drift',
            'Surfaces strictly fresh same-day entry triggers without legacy clutter',
            'Automatic daily history archive for transparent forward validation',
          ],
          screenshotIndex: 0,
        },
        {
          num: '02',
          title: 'Watchlist Pool',
          subtitle: 'Live synced backtest signals with one-click tool handoff',
          description:
            'Curate your core universe with auto-synced verified strategy badges (Entry / Hold / Watch), inline renaming, and single-row jumps straight into K-line charts, 5D AI analysis, or FIFO trade logging.',
          highlights: [
            'A-share semantic signals: Red Entry · Blue In-Trend Hold · Slate Watch',
            'Inline ticker renaming and signal-state filtering with crisp density',
            'One-click launch to K-line charts, Quick/Full AI, and FIFO ledger',
          ],
          screenshotIndex: 1,
        },
        {
          num: '03',
          title: 'Backtest & Monitor',
          subtitle: 'MA5 > MA20 + 3-day exit cooldown with local hit-rate tracking',
          description:
            'Defaults to a responsive simplified trend engine (MA5 > MA20) with one-click toggle to strict 4-MA alignment and a 3-trading-day exit cooldown to curb whipsaws, paired with a local screening track record and K-line equity chart.',
          highlights: [
            'Switch between responsive MA5 > MA20 and strict 4-MA bull alignment',
            'Built-in 3-trading-day exit cooldown suppresses choppy re-entry noise',
            'Local screening return/win-rate tracker + K-line buy/sell equity curve',
          ],
          screenshotIndex: 2,
          altScreenshotIndex: 3,
          viewTabs: ['Backtest & Monitor Deck', 'K-Line Signals & Equity Curve'],
        },
      ],
      zoomHint: 'Click screenshot to inspect 2x Retina detail',
      signalBadges: {
        entry: 'Entry',
        hold: 'Hold',
        watch: 'Watch / Cooldown',
      },
    },
    aiEngine: {
      kicker: '5-Dimensional Matrix · 2-Layer Reasoning',
      heading: 'Surface Conflicts First, Then Commit to an Executable Plan',
      subheading:
        'No fence-sitting generic summaries. Floe feeds structured 5-dimension evidence through two distinct LLM roles so contradictions and invalidation thresholds come first.',
      matrixTitle: '5-Dimension Weighted Evaluation',
      matrixTotal: 'Total Weight 100%',
      matrixHint: 'Select any dimension to inspect its core verification thesis',
      layersTitle: 'Two-Layer Conflict-Aware Architecture',
      layer1: {
        tag: 'Layer 1 · Risk Manager',
        title: 'Contradiction & Invalidation Audit',
        body: 'Explicitly surfaces conflicting signals across technicals, cash-flow quality, valuation flows, shareholders, and analyst consensus — calling out concrete price or metric invalidation thresholds.',
      },
      bridgeNote: 'Injects live quotes + your actual FIFO cost basis & unrealized P&L',
      layer2: {
        tag: 'Layer 2 · Trading Coach',
        title: 'Executable Scenario Price Tree',
        body: 'Synthesizes Layer 1 risks with your real holding cost to generate conditional "If price holds X… / If it breaks Y…" action branches built for disciplined execution.',
      },
      enginesTitle: 'Dual Engine: Cloud API + Local Ollama',
      cloudEngine: {
        title: 'DeepSeek / OpenAI-Compatible API',
        desc: 'Zero GPU required. Native support for DeepSeek, SiliconFlow, Qwen, Moonshot, or any OpenAI-compatible endpoint with 2-step live verification and model discovery.',
      },
      localEngine: {
        title: 'Local Ollama Privacy Mode',
        desc: 'Switch to localhost:11434 in one click so market snapshots, financials, and your exact portfolio cost basis never leave your machine.',
      },
      screenshotCaption: 'Click to view 2x Retina screenshot of the 5D Two-Layer AI Research Hub',
    },
    gallery: {
      kicker: 'Real Workbench Details',
      heading: 'Engineered for Daily Trading Hygiene, Not Slideware',
      subheading:
        'From sub-cent FIFO lot accounting to localhost-only privacy diagnostics, every workflow detail is built for real desk use.',
      viewAllBtn: 'Browse All 8 Retina Screenshots',
      cards: [
        {
          id: 'fifo',
          screenshotIndex: 5,
          label: '3-Decimal FIFO Ledger',
          metric: '0.001 Precision',
          title: 'Lot-by-Lot FIFO Accounting Built for ETFs & Convertible Bonds',
          desc: 'Eliminate two-decimal rounding drift. Record executions down to 0.001 precision, pair sells against buys strictly in FIFO order for realized & unrealized P&L, and feed live cost basis directly to the AI Trading Coach.',
          points: [
            '0.001 price precision for ETFs, convertible bonds, and low-priced shares',
            'Strict chronological FIFO lot pairing for realized and open P&L',
            'Automatically informs Layer 2 AI scenario planning with your real cost',
          ],
        },
        {
          id: 'privacy',
          screenshotIndex: 6,
          label: 'Zero Telemetry · Diagnostics',
          metric: '127.0.0.1:3130',
          title: 'Strict Localhost Isolation, Multi-Source Failover & ZIP Backups',
          desc: 'Binds exclusively to loopback 127.0.0.1:3130 with zero telemetry, zero invasive OS permissions, 35-capability data failover, primary/backup Tushare tokens, and one-click .zip archive backup & restore.',
          points: [
            'Localhost-only daemon with zero cloud tracking or key upload',
            'Primary/backup Tushare token failover & automatic proxy bypass shield',
            'One-click .zip backup and restore for watchlists, ledger, and settings',
          ],
        },
        {
          id: 'native',
          screenshotIndex: 7,
          label: 'Bilingual · Dual Theme · Native Shell',
          metric: 'pywebview Native',
          title: 'Lightweight Native Desktop Shell & Full English AI Reports',
          desc: 'Packaged with native OS WebView (pywebview) instead of bloated Chromium, complete with a macOS menubar penguin and desktop job alerts. Switching to English also generates native English AI investment memos.',
          points: [
            'Fast native desktop wrapper across macOS, Windows, and Linux',
            'Global single-task lock protection & OS completion notifications',
            'Seamless Chinese / English UI and native bilingual AI research output',
          ],
        },
      ],
    },
    install: {
      kicker: 'Ready Out of the Box',
      heading: 'Up and Running in Under a Minute',
      subheading:
        'Automatically synced with the latest GitHub Releases build — zero manual Python configuration needed for desktop installers.',
      latestLabel: 'Latest Release',
      releasedLabel: 'Published',
      releaseNotes: 'Release Notes',
      detectedBadge: 'Recommended for your OS',
      downloadBtn: 'Download',
      fallbackHint: 'Showing built-in stable links; click to download directly from GitHub Releases.',
      tabs: [
        { id: 'installer', label: 'Desktop Installer (Recommended)' },
        { id: 'homebrew', label: 'Homebrew (macOS)' },
        { id: 'npm', label: 'npm Global CLI' },
        { id: 'source', label: 'Run from Source' },
      ],
      platforms: {
        'macos-arm64': {
          title: 'macOS (Apple Silicon)',
          arch: 'M1 / M2 / M3 / M4 · .dmg',
          note: 'Drag into Applications — native ARM64 build',
        },
        'macos-x64': {
          title: 'macOS (Intel)',
          arch: 'x86_64 · .dmg',
          note: 'Built for Intel-based Mac computers',
        },
        windows: {
          title: 'Windows 10 / 11',
          arch: 'x64 Portable · .zip',
          note: 'Extract and launch Floe.exe directly — no setup wizard',
        },
        linux: {
          title: 'Linux Desktop',
          arch: 'x86_64 · .AppImage',
          note: 'Make executable and run: chmod +x Floe-*.AppImage',
        },
      },
      gatekeeperTitle: 'macOS Gatekeeper warning on first launch?',
      gatekeeperDesc:
        'Because Floe is a free open-source release without paid Apple enterprise notarization, run this command once after dragging Floe.app into Applications:',
      homebrewDesc: 'Recommended for macOS developers via Homebrew Cask. Upgrade anytime with brew upgrade --cask floe.',
      npmDesc: 'Cross-platform CLI for Node.js >= 18 users with native desktop launch, web-only mode, and environment doctor.',
      sourceDesc: 'For quant researchers customizing strategy parameters or contributing code (requires Python 3.9–3.12).',
      copy: 'Copy',
      copied: 'Copied',
    },
    faq: {
      kicker: 'FAQ & Privacy Commitment',
      heading: 'Common Questions Before You Install',
      items: [
        {
          q: 'Do I need Python experience or manual environment setup?',
          a: 'No. Desktop installers (.dmg / .zip / .AppImage), Homebrew, and the npm global package bundle or manage everything automatically so you can launch right away.',
        },
        {
          q: 'Are my watchlist, trading ledger, or API keys ever uploaded?',
          a: 'Never. All personal holdings, FIFO trades, research archives, and API tokens stay strictly inside your local user data directory (e.g., ~/Library/Application Support/Floe). The local service binds exclusively to 127.0.0.1 with zero telemetry.',
        },
        {
          q: 'What Tushare points are required, and what works without them?',
          a: 'Only Step 01 (All-Market 5,000+ Daily Screener) requires a Tushare Pro account with 120 points. Watchlist backtesting, K-line buy/sell charts, the 3-decimal FIFO ledger, and 5D AI stock research all work out-of-the-box via public multi-source data feeds with zero Tushare points.',
        },
        {
          q: 'Why does macOS say the developer cannot be verified on first open?',
          a: 'macOS Gatekeeper flags unsigned open-source apps by default. After moving Floe.app into /Applications, run xattr -cr /Applications/Floe.app once in Terminal to clear the quarantine attribute.',
        },
        {
          q: 'Do I need a dedicated GPU for the 5D AI Research Hub?',
          a: 'Not at all. Connect DeepSeek, SiliconFlow, Qwen, Moonshot, or any OpenAI-compatible API with built-in 2-step live verification, or switch seamlessly to local Ollama if you prefer 100% offline inference.',
        },
      ],
    },
    footer: {
      tagline: 'Open-source, local-first China A-Share trend screener and 5-dimensional AI quantitative workbench.',
      links: {
        repo: 'GitHub Repository',
        releases: 'Releases',
        issues: 'Issues',
        email: 'Contact Author',
      },
      license: 'MIT License · Free & Open Source',
      disclaimerTitle: 'Risk Disclosure & Disclaimer',
      disclaimerBody:
        'Floe is an open-source personal quantitative research and technical analysis tool. All market data, screening outputs, backtest metrics, FIFO calculations, and AI-generated research reports provided by the software do not constitute financial advice, investment recommendations, or performance guarantees. Equity markets carry risk; make every investment decision independently.',
    },
    lightbox: {
      close: 'Close Preview',
      prev: 'Previous',
      next: 'Next',
      videoCaption: 'Floe Live Workflow Walkthrough',
    },
  },
} as const;
