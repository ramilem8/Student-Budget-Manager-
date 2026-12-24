// ============================================================
// REPORTS BÖLÜMÜ
// Yıllık özet, aylık sütun grafiği, kategori pasta grafiği ve tablo.
// ============================================================

// Her kategorinin rengi her yılda aynı kalır.
const CATEGORY_COLORS = {
  "Housing": "#cdb048",
  "Food": "#287451",
  "Education": "#6689ab",
  "Transportation": "#ca7b52",
  "Entertainment": "#9a72ae",
  "Health": "#58b0a0",
  "Other Expense": "#967a6b"
};

// app.js içindeki renderApp() bu fonksiyonu çağırır.
function renderReports() {
  const data = loadData();
  const transactions = getTransactions(selectedYear, data);
  const totals = getTotals(transactions);
  const months = getMonthlyTotals(data);

  renderYearSummary(totals, months);
  renderBarChart(months);
  renderDistribution(getExpenseCategories(transactions));
  renderReportTable(months, totals);
}

// 12 ay için [{ name, income, expenses, balance }, ...] döndürür.
function getMonthlyTotals(data) {
  return MONTH_NAMES.map(function (name, index) {
    const month = selectedYear + "-" + String(index + 1).padStart(2, "0");
    const totals = getTotals(getTransactions(month, data));
    return { name: name, income: totals.income, expenses: totals.expenses, balance: totals.balance };
  });
}

// ---------- Yıllık özet kartları ----------

function renderYearSummary(totals, months) {
  setText("yearBalance", formatMoney(totals.balance));
  setText("yearIncome", formatMoney(totals.income));
  setText("yearExpenses", formatMoney(totals.expenses));
  setText("averageExpenses", formatMoney(totals.expenses / 12));

  // En çok harcama yapılan ayı bul.
  const highest = months.reduce(function (best, month) {
    return month.expenses > best.expenses ? month : best;
  });

  if (highest.expenses === 0) {
    setText("highestMonth", "No expenses yet");
    setText("highestMonthNote", "Add expenses to see your busiest month.");
  } else {
    setText("highestMonth", highest.name);
    setText("highestMonthNote", formatMoney(highest.expenses) + " in expenses");
  }
}

// ---------- Sütun grafiği ----------

function renderBarChart(months) {
  const chart = document.getElementById("barChart");
  chart.replaceChildren();

  // Yılın en büyük değeri %100 yükseklik olur, diğerleri ona göre ölçeklenir.
  const max = Math.max(...months.map(function (month) {
    return Math.max(month.income, month.expenses);
  }));
  setText("chartScale", "Scale: $0.00 to " + formatMoney(max));

  months.forEach(function (month) {
    const bars = createElement("div", "bars");
    bars.append(
      createBar("bar-income", month.income, max),
      createBar("bar-expense", month.expenses, max)
    );

    const lines = [
      "Income: " + formatMoney(month.income),
      "Expenses: " + formatMoney(month.expenses),
      "Net balance: " + formatMoney(month.balance)
    ];
    const tooltip = createElement("div", "tooltip");
    tooltip.append(createElement("strong", "", month.name + " " + selectedYear));
    lines.forEach(function (line) {
      tooltip.append(createElement("div", "", line));
    });

    const group = createElement("div", "month-group");
    group.tabIndex = 0; // Tab tuşuyla erişilebilir
    group.setAttribute("role", "img");
    group.setAttribute("aria-label", month.name + ". " + lines.join(", "));
    group.append(bars, createElement("div", "month-label", month.name.slice(0, 3)), tooltip);
    chart.append(group);
  });
}

function createBar(className, value, max) {
  const bar = createElement("div", "bar " + className);
  bar.style.height = (max === 0 ? 0 : value / max * 100) + "%";
  return bar;
}

// ---------- Pasta grafik ----------

function renderDistribution(categories) {
  const container = document.getElementById("distribution");
  container.replaceChildren();

  if (categories.length === 0) {
    container.append(createElement("p", "muted", "No expenses recorded for this year."));
    return;
  }

  // Daire biçimindeki div'in conic-gradient arka planıyla pasta grafik çizilir.
  // Her dilim bir öncekinin bittiği yerden başlar: "#287451 45% 68.2%"
  const slices = [];
  let start = 0;
  const legend = createElement("ul", "pie-legend");

  categories.forEach(function (category) {
    const color = CATEGORY_COLORS[category.name] || "#8a8f8c";
    const end = start + category.percent;
    slices.push(color + " " + start + "% " + end + "%");
    start = end;

    const swatch = createElement("i", "swatch");
    swatch.style.background = color;
    const item = createElement("li");
    item.append(swatch, category.name, createElement("strong", "", formatPercent(category.percent)));
    legend.append(item);
  });

  const pie = createElement("div", "pie");
  pie.style.background = "conic-gradient(" + slices.join(", ") + ")";
  container.append(pie, legend);
}

// ---------- Aylık karşılaştırma tablosu ----------

function renderReportTable(months, totals) {
  const body = document.getElementById("reportTableBody");
  const foot = document.getElementById("reportTableFoot");

  body.replaceChildren(...months.map(function (month) {
    return createTableRow(month.name, month);
  }));
  foot.replaceChildren(createTableRow("Total", totals));
}

function createTableRow(label, totals) {
  const heading = createElement("th", "", label);
  heading.scope = "row";

  const row = createElement("tr");
  row.append(
    heading,
    createElement("td", "", formatMoney(totals.income)),
    createElement("td", "", formatMoney(totals.expenses)),
    createElement("td", totals.balance < 0 ? "text-expense" : "text-income", formatMoney(totals.balance))
  );
  return row;
}
