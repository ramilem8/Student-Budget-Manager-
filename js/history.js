// ============================================================
// TRANSACTION HISTORY SECTION
// Shared month picker (selectedMonth) lives in app.js.
// Add / edit / delete writes to shared data via updateData().
// ============================================================

// ---------- DOM elements ----------

const searchInputElement = document.getElementById("searchInput");
const typeFilterElement = document.getElementById("typeFilter");
const categoryFilterElement = document.getElementById("categoryFilter");
const sortSelectorElement = document.getElementById("sortSelect");
const shownCountElement = document.getElementById("shownCount");
const transactionListElement = document.getElementById("transactionList");

const transactionModalElement = document.getElementById("transactionModal");
const modalTitleElement = document.getElementById("modalTitle");
const closeModalButtonElement = document.getElementById("closeModalButton");
const cancelModalButtonElement = document.getElementById("cancelModalButton");
const expenseTypeButtonElement = document.getElementById("expenseTypeButton");
const incomeTypeButtonElement = document.getElementById("incomeTypeButton");
const transactionFormElement = document.getElementById("transactionForm");
const amountInputElement = document.getElementById("amountInput");
const categoryInputElement = document.getElementById("categoryInput");
const dateInputElement = document.getElementById("dateInput");
const descriptionInputElement = document.getElementById("descriptionInput");
const saveTransactionButtonElement = document.getElementById("saveTransactionButton");
const formErrorElement = document.getElementById("formError");

// All income and expense categories combined for filter and form dropdowns.
const ALL_CATEGORIES = INCOME_CATEGORIES.concat(EXPENSE_CATEGORIES);

// ID of the transaction currently being edited (null when adding a new one).
let editingTransactionId = null;
// Transaction type selected in the form ("expense" or "income").
let selectedTransactionType = "expense";

// ------------------------------------------------------------
// Helper functions
// ------------------------------------------------------------

// "+600" -> "+$600.00", "-120" -> "-$120.00".
function formatTransactionAmount(transaction) {
  const sign = transaction.type === "income" ? "+" : "-";
  return sign + "$" + Math.abs(transaction.amount).toFixed(2);
}

// Generate a unique ID for a new transaction.
function generateNextTransactionId(transactions) {
  let maxId = 0;
  for (const transaction of transactions) {
    if (Number(transaction.id) > maxId) {
      maxId = Number(transaction.id);
    }
  }
  return maxId + 1;
}

// Fill the category filter dropdown once with all categories.
function populateCategoryFilterDropdown() {
  for (const category of ALL_CATEGORIES) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryFilterElement.appendChild(option);
  }
}

// ------------------------------------------------------------
// Render the transaction list
// ------------------------------------------------------------

// Apply selected month + search + type + category + sort filters.
function getVisibleTransactions(data) {
  const searchText = searchInputElement.value.trim().toLowerCase();
  const chosenType = typeFilterElement.value;
  const chosenCategory = categoryFilterElement.value;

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
    if (sortSelectorElement.value === "oldest") {
      return a.date.localeCompare(b.date) || a.id - b.id;
    }
    if (sortSelectorElement.value === "highest") {
      return b.amount - a.amount;
    }
    if (sortSelectorElement.value === "lowest") {
      return a.amount - b.amount;
    }
    // "newest": newest date first; same date, higher ID first.
    return b.date.localeCompare(a.date) || b.id - a.id;
  });

  return filtered;
}

// Create a small SVG icon button.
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

