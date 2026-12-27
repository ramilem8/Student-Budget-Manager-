// ============================================================
// SHARED CALCULATION AND FORMATTING HELPERS
// The data itself lives in database.js; data commands live in
// data-operations.js. This file only reads through loadData()
// and keeps no copy of its own.
// ============================================================

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

// Return transactions for a given month ("2026-12") or year ("2026").
// The date field is "YYYY-MM-DD"; prefix comparison is sufficient.
function getTransactionsForPeriod(period, data) {
  const source = data || loadData();
  return source.transactions.filter(function (transaction) {
    return transaction.date.startsWith(period + "-");
  });
}

// Keep only transactions of the given type ("income" or "expense").
function filterTransactionsByType(transactions, type) {
  return transactions.filter(function (transaction) {
    return transaction.type === type;
  });
}

// Round to cents to avoid floating-point errors like 0.1 + 0.2 = 0.30000000000000004.
function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

// Sum all transaction amounts in a list.
function sumTransactionAmounts(transactions) {
  const total = transactions.reduce(function (sum, transaction) {
    return sum + transaction.amount;
  }, 0);
  return roundMoney(total);
}

// Calculate income, expenses, and balance for a transaction list.
function calculateTotals(transactions) {
  const income = sumTransactionAmounts(filterTransactionsByType(transactions, "income"));
  const expenses = sumTransactionAmounts(filterTransactionsByType(transactions, "expense"));
  return { income: income, expenses: expenses, balance: roundMoney(income - expenses) };
}

// Return expense category breakdown sorted largest to smallest:
// [{ name, total, percent }, ...]
function getExpenseCategoriesSummary(transactions) {
  const expenses = filterTransactionsByType(transactions, "expense");
  const grandTotal = sumTransactionAmounts(expenses);
  const categoryNames = [...new Set(expenses.map(function (expense) { return expense.category; }))];

  return categoryNames
    .map(function (name) {
      const total = sumTransactionAmounts(expenses.filter(function (expense) {
        return expense.category === name;
      }));
      return { name: name, total: total, percent: grandTotal === 0 ? 0 : total / grandTotal * 100 };
    })
    .sort(function (a, b) { return b.total - a.total; });
}

const currencyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

// Format a number as US dollars: 1234.5 -> "$1,234.50".
function formatMoney(value) {
  return currencyFormatter.format(value);
}

// Format a number as a percentage with one decimal: 45.5 -> "45.5%".
function formatPercent(value) {
  return value.toFixed(1) + "%";
}

// Convert "2026-12" to "December 2026".
function formatMonthLabel(monthKey) {
  const year = Number(monthKey.slice(0, 4));
  const month = Number(monthKey.slice(5, 7));
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

// Convert "2026-12-07" to "Dec 7, 2026" using a local date to avoid timezone shifts.
function formatShortDate(dateText) {
  const year = Number(dateText.slice(0, 4));
  const month = Number(dateText.slice(5, 7));
  const day = Number(dateText.slice(8, 10));
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });
}

// Set the text content of an element by its ID.
function setElementText(elementId, text) {
  document.getElementById(elementId).textContent = text;
}

// Create an element in one line: createElement("p", "muted", "Hello").
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}