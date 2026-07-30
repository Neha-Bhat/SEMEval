# SemcoEval Dashboard

A React + Vite + Tailwind recreation of the SemcoEval admin UI, with four screens:

- **Datasets** — card grid of benchmark/test datasets, category filters, "Use" action
- **Models** — card grid of AI models, capability pills, metrics, Details/Test actions
- **Providers** — card grid of connected AI providers, masked API keys, Configure/Disconnect
- **Reports** — stat cards + charts (score trend, dataset mix, accuracy by model)

## Getting started

```bash
npm install
npm run dev
```

Then open the printed local URL (typically http://localhost:5173).

## Build for production

```bash
npm run build
npm run preview
```

## Project structure

```
semcoeval-dashboard/
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── src/
    ├── main.jsx              # React entry point
    ├── index.css             # Tailwind directives
    └── SemCoEvalDashboard.jsx # All pages + components
```

## Stack

- React 18 + Vite 5
- Tailwind CSS
- lucide-react (icons)
- recharts (charts on the Reports page)
