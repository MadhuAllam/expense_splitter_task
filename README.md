# Expense Splitter (React + Express)

## Structure
```
expense-splitter-react/
├── backend/
│   ├── package.json
│   └── server.js              # Express API, in-memory storage
└── frontend/
    ├── package.json
    ├── vite.config.js
    ├── index.html
    └── src/
        ├── main.jsx
        ├── App.jsx
        ├── App.css
        ├── components/
        │   ├── ExpenseForm.jsx
        │   ├── ExpenseTable.jsx
        │   └── BalanceSummary.jsx
        └── services/
            └── api.js         # axios calls to backend
```

## How to run

### 1. Backend (Terminal 1)
```bash
cd backend
npm install
npm start
```
Runs at http://localhost:3001

### 2. Frontend (Terminal 2)
```bash
cd frontend
npm install
npm run dev
```
Runs at http://localhost:5173 — open this in your browser.

Backend must be running first (frontend calls it at localhost:3001).

## Already tested
- POST /expenses (valid + 400 on invalid input)
- GET /expenses, GET /expenses/:id (404 on missing)
- GET /balances (matches PDF example: Madhu +400, Rahul -200, Ravi -200)
- Frontend builds cleanly with `npm run build`

## Balance logic
share = amount / split_between.length. Payer credited full amount, each split
participant debited their share. `/balances` returns both:
- `net_balances`: raw balance per person
- `settlements`: simplified "X owes Y ₹amount" list (greedy debtor→creditor matching)
