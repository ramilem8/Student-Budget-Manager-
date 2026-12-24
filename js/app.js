// ============================================================
// UYGULAMA KABUĞU (tek HTML, 5 bölüm)
// Ortak başlık, ay/yıl seçimi, sekmeler ve yeniden çizim.
// Veri database.js + data-operations.js üzerinden yönetilir.
// ============================================================

// Her sekmenin başlık, açıklama ve üst çubuk ayarları
const PAGES = {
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

const monthSelect = document.getElementById("monthSelect");
const yearSelect = document.getElementById("yearSelect");
const addTransactionButton = document.getElementById("addTransactionBtn");

// Seçili ay overview ve history ile paylaşılır; yıl reports içindir.
let selectedMonth = "";
let selectedYear = "";

// Eski (version < 3) tarayıcı kayıtlarını yeni ölçekli demo verisiyle tek seferlik yeniler.
// loadData() localStorage'daki kaydı database.js yerine kullandığı için bu gerekir.
// version 3 işaretlendikten sonra kullanıcının kendi değişiklikleri korunur.
function upgradeSavedData() {
  updateData(function (data) {
    if (data.version === 3) {
      return;
    }
    const fresh = createDemoData();
    data.transactions = fresh.transactions;
    data.monthlyBudgets = fresh.monthlyBudgets;
    data.version = 3;
  });
}

// Reports yıl seçicisinde geçmiş ve gelecek yıllar da görünür; veri yoksa boş (0) çıkar.
const FIRST_REPORT_YEAR = 2015;
const LAST_REPORT_YEAR = 2035;

// Ay ve yıl seçicilerini doldurur.
function populatePeriodSelectors() {
  const data = loadData();
  const months = new Set(Object.keys(data.monthlyBudgets));
  for (const transaction of data.transactions) {
    months.add(transaction.date.slice(0, 7));
  }
  // database.js'te kaydı olmayan Aralık 2026, boş varsayılan ay olarak listede dursun
  months.add("2026-12");
  const sortedMonths = Array.from(months).sort().reverse();
  const years = [];
  for (let year = LAST_REPORT_YEAR; year >= FIRST_REPORT_YEAR; year--) {
    years.push(String(year));
  }

  // Ekran görüntüsündeki varsayılan ay: December 2026 (yoksa en yeni ay)
  if (!sortedMonths.includes(selectedMonth)) {
    selectedMonth = sortedMonths.includes("2026-12") ? "2026-12" : (sortedMonths[0] || "");
  }
  if (!years.includes(selectedYear)) {
    selectedYear = "2026";
  }

  monthSelect.textContent = "";
  for (const monthKey of sortedMonths) {
    const option = document.createElement("option");
    option.value = monthKey;
    option.textContent = formatMonthLabel(monthKey);
    monthSelect.appendChild(option);
  }
  monthSelect.value = selectedMonth;

  yearSelect.textContent = "";
  for (const yearKey of years) {
    const option = document.createElement("option");
    option.value = yearKey;
    option.textContent = yearKey;
    yearSelect.appendChild(option);
  }
  yearSelect.value = selectedYear;
}

// Tüm bölümleri en güncel localStorage verisiyle yeniden çizer.
function renderApp() {
  loadData(); // ilk açılışta demo veriyi kaydeder
  renderOverview();
  renderReports();
  renderHistory();
}

// Yalnızca seçili sekmeyi gösterir, üst başlığı ve dönem alanını ayarlar.
function showPage(name) {
  const page = PAGES[name];

  // Bölüm kimlikleri "overviewPage", "reportsPage", ... biçimindedir.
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
  addTransactionButton.hidden = !page.canAdd;
}

// ---------- Olay bağlantıları ----------

document.querySelectorAll(".tab").forEach(function (tab) {
  tab.addEventListener("click", function () {
    showPage(tab.dataset.page);
  });
});

monthSelect.addEventListener("change", function () {
  if (/^\d{4}-(0[1-9]|1[0-2])$/.test(monthSelect.value)) {
    selectedMonth = monthSelect.value;
    renderApp();
  } else {
    monthSelect.value = selectedMonth;
  }
});

yearSelect.addEventListener("change", function () {
  if (isValidYear(yearSelect.value)) {
    selectedYear = yearSelect.value;
    renderApp();
  } else {
    yearSelect.value = selectedYear;
  }
});

function isValidYear(value) {
  const year = Number(value);
  return /^\d{4}$/.test(value) && year >= FIRST_REPORT_YEAR && year <= LAST_REPORT_YEAR;
}

// "+ Add a transaction" her bölümden ortak işlem penceresini açar.
addTransactionButton.addEventListener("click", function () {
  openModal(null);
});

// Başka bir sekmede veri değişirse tüm bölümler güncellenir.
window.addEventListener("storage", renderApp);

// ---------- Başlangıç ----------
upgradeSavedData();
populatePeriodSelectors();
showPage("overview");
renderApp();
