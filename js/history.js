// ============================================================
// TRANSACTION HISTORY BÖLÜMÜ
// Ortak ay seçimi (selectedMonth) app.js içindedir.
// Ekleme / düzenleme / silme updateData() ile ortak veriye yazılır.
// ============================================================

// HTML elemanları
const historySearchInput = document.getElementById("searchInput");
const historyTypeFilter = document.getElementById("typeFilter");
const historyCategoryFilter = document.getElementById("categoryFilter");
const historySortSelect = document.getElementById("sortSelect");
const historyShownCount = document.getElementById("shownCount");
const historyTransactionList = document.getElementById("transactionList");

const transactionModal = document.getElementById("transactionModal");
const modalTitle = document.getElementById("modalTitle");
const closeModalButton = document.getElementById("closeModalButton");
const cancelModalButton = document.getElementById("cancelModalButton");
const expenseTypeButton = document.getElementById("expenseTypeButton");
const incomeTypeButton = document.getElementById("incomeTypeButton");
const transactionForm = document.getElementById("transactionForm");
const amountInput = document.getElementById("amountInput");
const categoryInput = document.getElementById("categoryInput");
const dateInput = document.getElementById("dateInput");
const descriptionInput = document.getElementById("descriptionInput");
const saveTransactionButton = document.getElementById("saveTransactionButton");
const formError = document.getElementById("formError");

// Filtre listesi ve form seçenekleri için tüm kategoriler
const ALL_CATEGORIES = INCOME_CATEGORIES.concat(EXPENSE_CATEGORIES);

// Şu an düzenlenen işlemin id'si (null ise yeni işlem ekleniyor)
let editingTransactionId = null;
// Formda seçili işlem türü ("expense" veya "income")
let formType = "expense";

// ------------------------------------------------------------
// YARDIMCI FONKSİYONLAR
// ------------------------------------------------------------

// "+600" -> "+$600.00", "-120" -> "-$120.00"
function formatAmount(transaction) {
  const sign = transaction.type === "income" ? "+" : "-";
  return sign + "$" + Math.abs(transaction.amount).toFixed(2);
}

// Yeni işlem için benzersiz id üretir
function getNextTransactionId(transactions) {
  let maxId = 0;
  for (const transaction of transactions) {
    if (Number(transaction.id) > maxId) {
      maxId = Number(transaction.id);
    }
  }
  return maxId + 1;
}

// Kategori filtresini tüm kategorilerle doldurur (bir kez)
function populateCategoryFilter() {
  for (const category of ALL_CATEGORIES) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    historyCategoryFilter.appendChild(option);
  }
}

// ------------------------------------------------------------
// LİSTEYİ ÇİZME
// ------------------------------------------------------------

// Seçili ay + arama + tür + kategori filtresi + sıralama uygular
function getVisibleTransactions(data) {
  const searchText = historySearchInput.value.trim().toLowerCase();
  const chosenType = historyTypeFilter.value;
  const chosenCategory = historyCategoryFilter.value;

  const filtered = data.transactions.filter(function (transaction) {
    if (transaction.date.slice(0, 7) !== selectedMonth) {
      return false;
    }
    if (chosenType !== "all" && transaction.type !== chosenType) {
      return false;
    }
    if (chosenCategory !== "all" && transaction.category !== chosenCategory) {
      return false;
    }
    if (searchText !== "" && !transaction.description.toLowerCase().includes(searchText)) {
      return false;
    }
    return true;
  });

  filtered.sort(function (a, b) {
    if (historySortSelect.value === "oldest") {
      return a.date.localeCompare(b.date) || a.id - b.id;
    }
    if (historySortSelect.value === "highest") {
      return b.amount - a.amount;
    }
    if (historySortSelect.value === "lowest") {
      return a.amount - b.amount;
    }
    // "newest": en yeni tarih, aynı tarihte yüksek id önce
    return b.date.localeCompare(a.date) || b.id - a.id;
  });

  return filtered;
}

