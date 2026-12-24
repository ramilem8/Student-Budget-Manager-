
// Format of the data:
//   appData.transactions = [{ id, type, amount, category, date, description }, ...]
//       type is "income" or "expense", amount is a number, date is "YYYY-MM-DD"
//   appData.budgets = { "2026-12": 900, ... }

const STORAGE_KEY = "studentBudgetManager";

const CATEGORIES = {
  income: ["Scholarship", "Family Support", "Part-time Job", "Other income"],
  expense: ["Food", "Transportation", "Education", "Entertainment", "Housing", "Health", "Other expense"]
};

let appData = loadData();

// ---------- localStorage ----------

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.transactions) && saved.budgets) {
      return saved;
    }
  } catch (error) {
    console.error("Saved data could not be read:", error);
  }
  return createSampleData();
}

// Call this after EVERY change to appData: it saves the data and redraws all pages.
function saveData() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
  } catch (error) {
    alert("Your changes could not be saved in this browser.");
  }
  renderApp(); // defined in app.js
}

// ---------- Calculations ----------

// period can be a month ("2026-12") or a year ("2026"), because dates look like "2026-12-07".
function getTransactions(period) {
  return appData.transactions.filter(function (transaction) {
    return transaction.date.startsWith(period + "-");
  });
}

function filterByType(transactions, type) {
  return transactions.filter(function (transaction) {
    return transaction.type === type;
  });
}

// Rounding to cents avoids results such as 0.1 + 0.2 = 0.30000000000000004.
function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

function sumAmounts(transactions) {
  const total = transactions.reduce(function (sum, transaction) {
    return sum + transaction.amount;
  }, 0);
  return roundMoney(total);
}

function getTotals(transactions) {
  const income = sumAmounts(filterByType(transactions, "income"));
  const expenses = sumAmounts(filterByType(transactions, "expense"));
  return { income: income, expenses: expenses, balance: roundMoney(income - expenses) };
}

// Returns [{ name, total, percent }, ...] for expenses, from the largest to the smallest.
function getExpenseCategories(transactions) {
  const expenses = filterByType(transactions, "expense");
  const grandTotal = sumAmounts(expenses);
  const names = [...new Set(expenses.map(function (expense) { return expense.category; }))];

  return names
    .map(function (name) {
      const total = sumAmounts(expenses.filter(function (expense) {
        return expense.category === name;
      }));
      return { name: name, total: total, percent: total / grandTotal * 100 };
    })
    .sort(function (a, b) { return b.total - a.total; });
}

// ---------- Small helpers ----------

const moneyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function formatMoney(value) {
  return moneyFormatter.format(value); // 1234.5 -> "$1,234.50"
}

function formatPercent(value) {
  return value.toFixed(1) + "%";
}

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

// Creates an element in one line: createElement("p", "muted", "Hello")

function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}