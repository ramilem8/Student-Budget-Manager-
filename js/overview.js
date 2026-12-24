

const MAX_BUDGET = 1000000;

const budgetForm = document.getElementById("budgetForm");
const budgetInput = document.getElementById("budgetInput");
const removeBudgetBtn = document.getElementById("removeBudgetBtn");

// Redraws the whole page for the selected month. Called by renderApp() in app.js.
function renderOverview() {
  const transactions = getTransactions(selectedMonth);
  const totals = getTotals(transactions);

  renderMonthSummary(transactions, totals);
  renderBudget(totals.expenses);
  renderBreakdown(transactions);
}

// ---------- Summary cards ----------

function renderMonthSummary(transactions, totals) {
  setText("monthBalance", formatMoney(totals.balance));
  setText("monthIncome", formatMoney(totals.income));
  setText("monthExpenses", formatMoney(totals.expenses));
  setText("monthIncomeCount", countText(transactions, "income"));
  setText("monthExpenseCount", countText(transactions, "expense"));
}

function countText(transactions, type) {
  const count = filterByType(transactions, type).length;
  return count + " " + type + (count === 1 ? " transaction" : " transactions");
}

// ---------- Monthly budget ----------

function renderBudget(spent) {
  const limit = appData.budgets[selectedMonth]; // undefined when no limit is set
  const hasLimit = limit > 0;
  const isOver = hasLimit && spent > limit;
  const percent = hasLimit ? spent / limit * 100 : 0;

  setText("budgetSpent", formatMoney(spent));

  if (!hasLimit) {
    setText("budgetBadge", "Not set");
    setText("budgetRemaining", "Set a limit to start planning.");
    setText("budgetPercent", "No budget yet");
    setText("budgetLimit", "Limit: —");
  } else {
    const difference = formatMoney(Math.abs(limit - spent));
    setText("budgetBadge", isOver ? "Over budget" : "On track");
    setText("budgetRemaining", difference + (isOver ? " over budget" : " left to spend"));
    setText("budgetPercent", formatPercent(percent) + " used");
    setText("budgetLimit", "Limit: " + formatMoney(limit));
  }

  // The bar stops at 100% even when more than the limit is spent.
  const bar = document.getElementById("budgetBar");
  bar.style.width = Math.min(percent, 100) + "%";

  // The red warning colors are turned on only when the limit is exceeded.
  bar.classList.toggle("over", isOver);
  document.getElementById("budgetBadge").classList.toggle("over", isOver);
  document.getElementById("budgetRemaining").classList.toggle("over-text", isOver);

  budgetInput.value = hasLimit ? limit.toFixed(2) : "";
  removeBudgetBtn.hidden = !hasLimit;
  setText("budgetError", "");
}

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the browser from reloading the page
  const limit = Number(budgetInput.value);

  // An empty or non-numeric field gives 0 here, so it is rejected too.
  if (!(limit > 0 && limit <= MAX_BUDGET)) {
    setText("budgetError", "Enter an amount between $0.01 and $1,000,000.");
    return;
  }
  if (roundMoney(limit) !== limit) {
    setText("budgetError", "Use at most two decimal places.");
    return;
  }

  appData.budgets[selectedMonth] = limit;
  saveData();
});

removeBudgetBtn.addEventListener("click", function () {
  delete appData.budgets[selectedMonth];
  saveData();
  budgetInput.focus(); // the Remove button is hidden now, so move the focus
});

// ---------- Spending breakdown ----------

function renderBreakdown(transactions) {
  const list = document.getElementById("breakdownList");
  const categories = getExpenseCategories(transactions);
  list.replaceChildren(); // remove the old rows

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