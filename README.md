# KisanBudget — AI Farm Budget Planner

An AI-powered farm budget planner for Indian farmers (wheat, rice, sugarcane, cotton, maize).

## Files

```
farm-budget-planner/
├── index.html   — main app
├── style.css    — all styles
├── app.js       — logic, charts, AI chat
└── README.md    — this file
```

## How to run locally

### Option 1 — just open in browser (simplest)
Double-click `index.html`. Works for everything except the AI chat feature.

### Option 2 — local server (recommended, enables AI chat)
If you have Python installed:
```bash
cd farm-budget-planner
python3 -m http.server 3000
# then open http://localhost:3000
```

Or with Node.js:
```bash
npx serve .
```

## Enable AI advisor

1. Go to the **Settings** panel in the app
2. Paste your Anthropic API key (`sk-ant-...`)
3. Get a key at https://console.anthropic.com

Your key is stored only in your browser's localStorage — never sent anywhere except directly to Anthropic's API.

## Features

- **Dashboard** — budget overview, expense bars, donut + line charts
- **Expense tracker** — add/delete expenses with category, amount, note, date
- **AI advisor** — chat with Claude about your farm budget (needs API key)
- **Settings** — configure farm name, location, acres, budget, API key
- **Export CSV** — download your expense data
- **5 crops** — Rice, Wheat, Sugarcane, Cotton, Maize
- **Persistent storage** — all data saved in browser localStorage

## No internet needed (except AI chat + Google Fonts)
Charts use Chart.js loaded from CDN. Fonts load from Google Fonts.
For fully offline use, download Chart.js and host locally.
