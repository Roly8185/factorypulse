# FactoryPulse

Inventory and production dashboard for small manufacturing plants, built with React. It turns movement records (from a form or an Excel file) into live KPIs, charts and low-stock alerts.

**Live demo:** [https://factorypulse-demo.netlify.app/](https://factorypulse-demo.netlify.app/)

> All data in this repository is fictional demo data.

## What it does

- **KPI summary** with total stock, production and consumption.
- **Charts** for material consumption and production over time.
- **Inventory table** with low-stock alerts.
- **Movements table** with every entry and exit.
- **Manual entry form** to record a movement in seconds.
- **Excel upload**: load a spreadsheet of movements; invalid rows (unknown codes, missing quantities) are flagged instead of breaking the app.
- **Saved in the browser** (localStorage), so data stays between visits.
- Works on desktop and mobile.

## Tech stack

React, Recharts for charts, SheetJS for reading Excel files, deployed on Netlify.

## Run it locally

You need [Node.js](https://nodejs.org/) installed.

```
git clone https://github.com/Roly8185/factorypulse.git
cd factorypulse
npm install
npm start
```

The app opens at http://localhost:3000.

## Try the Excel upload

The file `prueba-movimientos.xlsx` is a small sample with the expected format and a few intentional errors to show how validation works. Columns: `codigo`, `fecha`, `tipo` (entrada or salida) and `cantidad`.

## Roadmap

A version 2 with a FastAPI backend and a SQL database is planned.

## Author

Rolando Valencia, production manager and web developer. Available for freelance work on Upwork.