

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

// Each category always keeps the same color, in every year.
const CATEGORY_COLORS = {
  "Housing": "#cdb048",
  "Food": "#287451",
  "Education": "#6689ab",
  "Transportation": "#ca7b52",
  "Entertainment": "#9a72ae",
  "Health": "#58b0a0",
  "Other expense": "#967a6b"
};

// Redraws the whole page for the selected year. Called by renderApp() in app.js.
function renderReports() {
  const transactions = getTransactions(selectedYear);
  const totals = getTotals(transactions);
  const months = getMonthlyTotals();

  renderYearSummary(totals, months);
  renderBarChart(months);
  renderDistribution(getExpenseCategories(transactions));
  renderReportTable(months, totals);
}

// Returns 12 objects: [{ name: "January", income, expenses, balance }, ...]
function getMonthlyTotals() {
  return MONTH_NAMES.map(function (name, index) {
    const month = selectedYear + "-" + String(index + 1).padStart(2, "0");
    const totals = getTotals(getTransactions(month));
    return { name: name, income: totals.income, expenses: totals.expenses, balance: totals.balance };
  });
}

// ---------- Summary cards ----------

function renderYearSummary(totals, months) {
  setText("yearBalance", formatMoney(totals.balance));
  setText("yearIncome", formatMoney(totals.income));
  setText("yearExpenses", formatMoney(totals.expenses));
  setText("averageExpenses", formatMoney(totals.expenses / 12));

  // Compare the months one by one and keep the one with more expenses.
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

// ---------- Bar chart ----------

function renderBarChart(months) {
  const chart = document.getElementById("barChart");
  chart.replaceChildren();

  // The largest value of the year gets 100% height. Other bars are relative to it.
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
    group.tabIndex = 0; // the month can be reached with the Tab key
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

// ---------- Pie chart ----------

function renderDistribution(categories) {
  const container = document.getElementById("distribution");
  container.replaceChildren();

  if (categories.length === 0) {
    container.append(createElement("p", "muted", "No expenses recorded for this year."));
    return;
  }

  // The pie is a round div with a conic-gradient background.
  // Each slice starts where the previous one ended, for example "#287451 45% 68.2%".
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

// ---------- Monthly table ----------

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