// SVG ikonlu küçük buton oluşturur
function createActionButton(label, iconPath, onClick, isDelete) {
  const button = document.createElement("button");
  button.type = "button";
  button.className = isDelete ? "iconButton deleteButton" : "iconButton";
  button.title = label;
  button.setAttribute("aria-label", label);

  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", iconPath);
  svg.appendChild(path);
  button.appendChild(svg);

  button.addEventListener("click", onClick);
  return button;
}

// Tek bir işlem satırını DOM ile oluşturur
function createTransactionRow(transaction) {
  const row = document.createElement("div");
  row.className = "transactionRow";

  // Açıklama + kategori • tür
  const descriptionCell = document.createElement("div");
  const descriptionText = document.createElement("div");
  descriptionText.className = "descriptionText";
  descriptionText.textContent = transaction.description;

  const categoryText = document.createElement("div");
  categoryText.className = "categoryText";
  const typeLabel = transaction.type === "income" ? "Income" : "Expense";
  categoryText.textContent = transaction.category + " • " + typeLabel;

  descriptionCell.appendChild(descriptionText);
  descriptionCell.appendChild(categoryText);

  // Tarih
  const dateCell = document.createElement("div");
  dateCell.className = "dateText";
  dateCell.textContent = formatShortDate(transaction.date);

  // Tutar
  const amountCell = document.createElement("div");
  amountCell.className = "amountText " + (transaction.type === "income" ? "isIncome" : "isExpense");
  amountCell.textContent = formatAmount(transaction);

  // Düzenle / Sil butonları
  const actionsCell = document.createElement("div");
  actionsCell.className = "rowActions";

  const editButton = createActionButton(
    "Edit transaction",
    "M12 20h9 M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z",
    function () { openModal(transaction); },
    false
  );

  const deleteButton = createActionButton(
    "Delete transaction",
    "M3 6h18 M8 6V4h8v2 M19 6l-1 14H6L5 6 M10 11v6 M14 11v6",
    function () { deleteTransaction(transaction); },
    true
  );

  actionsCell.appendChild(editButton);
  actionsCell.appendChild(deleteButton);

  row.appendChild(descriptionCell);
  row.appendChild(dateCell);
  row.appendChild(amountCell);
  row.appendChild(actionsCell);
  return row;
}

// app.js içindeki renderApp() bu fonksiyonu çağırır.
function renderHistory() {
  const data = loadData();
  const monthTransactions = data.transactions.filter(function (transaction) {
    return transaction.date.slice(0, 7) === selectedMonth;
  });
  const visibleTransactions = getVisibleTransactions(data);

  historyShownCount.textContent = visibleTransactions.length + " of " + monthTransactions.length + " shown";
  historyTransactionList.textContent = "";

  if (visibleTransactions.length === 0) {
    const emptyRow = document.createElement("div");
    emptyRow.className = "emptyRow";
    emptyRow.textContent = "No transactions match your search and filters.";
    historyTransactionList.appendChild(emptyRow);
    return;
  }

  for (const transaction of visibleTransactions) {
    historyTransactionList.appendChild(createTransactionRow(transaction));
  }
}

// ------------------------------------------------------------
// EKLEME / DÜZENLEME / SİLME
// ------------------------------------------------------------

// Formun kategori listesini seçili türe göre günceller
function populateFormCategories(selectedCategory) {
  const categories = formType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  categoryInput.textContent = "";
  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryInput.appendChild(option);
  }
  categoryInput.value = categories.includes(selectedCategory) ? selectedCategory : categories[0];
}

// Formun tür butonlarının görünümünü günceller
function renderTypeToggle() {
  const isExpense = formType === "expense";
  expenseTypeButton.classList.toggle("isSelected", isExpense);
  incomeTypeButton.classList.toggle("isSelected", !isExpense);
}

