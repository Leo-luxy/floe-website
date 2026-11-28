# Floe Official Website & Showcase Assets

Official landing page repository and static media assets for **[Floe](https://github.com/Leo-luxy/Floe)** — a cross-platform China A-Share trend screener, strategy backtester, and multi-dimensional AI investment research workbench.

## Repository Structure

```text
floe-website/
├── docs/
│   ├── BRAND_AND_COPY.md      # Bilingual product copy, feature matrix, install commands, FAQ & disclaimers
│   └── AI_STUDIO_PROMPT.md    # Ready-to-use prompt for Google AI Studio Build mode
└── public/
    ├── icons/                 # Brand penguin icons (bull/bear variants, favicons, macOS menubar icons)
    ├── screenshots/           # 2x Retina WebP UI screenshots (1680×945 @2x) + K-line equity chart
    └── media/
        ├── floe-product-tour.mp4   # 2.5K QHD (2560×1440, 30fps) muted product walkthrough video
        └── floe-tour-poster.webp   # 2.5K QHD video poster thumbnail
```

## Asset Mapping (for Frontend Build)

All files under `public/` are served from the site root `/` in Vite / Cloudflare Pages builds:

| Purpose | Public URL Path |
|---|---|
| Bullish Icon (Default) | `/icons/floe_icon_bull.png` |
| Bearish Icon (Easter Egg) | `/icons/floe_icon_bear.png` |
| Favicon | `/icons/favicon_bull.png` |
| Product Tour Video (2.5K QHD H.264) | `/media/floe-product-tour.mp4` |
| Video Poster | `/media/floe-tour-poster.webp` |
| 01 Market Screener | `/screenshots/01_market_screener.webp` |
| 02 Watchlist Pool | `/screenshots/02_watchlist_pool.webp` |
| 03 Strategy Backtest & Monitor | `/screenshots/03_strategy_backtest.webp` |
| 04 5D Two-Layer AI Research Hub | `/screenshots/04_ai_research_hub.webp` |
| 05 3-Decimal FIFO Trading Ledger | `/screenshots/05_trading_ledger_fifo.webp` |
| 06 Settings & Dual Penguin Icons | `/screenshots/06_settings_and_icons.webp` |
| 07 Dark Mode + English UI | `/screenshots/07_dark_en_workbench.webp` |
| 08 Strategy Backtest K-Line Chart | `/screenshots/08_backtest_kline_chart.webp` |

## Deployment (Cloudflare Pages)

Connect this GitHub repository to **Cloudflare Pages**:

- **Framework preset**: `Vite`
- **Production branch**: `main`
- **Build command**: `npm run build`
- **Build output directory**: `dist`
- **Environment variable**: `NODE_VERSION=20`

## License

MIT License — matching the main [Floe](https://github.com/Leo-luxy/Floe) project.
