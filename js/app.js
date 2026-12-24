
// Title, subtitle and header controls of each page.
const PAGES = {
    overview: { title: "Your month at a glance.", subtitle: "See what came in, what went out and what is left.", period: "month", canAdd: true },
    history: { title: "Every transaction in one place.", subtitle: "Search, filter and manage the selected month.", period: "month", canAdd: true },
    reports: { title: "Your year in review.", subtitle: "Compare months and see the bigger picture of the selected year.", period: "year", canAdd: true },
    data: { title: "Your data, your files.", subtitle: "Download a backup or restore an old one.", period: "", canAdd: false },
    about: { title: "About this project.", subtitle: "Meet the team.", period: "", canAdd: false }
  };
  
  const monthInput = document.getElementById("monthInput");
  const yearInput = document.getElementById("yearInput");
  
  // The application opens with today's month and year.
  const today = new Date();
  let selectedYear = String(today.getFullYear());                                     // "2026"
  let selectedMonth = selectedYear + "-" + String(today.getMonth() + 1).padStart(2, "0"); // "2026-12"
  
  // Redraws every page from appData. saveData() calls it after each change.
  function renderApp() {
    renderOverview();
    renderReports();
    // Teammates: add your own render function here, for example renderHistory();
  }
  
  function showPage(name) {
    const page = PAGES[name];
  
    // Section ids are "overviewPage", "reportsPage", ... so only the matching one is shown.
    document.querySelectorAll(".page").forEach(function (section) {
      section.hidden = section.id !== name + "Page";
    });
  
    document.querySelectorAll(".tab").forEach(function (tab) {
      const isActive = tab.dataset.page === name;
      tab.classList.toggle("active", isActive);
      if (isActive) {
        tab.setAttribute("aria-current", "page");
      } else {
        tab.removeAttribute("aria-current");
      }
    });
  
    setText("pageTitle", page.title);
    setText("pageSubtitle", page.subtitle);
    document.getElementById("monthField").hidden = page.period !== "month";
    document.getElementById("yearField").hidden = page.period !== "year";
    document.getElementById("addTransactionBtn").hidden = !page.canAdd;
  }
  
  document.querySelectorAll(".tab").forEach(function (tab) {
    tab.addEventListener("click", function () {
      showPage(tab.dataset.page);
    });
  });
  
  monthInput.addEventListener("change", function () {
    // The check is needed for the "Clear" button and for browsers without a month picker.
    if (/^\d{4}-(0[1-9]|1[0-2])$/.test(monthInput.value)) {
      selectedMonth = monthInput.value;
      renderApp();
    } else {
      monthInput.value = selectedMonth;
    }
  });
  
  // "input" updates the report while the year is changing.
  yearInput.addEventListener("input", function () {
    if (isValidYear(yearInput.value)) {
      selectedYear = yearInput.value;
      renderApp();
    }
  });
  
  // "change" runs when the user leaves the field: an invalid year goes back to the last valid one.
  yearInput.addEventListener("change", function () {
    yearInput.value = selectedYear;
  });
  
  function isValidYear(value) {
    return /^\d{4}$/.test(value) && Number(value) >= 2000 && Number(value) <= 2100;
  }
  
 
  document.getElementById("addTransactionBtn").addEventListener("click", function () {
    alert("The transaction form will be added by a teammate.");
  });
  
  // ---------- Start ----------
  monthInput.value = selectedMonth;
  yearInput.value = selectedYear;
  showPage("overview");
  saveData(); // stores the sample data on the first visit and draws every page