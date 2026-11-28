# Google AI Studio 建站 Prompt（直接复制使用）

打开 Google AI Studio → 选择 **Build** 模式，将下方完整 Prompt 粘贴进去，即可生成与本仓库 `public/` 素材路径无缝对齐的 Floe 官网前端代码。

---

```text
请为开源桌面量化软件 **Floe（原 GP_ANA）** 构建一个极具质感、现代、精致的纯静态官方产品官网。
技术栈请严格使用：**React + TypeScript + Vite + Tailwind CSS + Lucide React Icons**。

### 一、强约束（务必遵守，否则会导致后续部署失败）
1. **纯静态前端项目**：不要引入 `@google/genai`、不要调用 Gemini API、不要配置或读取任何 `GEMINI_API_KEY` 或服务端环境变量。
2. **不要使用外部 `importmap` / `esm.sh` / `aistudiocdn.com`**：所有依赖必须通过标准 `package.json` + Vite 打包。
3. **严格使用以下本仓库已准备好的本地静态资源路径（位于 `public/` 下）**：
   - 品牌图标（红涨瞭望款 / 绿跌闭眼款）：
     - `/icons/floe_icon_bull.png`
     - `/icons/floe_icon_bear.png`
     - `/icons/favicon_bull.png`
   - 2.5K QHD（2560×1440）产品导览视频与封面图：
     - `/media/floe-product-tour.mp4`
     - `/media/floe-tour-poster.webp`
   - 8 张 2x Retina 实机截图：
     - `/screenshots/01_market_screener.webp`（01 市场选股筛查台）
     - `/screenshots/02_watchlist_pool.webp`（02 关注股票池指挥台）
     - `/screenshots/03_strategy_backtest.webp`（03 策略回测与实时监控）
     - `/screenshots/04_ai_research_hub.webp`（五维两层 AI 深度研判中心）
     - `/screenshots/05_trading_ledger_fifo.webp`（三位小数 FIFO 买卖台账）
     - `/screenshots/06_settings_and_icons.webp`（系统设置 · 双图标 · 环境体检）
     - `/screenshots/07_dark_en_workbench.webp`（深色模式 + English 工作台）
     - `/screenshots/08_backtest_kline_chart.webp`（策略回测 K 线买卖点与资金曲线图）

### 二、视觉风格与品牌气质
- **风格定位**：克制、专业、冷峻而富有温度的现代金融科技（Fintech / Quantitative Workbench）设计，兼顾 Linear / Raycast 的干净排版与冰川（Floe）意象。
- **双主题切换**：支持页面右上角一键切换 **浅色冰川模式（Light）** 与 **深色看盘模式（Dark）**，以及 **简体中文 / English** 完整双语切换（默认简体中文，自动记住用户选择）。
- **金融语义色**：严格符合 A 股惯例——红涨 / 可入场（`#dc2626` / `#f87171`）、绿跌（`#15803d` / `#4ade80`）、持有蓝（`#2563eb` / `#60a5fa`）。
- **品牌趣味彩蛋（必做）**：在导航栏或 Hero 区域，为 Floe 小企鹅图标做一个可点击切换开关：点击可以在 **「📈 红涨瞭望款」(`/icons/floe_icon_bull.png`)** 与 **「📉 绿跌闭眼款」(`/icons/floe_icon_bear.png`)** 之间切换，并弹出有趣的小气泡提示（如“今日市场偏暖，小企鹅正在瞭望信号” / “市场回调，小企鹅先闭眼避风头”），同时动态更新网页 `<link rel="icon">`！

### 三、页面结构规划（流畅单页结构，带顶部锚点导航）
1. **顶部悬浮导航栏（Navbar）**
   - 左侧：Floe 企鹅图标 + `Floe` Logo + 最新版本胶囊徽章（如 `v2.1.0`）
   - 中间锚点：核心工作流 · 五维 AI · 实机画廊 · 下载安装 · FAQ
   - 右侧：GitHub Star 链接按钮（`https://github.com/Leo-luxy/Floe`）、中/英切换按钮、浅/深色切换按钮、主 CTA「免费下载」

2. **首屏 Hero + 1080p 产品导览视频区**
   - 副标题徽章：`开源免费 · 本地隐私 · 适合中国宝宝体质的 A 股选股与 AI 量化工作台`
   - 大标题：`用量化纪律管住手，让每次买卖有据可依`（English: *Disciplined A-Share Screening & Conflict-Aware AI Workbench*）
   - 简明副文案：全市场 5000+ 日线扫描、五维财务与资金交叉核验、两层 AI 冲突决策、三位小数 FIFO 实盘台账——一切运行在你自己的电脑上。
   - 两个 CTA 按钮：
     - 主按钮：立即下载（自动识别访客系统 macOS / Windows / Linux 并高亮对应安装方式，滚动至下载区或触发直链）
     - 次按钮：在 GitHub 查看源码（`https://github.com/Leo-luxy/Floe`）
   - 核心亮点数据条：`5000+ A 股扫描` · `5 维交叉核验` · `0.001 元 FIFO 精度` · `343 项回归测试`
   - **Hero 视觉焦点**：精致的 macOS 风格展示容器内嵌 `<video>` 播放器，加载 `/media/floe-product-tour.mp4`（`poster="/media/floe-tour-poster.webp"`，`autoplay`、`muted`、`loop`、`playsInline`、`controls`），并支持点击放大灯箱观看。