// Create one transaction table row as DOM elements.
function createTransactionRow(transaction) {
  const row = document.createElement("div");
  row.className = "transactionRow";

  // Description + category • type.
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

  // Date.
  const dateCell = document.createElement("div");
  dateCell.className = "dateText";
  dateCell.textContent = formatShortDate(transaction.date);

  // Amount.
  const amountCell = document.createElement("div");
  amountCell.className = "amountText " + (transaction.type === "income" ? "isIncome" : "isExpense");
  amountCell.textContent = formatTransactionAmount(transaction);

  // Edit / Delete buttons.
  const actionsCell = document.createElement("div");
  actionsCell.className = "rowActions";

  const editButton = createActionButton(
    "Edit transaction",
    "M12 20h9 M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z",
    function () { openTransactionModal(transaction); },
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

// Called by renderApp() in app.js.
function renderHistory() {
  const data = loadData();
  const monthTransactions = data.transactions.filter(function (transaction) {
    return transaction.date.slice(0, 7) === selectedMonth;
  });
  const visibleTransactions = getVisibleTransactions(data);

  shownCountElement.textContent = visibleTransactions.length + " of " + monthTransactions.length + " shown";
  transactionListElement.textContent = "";

  if (visibleTransactions.length === 0) {
    const emptyRow = document.createElement("div");
    emptyRow.className = "emptyRow";
    emptyRow.textContent = "No transactions match your search and filters.";
    transactionListElement.appendChild(emptyRow);
    return;
  }

  for (const transaction of visibleTransactions) {
    transactionListElement.appendChild(createTransactionRow(transaction));
  }
}

// ------------------------------------------------------------
// Add / Edit / Delete
// ------------------------------------------------------------

// Update the form category dropdown based on the selected type.
function populateCategoryDropdown(selectedCategory) {
  const categories = selectedTransactionType === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;
  categoryInputElement.textContent = "";
  for (const category of categories) {
    const option = document.createElement("option");
    option.value = category;
    option.textContent = category;
    categoryInputElement.appendChild(option);
  }
  categoryInputElement.value = categories.includes(selectedCategory) ? selectedCategory : categories[0];
}

// Update the visual state of the type toggle buttons.
function updateTypeToggleButtons() {
  const isExpense = selectedTransactionType === "expense";
  expenseTypeButtonElement.classList.toggle("isSelected", isExpense);
  incomeTypeButtonElement.classList.toggle("isSelected", !isExpense);
}

// Open the modal: pass a transaction to edit, or null to add a new one.
function openTransactionModal(transaction) {
  formErrorElement.hidden = true;
  editingTransactionId = transaction ? transaction.id : null;

  if (transaction) {
    modalTitleElement.textContent = "Edit transaction";
    saveTransactionButtonElement.textContent = "Save changes";
    selectedTransactionType = transaction.type;
    amountInputElement.value = String(transaction.amount);
    dateInputElement.value = transaction.date;
    descriptionInputElement.value = transaction.description;
  } else {
    modalTitleElement.textContent = "Add a transaction";
    saveTransactionButtonElement.textContent = "Add transaction";
    selectedTransactionType = "expense";
    amountInputElement.value = "";
    // New transaction defaults to the first day of the selected month.
    dateInputElement.value = selectedMonth ? selectedMonth + "-01" : "";
    descriptionInputElement.value = "";
  }

  updateTypeToggleButtons();
  populateCategoryDropdown(transaction ? transaction.category : "");
  transactionModalElement.hidden = false;
  amountInputElement.focus();
}

function closeTransactionModal() {
  transactionModalElement.hidden = true;
  editingTransactionId = null;
}

// Form validation and save.
function handleTransactionFormSubmit(event) {
  event.preventDefault();

  const amount = Number(amountInputElement.value);
  const category = categoryInputElement.value;
  const date = dateInputElement.value;
  const description = descriptionInputElement.value.trim();

  if (!Number.isFinite(amount) || amount <= 0) {
    formErrorElement.textContent = "Please enter an amount greater than 0.";
    formErrorElement.hidden = false;
    return;
  }
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    formErrorElement.textContent = "Please choose a valid date.";
    formErrorElement.hidden = false;
    return;
  }
  if (description === "") {
    formErrorElement.textContent = "Please enter a description.";
    formErrorElement.hidden = false;
    return;
  }

  // Safe update: read current data -> modify -> save.
  updateData(function (data) {
    if (editingTransactionId === null) {
      data.transactions.push({
        id: generateNextTransactionId(data.transactions),
        type: selectedTransactionType,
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
        data.transactions[index].type = selectedTransactionType;
        data.transactions[index].amount = amount;
        data.transactions[index].category = category;
        data.transactions[index].date = date;
        data.transactions[index].description = description;
      }
    }
  });

  closeTransactionModal();
  renderApp(); // refresh all sections with new data
}

// Delete a transaction (user confirmation required).
function deleteTransaction(transaction) {
  const answer = window.confirm(
    'Delete "' + transaction.description + '" (' + formatTransactionAmount(transaction) + ")?"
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
// Event listeners and startup
// ------------------------------------------------------------
closeModalButtonElement.addEventListener("click", closeTransactionModal);
cancelModalButtonElement.addEventListener("click", closeTransactionModal);
transactionFormElement.addEventListener("submit", handleTransactionFormSubmit);

expenseTypeButtonElement.addEventListener("click", function () {
  selectedTransactionType = "expense";
  updateTypeToggleButtons();
  populateCategoryDropdown(categoryInputElement.value);
});

incomeTypeButtonElement.addEventListener("click", function () {
  selectedTransactionType = "income";
  updateTypeToggleButtons();
  populateCategoryDropdown(categoryInputElement.value);
});

// Clicking the backdrop or pressing Escape closes the modal.
transactionModalElement.addEventListener("click", function (event) {
  if (event.target === transactionModalElement) {
    closeTransactionModal();
  }
});

document.addEventListener("keydown", function (event) {
  if (event.key === "Escape" && !transactionModalElement.hidden) {
    closeTransactionModal();
  }
});

// Re-render only the list when search, filter, or sort changes.
searchInputElement.addEventListener("input", renderHistory);
typeFilterElement.addEventListener("change", renderHistory);
categoryFilterElement.addEventListener("change", renderHistory);
sortSelectorElement.addEventListener("change", renderHistory);

populateCategoryFilterDropdown();