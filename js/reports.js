// ============================================================
// REPORTS SECTION
// Yearly summary, monthly bar chart, expense pie chart, and table.
// ============================================================

// Each category keeps the same color every year.
const CATEGORY_COLORS = {
  "Housing": "#cdb048",
  "Food": "#287451",
  "Education": "#6689ab",
  "Transportation": "#ca7b52",
  "Entertainment": "#9a72ae",
  "Health": "#58b0a0",
  "Other Expense": "#967a6b"
};

// Called by renderApp() in app.js.
function renderReports() {
  const data = loadData();
  const transactions = getTransactionsForPeriod(selectedYear, data);
  const totals = calculateTotals(transactions);
  const months = calculateMonthlyTotals(data);

  renderYearSummary(totals, months);
  renderBarChart(months);
  renderExpenseDistribution(getExpenseCategoriesSummary(transactions));
  renderReportTable(months, totals);
}

// Return [{ name, income, expenses, balance }, ...] for all 12 months.
function calculateMonthlyTotals(data) {
  return MONTH_NAMES.map(function (name, index) {
    const month = selectedYear + "-" + String(index + 1).padStart(2, "0");
    const totals = calculateTotals(getTransactionsForPeriod(month, data));
    return { name: name, income: totals.income, expenses: totals.expenses, balance: totals.balance };
  });
}

// ---------- Yearly summary cards ----------

function renderYearSummary(totals, months) {
  setElementText("yearBalance", formatMoney(totals.balance));
  setElementText("yearIncome", formatMoney(totals.income));
  setElementText("yearExpenses", formatMoney(totals.expenses));
  setElementText("averageExpenses", formatMoney(totals.expenses / 12));

  // Find the month with the highest expenses.
  const highestExpenseMonth = months.reduce(function (best, month) {
    return month.expenses > best.expenses ? month : best;
  });

  if (highestExpenseMonth.expenses === 0) {
    setElementText("highestMonth", "No expenses yet");
    setElementText("highestMonthNote", "Add expenses to see your busiest month.");
  } else {
    setElementText("highestMonth", highestExpenseMonth.name);
    setElementText("highestMonthNote", formatMoney(highestExpenseMonth.expenses) + " in expenses");
  }
}

// ---------- Bar chart ----------

function renderBarChart(months) {
  const chart = document.getElementById("barChart");
  chart.replaceChildren();

  // The largest value in the year becomes 100% height; others scale accordingly.
  const maxValue = Math.max(...months.map(function (month) {
    return Math.max(month.income, month.expenses);
  }));
  setElementText("chartScale", "Scale: $0.00 to " + formatMoney(maxValue));

  months.forEach(function (month) {
    const bars = createElement("div", "bars");
    bars.append(
      createChartBar("bar-income", month.income, maxValue),
      createChartBar("bar-expense", month.expenses, maxValue)
    );

    const tooltipLines = [
      "Income: " + formatMoney(month.income),
      "Expenses: " + formatMoney(month.expenses),
      "Net balance: " + formatMoney(month.balance)
    ];
    const tooltip = createElement("div", "tooltip");
    tooltip.append(createElement("strong", "", month.name + " " + selectedYear));
    tooltipLines.forEach(function (line) {
      tooltip.append(createElement("div", "", line));
    });

    const group = createElement("div", "month-group");
    group.tabIndex = 0; // keyboard accessible via Tab
    group.setAttribute("role", "img");
    group.setAttribute("aria-label", month.name + ". " + tooltipLines.join(", "));
    group.append(bars, createElement("div", "month-label", month.name.slice(0, 3)), tooltip);
    chart.append(group);
  });
}

function createChartBar(className, value, max) {
  const bar = createElement("div", "bar " + className);
  bar.style.height = (max === 0 ? 0 : value / max * 100) + "%";
  return bar;
}

// ---------- Pie chart ----------

function renderExpenseDistribution(categories) {
  const container = document.getElementById("distribution");
  container.replaceChildren();

  if (categories.length === 0) {
    container.append(createElement("p", "muted", "No expenses recorded for this year."));
    return;
  }

  // The pie is drawn with a conic-gradient background on a circular div.
  // Each slice starts where the previous one ended: "#287451 45% 68.2%"
  const slices = [];
  let startPercent = 0;
  const legend = createElement("ul", "pie-legend");

  categories.forEach(function (category) {
    const color = CATEGORY_COLORS[category.name] || "#8a8f8c";
    const endPercent = startPercent + category.percent;
    slices.push(color + " " + startPercent + "% " + endPercent + "%");
    startPercent = endPercent;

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

// ---------- Monthly comparison table ----------

function renderReportTable(months, totals) {
  const body = document.getElementById("reportTableBody");
  const foot = document.getElementById("reportTableFoot");

  body.replaceChildren(...months.map(function (month) {
    return createReportTableRow(month.name, month);
  }));
  foot.replaceChildren(createReportTableRow("Total", totals));
}

function createReportTableRow(label, totals) {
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