// Pencereyi açar: transaction verilirse düzenleme, verilmezse yeni işlem
function openModal(transaction) {
  formError.hidden = true;
  editingTransactionId = transaction ? transaction.id : null;

  if (transaction) {
    modalTitle.textContent = "Edit transaction";
    saveTransactionButton.textContent = "Save changes";
    formType = transaction.type;
    amountInput.value = String(transaction.amount);
    dateInput.value = transaction.date;
    descriptionInput.value = transaction.description;
  } else {
    modalTitle.textContent = "Add a transaction";
    saveTransactionButton.textContent = "Add transaction";
    formType = "expense";
    amountInput.value = "";
    // Yeni işlemin tarihi seçili ayın ilk günü olsun
    dateInput.value = selectedMonth ? selectedMonth + "-01" : "";
    descriptionInput.value = "";
  }

  renderTypeToggle();
  populateFormCategories(transaction ? transaction.category : "");
  transactionModal.hidden = false;
  amountInput.focus();
}

function closeModal() {
  transactionModal.hidden = true;
  editingTransactionId = null;
}

// Form doğrulaması ve kaydetme
function handleFormSubmit(event) {
  event.preventDefault();

  const amount = Number(amountInput.value);
  const category = categoryInput.value;
  const date = dateInput.value;
  const description = descriptionInput.value.trim();

  if (!Number.isFinite(amount) || amount <= 0) {
    formError.textContent = "Please enter an amount greater than 0.";
    formError.hidden = false;
    return;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    formError.textContent = "Please choose a valid date.";
    formError.hidden = false;
    return;
  }
  if (description === "") {
    formError.textContent = "Please enter a description.";
    formError.hidden = false;
    return;
  }

  // Güvenli güncelleme: güncel veriyi oku -> değiştir -> kaydet
  updateData(function (data) {
    if (editingTransactionId === null) {
      data.transactions.push({
        id: getNextTransactionId(data.transactions),
        type: formType,
        amount: amount,
        category: category,
        date: date,
        description: description
      });
    } else {
      const index = data.transactions.findIndex(function (item) {
        return item.id === editingTransactionId;
      });
      if (index !== -1) {
        data.transactions[index].type = formType;
        data.transactions[index].amount = amount;
        data.transactions[index].category = category;
        data.transactions[index].date = date;
        data.transactions[index].description = description;
      }
    }
  });

  closeModal();
  renderApp(); // tüm bölümler yeni veriyle yenilenir
}

// Silme işlemi (kullanıcı onayı alınır)
function deleteTransaction(transaction) {
  const answer = window.confirm(
    'Delete "' + transaction.description + '" (' + formatAmount(transaction) + ")?"
  );
  if (!answer) {
    return;
  }

  updateData(function (data) {
    data.transactions = data.transactions.filter(function (item) {
      return item.id !== transaction.id;
    });
  });
  renderApp();
}

// ------------------------------------------------------------
// OLAY BAĞLANTILARI VE BAŞLANGIÇ
// ------------------------------------------------------------
closeModalButton.addEventListener("click", closeModal);
cancelModalButton.addEventListener("click", closeModal);
transactionForm.addEventListener("submit", handleFormSubmit);

expenseTypeButton.addEventListener("click", function () {
  formType = "expense";
  renderTypeToggle();
  populateFormCategories(categoryInput.value);
});

incomeTypeButton.addEventListener("click", function () {
  formType = "income";
  renderTypeToggle();
  populateFormCategories(categoryInput.value);
});

// Arka plana tıklayınca veya Escape tuşuna basınca pencereyi kapat
transactionModal.addEventListener("click", function (event) {
  if (event.target === transactionModal) {
    closeModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !transactionModal.hidden) {
    closeModal();
  }
});

// Arama, filtre ve sıralama değiştiğinde yalnızca liste yenilenir
historySearchInput.addEventListener("input", renderHistory);
historyTypeFilter.addEventListener("change", renderHistory);
historyCategoryFilter.addEventListener("change", renderHistory);
historySortSelect.addEventListener("change", renderHistory);

populateCategoryFilter();
