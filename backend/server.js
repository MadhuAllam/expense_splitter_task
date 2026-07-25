const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// ---- In-memory storage ----
let expenses = [];
let nextId = 1;

// ---- Helpers ----
function validateExpense(body) {
  const { amount, paid_by, split_between } = body;

  if (amount === undefined || amount === null || Number(amount) <= 0) {
    return 'amount is required and must be a positive number';
  }
  if (!paid_by || (typeof paid_by === 'string' && paid_by.trim() === '')) {
    return 'paid_by is required';
  }
  if (!Array.isArray(split_between) || split_between.length === 0) {
    return 'split_between is required and must be a non-empty array';
  }
  return null;
}

// ---- Routes ----

// Create expense
app.post('/expenses', (req, res) => {
  const error = validateExpense(req.body);
  if (error) {
    return res.status(400).json({ error });
  }

  const { description = '', amount, paid_by, split_between } = req.body;

  const expense = {
    id: nextId++,
    description,
    amount: Number(amount),
    paid_by,
    split_between,
  };

  expenses.push(expense);
  res.status(201).json(expense);
});

// Get all expenses
app.get('/expenses', (req, res) => {
  res.json(expenses);
});

// Get single expense
app.get('/expenses/:id', (req, res) => {
  const expense = expenses.find(e => e.id === Number(req.params.id));
  if (!expense) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  res.json(expense);
});

// Update expense
app.put('/expenses/:id', (req, res) => {
  const expense = expenses.find(e => e.id === Number(req.params.id));
  if (!expense) {
    return res.status(404).json({ error: 'Expense not found' });
  }

  const merged = { ...expense, ...req.body };
  const error = validateExpense(merged);
  if (error) {
    return res.status(400).json({ error });
  }

  expense.description = merged.description;
  expense.amount = Number(merged.amount);
  expense.paid_by = merged.paid_by;
  expense.split_between = merged.split_between;

  res.json(expense);
});

// Delete expense
app.delete('/expenses/:id', (req, res) => {
  const index = expenses.findIndex(e => e.id === Number(req.params.id));
  if (index === -1) {
    return res.status(404).json({ error: 'Expense not found' });
  }
  const [deleted] = expenses.splice(index, 1);
  res.json(deleted);
});

// Balances summary
app.get('/balances', (req, res) => {
  // net[person] = total paid - total owed share
  const net = {};

  const ensure = (name) => {
    if (!(name in net)) net[name] = 0;
  };

  expenses.forEach(exp => {
    const share = exp.amount / exp.split_between.length;

    ensure(exp.paid_by);
    net[exp.paid_by] += exp.amount;

    exp.split_between.forEach(person => {
      ensure(person);
      net[person] -= share;
    });
  });

  // Round to 2 decimals to avoid floating point noise
  Object.keys(net).forEach(p => {
    net[p] = Math.round(net[p] * 100) / 100;
  });

  // Simplify into "X owes Y" transactions
  const debtors = [];
  const creditors = [];

  Object.entries(net).forEach(([person, balance]) => {
    if (balance < -0.005) debtors.push({ person, amount: -balance });
    else if (balance > 0.005) creditors.push({ person, amount: balance });
  });

  const transactions = [];
  let i = 0, j = 0;

  while (i < debtors.length && j < creditors.length) {
    const debtor = debtors[i];
    const creditor = creditors[j];
    const amount = Math.min(debtor.amount, creditor.amount);

    transactions.push({
      from: debtor.person,
      to: creditor.person,
      amount: Math.round(amount * 100) / 100,
    });

    debtor.amount -= amount;
    creditor.amount -= amount;

    if (debtor.amount < 0.005) i++;
    if (creditor.amount < 0.005) j++;
  }

  res.json({
    net_balances: net,       // e.g. { Alice: 25.5, Bob: -25.5 }
    settlements: transactions // e.g. [{ from: "Bob", to: "Alice", amount: 25.5 }]
  });
});

app.listen(PORT, () => {
  console.log(`Expense Splitter backend running on http://localhost:${PORT}`);
});
