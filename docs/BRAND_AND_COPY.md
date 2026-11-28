# Floe 官网品牌与双语文案真源（Brand & Copy Source）

本文档整理自 Floe（`v2.1.0`）正式产品规格，作为官网页面设计、文案排版与多语言翻译的唯一权威来源。

---

## 1. 品牌基础信息

| 字段 | 中文 (zh-CN) | English (en-US) |
|---|---|---|
| **产品名称** | Floe（原 GP_ANA） | Floe (formerly GP_ANA) |
| **核心 Slogan** | 适合中国宝宝体质的 A 股选股与 AI 量化工作台 | A-Share Screener & Multi-Dimensional AI Quantitative Workbench |
| **一句话介绍** | 用量化纪律管住手，把原本要翻十几个网页、看几十页财报才能拼出的判断，浓缩进一个干净顺手的桌面工作台。 | Combine systematic A-share trend discipline with 5-dimension AI conflict reasoning in one fast, privacy-first desktop workbench. |
| **当前兜底版本** | `v2.1.0` | `v2.1.0` |
| **开源协议** | MIT License | MIT License |
| **主仓库** | `https://github.com/Leo-luxy/Floe` | `https://github.com/Leo-luxy/Floe` |
| **Releases 页面** | `https://github.com/Leo-luxy/Floe/releases` | `https://github.com/Leo-luxy/Floe/releases` |
| **联系邮箱** | `luleo856@gmail.com` | `luleo856@gmail.com` |

---

## 2. 视觉与交互彩蛋

- **双态企鹅品牌图标**（页面右上角/Hero 区可点击交互切换，模拟软件内置设定）：
  - **📈 红涨昂首瞭望款**（默认）：`/icons/floe_icon_bull.png`
  - **📉 绿跌委屈闭眼款**：`/icons/floe_icon_bear.png`
- **A 股金融语义配色**：红涨（`#dc2626` / `#f87171`）、绿跌（`#15803d` / `#4ade80`）、持有蓝（`#2563eb` / `#60a5fa`），符合 A 股投资者看盘直觉。
- **冰川桌面美学**：深海石板蓝与冰川冷光渐变，支持浅色（Light）与深色看盘模式（Dark）一键切换。

---

## 3. 核心特性模块（4 大支柱）

### 支柱一：三步主线量化闭环（选股 → 关注池 → 回测监控）
- **01 · 市场选股**：基于 Tushare 全市场 5000+ 扫描，冻结整批唯一交易日快照，严格仅展示「当日新入场」标的（自动剔除早期入场存量副产物与北交所标的），每次批次按交易日归档留存便于复盘。
- **02 · 关注股票池**：沉淀核心自选标的，自动同步最新回测信号徽章（`可入场` / `持有` / `观望`），支持行内改名与一键跳转 K 线回测图、AI 研判和实盘记账。
- **03 · 策略回测与监控**：默认启用响应灵敏的简化版趋势策略（`MA5 > MA20`），支持一键切换严格四线多头与 3 个交易日离场冷却期；内置「本机历次选股表现追踪」实时统计累计收益与胜率。

### 支柱二：五维研判 + 两层 AI 冲突决策（先“吵架”，再下单）
- **五维加权体系**：
  | 维度 | 权重 | 核心回答的问题 |
  |---|---|---|
  | 📈 技术趋势 | 40% | 是否处于确认上升趋势？超买超卖与关键支撑/阻力位在哪？ |
  | 💰 财务质量 | 25% | 利润含金量（经营现金流）、ROE 与负债结构是否健康？ |
  | 🌡️ 情绪估值 | 15% | 主力资金净流入与 PE/PB 历史分位如何？ |
  | 🏢 股东结构 | 10% | 股东户数是否在集中？北向与机构在增持还是减仓？ |
  | 📰 研报观点 | 10% | 近一季度机构评级与一致预期盈利走势如何？ |
- **两层 LLM 推理**：
  - **第一层（风险经理）**：专门把五个维度中相互矛盾的信号拎出来做冲突检测，不写和稀泥式长文摘要。
  - **第二层（交易教练）**：注入你的真实 FIFO 持仓均价与浮盈亏，必须输出「如果……就……」的可执行情景价格树。

