// ============================================================
// ORTAK HESAPLAMA VE BİÇİMLENDİRME YARDIMCILARI
// Verinin kendisi database.js'te, veri komutları data-operations.js'te.
// Bu dosya yalnızca loadData() ile okur; kendi kopyasını tutmaz.
// ============================================================

const MONTH_NAMES = ["January", "February", "March", "April", "May", "June", "July",
  "August", "September", "October", "November", "December"];

// Verilen aya ("2026-12") veya yıla ("2026") ait işlemleri döndürür.
// date alanı "YYYY-MM-DD" biçimindedir; önek karşılaştırması yeterlidir.
function getTransactions(period, data) {
  const source = data || loadData();
  return source.transactions.filter(function (transaction) {
    return transaction.date.startsWith(period + "-");
  });
}

function filterByType(transactions, type) {
  return transactions.filter(function (transaction) {
    return transaction.type === type;
  });
}

// 0.1 + 0.2 = 0.30000000000000004 gibi hataları önlemek için kuruşa yuvarlar.
function roundMoney(value) {
  return Math.round(value * 100) / 100;
}

function sumAmounts(transactions) {
  const total = transactions.reduce(function (sum, transaction) {
    return sum + transaction.amount;
  }, 0);
  return roundMoney(total);
}

function getTotals(transactions) {
  const income = sumAmounts(filterByType(transactions, "income"));
  const expenses = sumAmounts(filterByType(transactions, "expense"));
  return { income: income, expenses: expenses, balance: roundMoney(income - expenses) };
}

// Harcamaların kategori dağılımını büyükten küçüğe döndürür:
// [{ name, total, percent }, ...]
function getExpenseCategories(transactions) {
  const expenses = filterByType(transactions, "expense");
  const grandTotal = sumAmounts(expenses);
  const names = [...new Set(expenses.map(function (expense) { return expense.category; }))];

  return names
    .map(function (name) {
      const total = sumAmounts(expenses.filter(function (expense) {
        return expense.category === name;
      }));
      return { name: name, total: total, percent: grandTotal === 0 ? 0 : total / grandTotal * 100 };
    })
    .sort(function (a, b) { return b.total - a.total; });
}

const moneyFormatter = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

function formatMoney(value) {
  return moneyFormatter.format(value); // 1234.5 -> "$1,234.50"
}

function formatPercent(value) {
  return value.toFixed(1) + "%";
}

// "2026-12" -> "December 2026"
function formatMonthLabel(monthKey) {
  const year = Number(monthKey.slice(0, 4));
  const month = Number(monthKey.slice(5, 7));
  return new Date(year, month - 1, 1).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

// "2026-12-07" -> "Dec 7, 2026" (saat dilimi kaymasını önlemek için yerel tarih)
function formatShortDate(dateText) {
  const year = Number(dateText.slice(0, 4));
  const month = Number(dateText.slice(5, 7));
  const day = Number(dateText.slice(8, 10));
  return new Date(year, month - 1, day).toLocaleDateString("en-US", {
    month: "short", day: "numeric", year: "numeric"
  });
}

function setText(id, text) {
  document.getElementById(id).textContent = text;
}

// Tek satırda öğe oluşturur: createElement("p", "muted", "Merhaba")
function createElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = text;
  return element;
}
