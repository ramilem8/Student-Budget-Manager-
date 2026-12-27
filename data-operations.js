// ============================================================
// DATA OPERATIONS (used by all 3 team members)
// Contains loadData(), saveData(), isValidAppData() commands.
// The data itself lives in database.js; all records are stored under a single
// localStorage key (export/import uses one JSON object).
// ============================================================

const STORAGE_KEY = "studentBudgetManagerData";

// Predefined categories (list required by the assignment)
const INCOME_CATEGORIES = [
  "Scholarship",
  "Family Support",
  "Part-time Job",
  "Other Income"
];

const EXPENSE_CATEGORIES = [
  "Food",
  "Transportation",
  "Housing",
  "Education",
  "Entertainment",
  "Health",
  "Other Expense"
];

// Empty initial data
function createEmptyData() {
  return {
    version: 1,
    transactions: [],
    monthlyBudgets: {}
  };
}

// Returns a copy of the 2-year demo data from database.js
function createDemoData() {
  return JSON.parse(JSON.stringify(DEMO_DATA));
}

/*
  Example transaction:
  {
    id: 1,                    // unique number
    type: "expense",          // "income" or "expense"
    amount: 250,              // always a positive number
    category: "Food",         // one of the categories above
    date: "2026-01-15",       // "YYYY-MM-DD" (sorting and month filter easy)
    description: "Market"     // user description
  }

  Monthly budget example:
  monthlyBudgets["2026-01"] = 5000;   // key "YYYY-MM", value positive number
*/

// Loads saved data when app starts
function loadData() {
  try {
    const savedText = localStorage.getItem(STORAGE_KEY);
    if (!savedText) {
      // First start: load demo database and save to localStorage
      const demoData = createDemoData();
      saveData(demoData);
      return demoData;
    }
    const parsedData = JSON.parse(savedText);
    if (!isValidAppData(parsedData)) {
      return createEmptyData();
    }
    return parsedData;
  } catch (error) {
    return createEmptyData();
  }
}

// Automatically saves all data after every change
function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Safe update: read latest data, modify, then save.
// Using this for add/delete across all pages prevents stale-copy write risks.
function updateData(changeFn) {
  const current = loadData();
  changeFn(current);
  saveData(current);
  return current;
}

// Validates that imported or localStorage-loaded data has the correct format
function isValidAppData(data) {
  if (typeof data !== "object" || data === null || Array.isArray(data)) {
    return false;
  }
  if (!Array.isArray(data.transactions)) {
    return false;
  }
  if (typeof data.monthlyBudgets !== "object" ||
      data.monthlyBudgets === null ||
      Array.isArray(data.monthlyBudgets)) {
    return false;
  }

  // Check required fields for each transaction
  for (const transaction of data.transactions) {
    if (typeof transaction !== "object" || transaction === null) {
      return false;
    }
    if (transaction.type !== "income" && transaction.type !== "expense") {
      return false;
    }
    if (typeof transaction.amount !== "number" ||
        !Number.isFinite(transaction.amount) ||
        transaction.amount <= 0) {
      return false;
    }
    if (typeof transaction.category !== "string" || transaction.category.trim() === "") {
      return false;
    }
    if (typeof transaction.date !== "string" ||
        !/^\d{4}-\d{2}-\d{2}$/.test(transaction.date)) {
      return false;
    }
    if (typeof transaction.description !== "string") {
      return false;
    }
  }

  // Check monthly budget key ("YYYY-MM") and value
  for (const monthKey of Object.keys(data.monthlyBudgets)) {
    const limit = data.monthlyBudgets[monthKey];
    if (!/^\d{4}-\d{2}$/.test(monthKey)) {
      return false;
    }
    if (typeof limit !== "number" || !Number.isFinite(limit) || limit <= 0) {
      return false;
    }
  }

  return true;
}