### 支柱三：云端 DeepSeek / OpenAI API + 本地 Ollama 双模驱动
- **零显卡门槛**：支持 DeepSeek、SiliconFlow、通义千问、Moonshot 或任意 OpenAI 兼容 API，设置页提供两步实时连通校验与模型拉取。
- **100% 本地隐私模式**：可一键切回本地 Ollama（`http://localhost:11434`），所有行情与分析数据均留存在用户设备本地。
- **多源容灾数据中心**：内置 35 项能力路由、超时护盾、自动代理绕过守护与主备 Tushare Token 无缝切换。

### 支柱四：三位小数（0.001 元）FIFO 实盘台账 & 跨平台桌面应用
- **分厘级精度**：支持 ETF、可转债与低价 A 股的 `0.001` 元成交价录入，按 FIFO 逐手配对计算已实现盈亏与持仓浮动盈亏。
- **轻量原生桌面壳**：基于 `pywebview` 原生系统 WebView 打包（macOS / Windows / Linux），无需内嵌臃肿 Chromium；支持全局单任务互斥保护、桌面完成通知、中英双语界面及英文研报自动生成、一键 `.zip` 备份恢复。

---

## 4. 四种安装与启动方式

### 方式 A：直接下载桌面安装包（零环境依赖 · 推荐）
动态从 GitHub Releases API 拉取最新标签与安装包链接（兜底版本 `v2.1.0`）：
- **macOS (Apple Silicon / Intel)**：`Floe-v{VER}-macos-arm64.dmg` / `Floe-v{VER}-macos-x64.dmg`
  - 首次打开若遇 Gatekeeper 提示，终端执行：`xattr -cr /Applications/Floe.app`
- **Windows 10 / 11 (x64)**：`Floe-v{VER}-windows-x64.zip`（解压运行 `Floe.exe`）
- **Linux (x64)**：`Floe-v{VER}-linux-x86_64.AppImage`（`chmod +x Floe-*.AppImage && ./Floe-*.AppImage`）

### 方式 B：Homebrew 一行安装（macOS）
```bash
brew tap Leo-luxy/tap
brew install --cask floe
```

### 方式 C：npm 全局命令行（跨平台，Node.js >= 18）
```bash
npm install -g @leo-luxy/floe
floe                # 启动原生桌面窗口
floe --web --port 3130
floe --doctor
```

### 方式 D：从源码运行（Python 3.9–3.12）
```bash
git clone https://github.com/Leo-luxy/Floe.git
cd Floe
pip install -r requirements.txt
python floe_app.py
```

---

## 5. GitHub Releases 动态版本接口规范

官网前端挂载时通过 `fetch` 请求公开 API，实现零维护自动同步最新安装包：

- **Endpoint**: `https://api.github.com/repos/Leo-luxy/Floe/releases/latest`
- **处理逻辑**：
  1. 提取 `tag_name`（如 `v2.1.0`）、`published_at`、`html_url` 与 `assets` 列表；
  2. 按文件名匹配 `macos-arm64.dmg`、`macos-x64.dmg`、`windows-x64.zip`、`linux-x86_64.AppImage` 展示文件体积（MB）与直链；
  3. 同步读取客户端操作系统/CPU 架构做默认推荐高亮；
  4. 若 API 请求因网络受限或触发速率限制，优雅回退至内置的 `v2.1.0` 静态链接与 `https://github.com/Leo-luxy/Floe/releases/latest`。

---

## 6. 常见问题（FAQ）与合规声明

- **Q1：需要自己配环境或懂编程吗？** 不需要，使用桌面安装包、Homebrew 或 npm 即可零 Python 环境开箱即用。
- **Q2：我的持仓、自选股和 API Key 安全吗？** 所有个人数据均隔离存储在本地用户数据目录（如 `~/Library/Application Support/Floe`）中，软件仅绑定 `127.0.0.1` 本地回环，不向任何第三方上传持仓或密钥。
- **Q3：市场选股需要什么权限？** 「01 市场选股」全市场日线筛选需注册 Tushare Pro 并达到 120 积分；关注池回测、K 线图与 AI 个股研判可直接使用公开行情通道，无需积分。
- **Q4：macOS 首次打开提示无法验证开发者？** 因免费开源软件未购买付费企业签名，执行一次 `xattr -cr /Applications/Floe.app` 即可正常使用。

> **免责声明 / Disclaimer**：Floe 仅为开源个人量化研究与辅助决策工具，软件展示及生成的选股结果、回测绩效、AI 研判内容均不构成任何证券投资建议。股市有风险，投资需谨慎。
