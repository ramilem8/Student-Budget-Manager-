// ============================================================
// APP SHELL (single HTML file, 5 sections)
// Shared header, month/year picker, tabs, and re-render logic.
// Data is managed through database.js + data-operations.js.
// ============================================================

// Each section's title, subtitle, and toolbar settings.
const PAGE_CONFIG = {
  overview: {
    title: "Your month at a glance.",
    subtitle: "See what came in, what went out and what is left.",
    period: "month", canAdd: true
  },
  history: {
    title: "Your money, transaction by transaction.",
    subtitle: "Search, filter, and manage the transactions for your selected month.",
    period: "month", canAdd: true
  },
  reports: {
    title: "Your year in review.",
    subtitle: "Compare months and see the bigger picture of the selected year.",
    period: "year", canAdd: true
  },
  data: {
    title: "Your data, in your hands.",
    subtitle: "Download a backup or restore your transactions and budgets.",
    period: "", canAdd: false
  },
  about: {
    title: "A little about Pocket.",
    subtitle: "Meet the team and explore how the project came together.",
    period: "", canAdd: false
  }
};

// DOM elements for the shared toolbar.
const monthSelector = document.getElementById("monthSelect");
const yearSelector = document.getElementById("yearSelect");
const addTransactionButton = document.getElementById("addTransactionBtn");

// Currently selected month (used by Overview and History) and year (used by Reports).
let selectedMonth = "";
let selectedYear = "";

// Report year dropdown covers past and future years; empty years show $0.
const FIRST_REPORT_YEAR = 2015;
const LAST_REPORT_YEAR = 2035;

// Fill the month and year dropdowns with values from the loaded data.
function populatePeriodSelectors() {
  const data = loadData();

  // Collect all months that have budgets or transactions.
  const availableMonths = new Set(Object.keys(data.monthlyBudgets));
  for (const transaction of data.transactions) {
    availableMonths.add(transaction.date.slice(0, 7));
  }

  // December 2026 is intentionally empty; keep it in the list as the default month.
  availableMonths.add("2026-12");
  const sortedMonths = Array.from(availableMonths).sort().reverse();

  // Build year list from 2035 down to 2015.
  const years = [];
  for (let year = LAST_REPORT_YEAR; year >= FIRST_REPORT_YEAR; year--) {
    years.push(String(year));
  }

  // Default month: December 2026 (if available), otherwise the newest month.
  if (!availableMonths.has(selectedMonth)) {
    selectedMonth = availableMonths.has("2026-12") ? "2026-12" : (sortedMonths[0] || "");
  }
  // Default year: 2026.
  if (!years.includes(selectedYear)) {
    selectedYear = "2026";
  }

  // Render month options.
  monthSelector.textContent = "";
  for (const monthKey of sortedMonths) {
    const option = document.createElement("option");
    option.value = monthKey;
    option.textContent = formatMonthLabel(monthKey);
    monthSelector.appendChild(option);
  }
  monthSelector.value = selectedMonth;

  // Render year options.
  yearSelector.textContent = "";
  for (const yearKey of years) {
    const option = document.createElement("option");
    option.value = yearKey;
    option.textContent = yearKey;
    yearSelector.appendChild(option);
  }
  yearSelector.value = selectedYear;
}

// Re-render all sections with the latest localStorage data.
function renderApp() {
  loadData();
  renderOverview();
  renderReports();
  renderHistory();
}

// Show only the selected section and update the shared header/toolbar.
function showPage(pageName) {
  const page = PAGE_CONFIG[pageName];

  // Hide all sections, show only the selected one.
  document.querySelectorAll(".page").forEach(function (section) {
    section.hidden = section.id !== pageName + "Page";
  });

  // Highlight the active tab.
  document.querySelectorAll(".tab").forEach(function (tab) {
    const isActive = tab.dataset.page === pageName;
    tab.classList.toggle("active", isActive);
    if (isActive) {
      tab.setAttribute("aria-current", "page");
    } else {
      tab.removeAttribute("aria-current");
    }
  });

  // Update header text and visibility of period pickers / add button.
  setElementText("pageTitle", page.title);
  setElementText("pageSubtitle", page.subtitle);
  document.getElementById("monthField").hidden = page.period !== "month";
  document.getElementById("yearField").hidden = page.period !== "year";
  addTransactionButton.hidden = !page.canAdd;
}

// ---------- Event listeners ----------

// Tab clicks switch sections.
document.querySelectorAll(".tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    showPage(tab.dataset.page);
  });
});

// Month picker changes the selected month and re-renders.
monthSelector.addEventListener("change", function () {
  if (/^\d{4}-(0[1-9]|1[0-2])$/.test(monthSelector.value)) {
    selectedMonth = monthSelector.value;
    renderApp();
  } else {
    monthSelector.value = selectedMonth;
  }
});

// Year picker changes the selected year and re-renders.
yearSelector.addEventListener("change", function () {
  if (isValidYear(yearSelector.value)) {
    selectedYear = yearSelector.value;
    renderApp();
  } else {
    yearSelector.value = selectedYear;
  }
});

// Validate that the year is a 4-digit number within the allowed range.
function isValidYear(value) {
  const year = Number(value);
  return /^\d{4}$/.test(value) && year >= FIRST_REPORT_YEAR && year <= LAST_REPORT_YEAR;
}

// "+ Add a transaction" opens the shared transaction modal from any section.
addTransactionButton.addEventListener("click", function () {
  openTransactionModal(null);
});

// Re-render all sections when data changes in another tab/window.
window.addEventListener("storage", renderApp);

// ---------- Startup ----------

populatePeriodSelectors();
showPage("overview");
renderApp();