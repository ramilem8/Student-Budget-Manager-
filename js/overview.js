// ============================================================
// OVERVIEW SECTION
// Month summary, monthly budget, and expense breakdown.
// Changes are written to shared localStorage via updateData().
// ============================================================

const MAXIMUM_BUDGET = 1000000;

const budgetFormElement = document.getElementById("budgetForm");
const budgetInputElement = document.getElementById("budgetInput");
const removeBudgetButton = document.getElementById("removeBudgetBtn");

// Called by renderApp() in app.js.
function renderOverview() {
  const data = loadData();
  const transactions = getTransactionsForPeriod(selectedMonth, data);
  const totals = calculateTotals(transactions);

  renderMonthSummary(transactions, totals);
  renderBudget(totals.expenses, data.monthlyBudgets[selectedMonth]);
  renderExpenseBreakdown(transactions);
}

// ---------- Summary cards ----------

function renderMonthSummary(transactions, totals) {
  setElementText("monthBalance", formatMoney(totals.balance));
  setElementText("monthIncome", formatMoney(totals.income));
  setElementText("monthExpenses", formatMoney(totals.expenses));
  setElementText("monthIncomeCount", buildTransactionCountText(transactions, "income"));
  setElementText("monthExpenseCount", buildTransactionCountText(transactions, "expense"));
}

function buildTransactionCountText(transactions, type) {
  const count = filterTransactionsByType(transactions, type).length;
  return count + " " + type + (count === 1 ? " transaction" : " transactions");
}

// ---------- Monthly budget ----------

function renderBudget(spent, limit) {
  const hasLimit = limit > 0;
  const isOverBudget = hasLimit && spent > limit;
  const percent = hasLimit ? spent / limit * 100 : 0;

  setElementText("budgetSpent", formatMoney(spent));

  if (!hasLimit) {
    setElementText("budgetBadge", "Not set");
    setElementText("budgetRemaining", "Set a limit to start planning.");
    setElementText("budgetPercent", "0.0% used");
    setElementText("budgetLimit", "Limit: " + formatMoney(0));
  } else {
    const difference = formatMoney(Math.abs(limit - spent));
    setElementText("budgetBadge", isOverBudget ? "Over budget" : "On track");
    setElementText("budgetRemaining", difference + (isOverBudget ? " over budget" : " left to spend"));
    setElementText("budgetPercent", formatPercent(percent) + " used");
    setElementText("budgetLimit", "Limit: " + formatMoney(limit));
  }

  // The progress bar stops at 100% even if the limit is exceeded.
  const progressBar = document.getElementById("budgetBar");
  progressBar.style.width = Math.min(percent, 100) + "%";

  // Red warning only appears when the limit is exceeded.
  progressBar.classList.toggle("over", isOverBudget);
  document.getElementById("budgetBadge").classList.toggle("over", isOverBudget);
  document.getElementById("budgetRemaining").classList.toggle("over-text", isOverBudget);

  budgetInputElement.value = hasLimit ? limit.toFixed(2) : "";
  removeBudgetButton.hidden = !hasLimit;
  setElementText("budgetError", "");
}

budgetFormElement.addEventListener("submit", function (event) {
  event.preventDefault(); // prevent page reload
  const limit = Number(budgetInputElement.value);

  // Empty or non-numeric input becomes 0 and is rejected here.
  if (!(limit > 0 && limit <= MAXIMUM_BUDGET)) {
    setElementText("budgetError", "Enter an amount between $0.01 and $1,000,000.");
    return;
  }
  if (roundMoney(limit) !== limit) {
    setElementText("budgetError", "Use at most two decimal places.");
    return;
  }

  updateData(function (data) {
    data.monthlyBudgets[selectedMonth] = limit;
  });
  renderApp();
});

removeBudgetButton.addEventListener("click", function () {
  updateData(function (data) {
    delete data.monthlyBudgets[selectedMonth];
  });
  renderApp();
  budgetInputElement.focus(); // Remove button hides, move focus to input
});

// ---------- Expense breakdown ----------

function renderExpenseBreakdown(transactions) {
  const list = document.getElementById("breakdownList");
  const categories = getExpenseCategoriesSummary(transactions);
  list.replaceChildren();

  if (categories.length === 0) {
    list.append(createElement("p", "muted", "Your expense categories will appear here when you add a transaction."));
    return;
  }

  categories.forEach(function (category) {
    const values = createElement("span");
    values.append(
      createElement("strong", "", formatMoney(category.total)),
      " ",
      createElement("span", "small muted", formatPercent(category.percent))
    );

    const text = createElement("div", "split-row");
    text.append(createElement("span", "", category.name), values);

    const fill = createElement("div", "progress-fill");
    fill.style.width = category.percent + "%";
    const progress = createElement("div", "progress");
    progress.append(fill);

    const row = createElement("div", "breakdown-row");
    row.append(text, progress);
    list.append(row);
  });
}