3. **Section 1：三步量化闭环工作流（Interactive Pipeline Showcase）**
   - 用可点击切换的 3 张交互式步骤卡展示主线流水线：
     - `01 市场选股`：整批冻结唯一交易日快照、严格过滤当日新入场信号、自动留存每日复盘历史 → 配图 `/screenshots/01_market_screener.webp`
     - `02 关注股票池`：同步回测信号徽章（可入场 / 持有 / 观望）、行内改名、一键跳转图表/AI/记账 → 配图 `/screenshots/02_watchlist_pool.webp`
     - `03 策略回测与监控`：默认简化版 `MA5 > MA20` + 3 日冷却期、本机历次选股表现追踪与 K 线买卖点图表 → 配图 `/screenshots/03_strategy_backtest.webp` 与 `/screenshots/08_backtest_kline_chart.webp`

4. **Section 2：五维量化评估 + 两层 AI 冲突决策（5D + 2-Layer AI）**
   - 左侧做一张清晰的 **五维权重可视化图/结构卡片**：
     - 📈 技术趋势 `40%` · 💰 财务质量 `25%` · 🌡️ 情绪估值 `15%` · 🏢 股东结构 `10%` · 📰 研报观点 `10%`
   - 右侧展示两层推理流程图：
     - Layer 1（风险经理）：专门提炼五维矛盾点与失效阈值，拒绝和稀泥摘要
     - Layer 2（交易教练）：结合 FIFO 真实持仓均价，输出可执行情景价格树
   - 底部/右侧配图 `/screenshots/04_ai_research_hub.webp`，并标注支持 **DeepSeek / OpenAI 兼容 API（两步实时连通校验）** 与 **本地 Ollama** 双模驱动。

5. **Section 3：实机功能与细节画廊（Bento Grid + 大图灯箱预览）**
   - 突出展示另外三大特色卡片（点击图片支持高清灯箱放大浏览）：
     - **三位小数（0.001 元）FIFO 实盘台账**：适配 ETF 与可转债，逐手配对算清已实现与浮动盈亏（`/screenshots/05_trading_ledger_fifo.webp`）
     - **零隐私采集 · 全项安全体检**：仅监听 `127.0.0.1:3130`、免隐私权限、主备 Tushare Token 与一键 ZIP 备份（`/screenshots/06_settings_and_icons.webp`）
     - **中英双语 + 深浅主题 + 原生桌面壳**：`pywebview` 轻量窗口、macOS 菜单栏小企鹅、切换英文连带输出专业英文 AI 研报（`/screenshots/07_dark_en_workbench.webp`）

6. **Section 4：开箱即用 · 四种安装方式（动态对接 GitHub Releases API）**
   - 组件挂载时异步请求 `https://api.github.com/repos/Leo-luxy/Floe/releases/latest`（带 5 秒超时与 `v2.1.0` 静态兜底数据）：
     - 展示当前最新版本号、发布日期、更新摘要链接，以及匹配的各平台安装包卡片（macOS Apple Silicon `.dmg` / macOS Intel `.dmg` / Windows `.zip` / Linux `.AppImage`）；
     - 保留完整 Tab 切换：**桌面安装包（零依赖推荐）** | **Homebrew (macOS)** | **npm 全局 CLI** | **源码运行**，每个代码块附带「一键复制」按钮与复制成功反馈。
     - 对 macOS 提示首次打开如遇 Gatekeeper 提示可运行：`xattr -cr /Applications/Floe.app`。

7. **Section 5：常见问题（FAQ 手风琴）与安全隐私承诺**
   - 包含至少 4 个高频问题解答（零环境依赖门槛、本地数据与密钥隔离、Tushare 120 积分与多源容灾、macOS Gatekeeper 放行）。

8. **Footer（页脚）**
   - GitHub 仓库、Releases、Issues、作者联系邮箱（`luleo856@gmail.com`）、MIT License 标识。
   - **醒目免责声明**：Floe 仅为个人量化研究与技术辅助工具，软件内展示与生成的所有数据、回测结果及 AI 报告均不构成任何投资建议。

请确保所有排版在桌面端（1440px+）、平板和手机端都保持高可读性，图表与截图支持点击全屏灯箱查看，交互流畅克制，无花哨无用特效。
```
