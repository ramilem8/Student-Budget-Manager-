// ============================================================
// OVERVIEW BÖLÜMÜ
// Ay özeti, aylık bütçe ve kategori dağılımı.
// Değişiklikler updateData() ile ortak localStorage verisine yazılır.
// ============================================================

const MAX_BUDGET = 1000000;

const budgetForm = document.getElementById("budgetForm");
const budgetInput = document.getElementById("budgetInput");
const removeBudgetBtn = document.getElementById("removeBudgetBtn");

// app.js içindeki renderApp() bu fonksiyonu çağırır.
function renderOverview() {
  const data = loadData();
  const transactions = getTransactions(selectedMonth, data);
  const totals = getTotals(transactions);

  renderMonthSummary(transactions, totals);
  renderBudget(totals.expenses, data.monthlyBudgets[selectedMonth]);
  renderBreakdown(transactions);
}

// ---------- Özet kartları ----------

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

// ---------- Aylık bütçe ----------

function renderBudget(spent, limit) {
  const hasLimit = limit > 0;
  const isOver = hasLimit && spent > limit;
  const percent = hasLimit ? spent / limit * 100 : 0;

  setText("budgetSpent", formatMoney(spent));

  if (!hasLimit) {
    setText("budgetBadge", "Not set");
    setText("budgetRemaining", "Set a limit to start planning.");
    setText("budgetPercent", "0.0% used");
    setText("budgetLimit", "Limit: " + formatMoney(0));
  } else {
    const difference = formatMoney(Math.abs(limit - spent));
    setText("budgetBadge", isOver ? "Over budget" : "On track");
    setText("budgetRemaining", difference + (isOver ? " over budget" : " left to spend"));
    setText("budgetPercent", formatPercent(percent) + " used");
    setText("budgetLimit", "Limit: " + formatMoney(limit));
  }

  // Harcama limiti aşılsa da çubuk %100'de durur.
  const bar = document.getElementById("budgetBar");
  bar.style.width = Math.min(percent, 100) + "%";

  // Kırmızı uyarı yalnızca limit aşıldığında açılır.
  bar.classList.toggle("over", isOver);
  document.getElementById("budgetBadge").classList.toggle("over", isOver);
  document.getElementById("budgetRemaining").classList.toggle("over-text", isOver);

  budgetInput.value = hasLimit ? limit.toFixed(2) : "";
  removeBudgetBtn.hidden = !hasLimit;
  setText("budgetError", "");
}

budgetForm.addEventListener("submit", function (event) {
  event.preventDefault(); // sayfanın yenilenmesini engelle
  const limit = Number(budgetInput.value);

  // Boş veya sayı olmayan alan burada 0 verir, o da reddedilir.
  if (!(limit > 0 && limit <= MAX_BUDGET)) {
    setText("budgetError", "Enter an amount between $0.01 and $1,000,000.");
    return;
  }
  if (roundMoney(limit) !== limit) {
    setText("budgetError", "Use at most two decimal places.");
    return;
  }

  updateData(function (data) {
    data.monthlyBudgets[selectedMonth] = limit;
  });
  renderApp();
});

removeBudgetBtn.addEventListener("click", function () {
  updateData(function (data) {
    delete data.monthlyBudgets[selectedMonth];
  });
  renderApp();
  budgetInput.focus(); // Remove butonu gizlendi, odağı girdiye taşı
});

// ---------- Harcama dağılımı ----------

function renderBreakdown(transactions) {
  const list = document.getElementById("breakdownList");
  const categories = getExpenseCategories(transactions);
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
