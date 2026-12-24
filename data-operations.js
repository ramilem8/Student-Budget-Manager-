// ============================================================
// VERİ İŞLEMLERİ (3 kişi bu dosyayı kullanır)
// loadData(), saveData(), isValidAppData() gibi komutları içerir.
// Verinin kendisi database.js dosyasındadır; tüm kayıtlar TEK bir
// localStorage anahtarında tutulur (dışa/içe aktarma tek JSON nesnesiyle yapılır).
// ============================================================

const STORAGE_KEY = "studentBudgetManagerData";

// Önceden tanımlı kategoriler (ödevde istenen liste)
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

// Boş başlangıç verisi
function createEmptyData() {
  return {
    version: 1,
    transactions: [],
    monthlyBudgets: {}
  };
}

// database.js içindeki 2 yıllık demo verinin kopyasını döndürür
function createDemoData() {
  return JSON.parse(JSON.stringify(DEMO_DATA));
}

/*
  Tek bir işlem (transaction) örneği:
  {
    id: 1,                    // benzersiz sayı
    type: "expense",          // "income" veya "expense"
    amount: 250,              // daima pozitif sayı
    category: "Food",         // yukarıdaki kategorilerden biri
    date: "2026-01-15",       // "YYYY-MM-DD" (sıralama ve ay filtresi kolay)
    description: "Market"     // kullanıcı açıklaması
  }

  Aylık bütçe örneği:
  monthlyBudgets["2026-01"] = 5000;   // anahtar "YYYY-MM", değer pozitif sayı
*/

// Uygulama açılınca kayıtlı veriyi geri yükler
function loadData() {
  try {
    const savedText = localStorage.getItem(STORAGE_KEY);
    if (!savedText) {
      // İlk açılış: demo veritabanını yükle ve localStorage'a kaydet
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

// Her değişiklikten sonra tüm veriyi otomatik kaydeder
function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

// Güvenli güncelleme: önce en güncel veriyi oku, değiştir, sonra kaydet.
// Tüm sayfalar işlem eklerken/silerken bunu kullanırsa eski kopya yazma riski olmaz.
function updateData(changeFn) {
  const current = loadData();
  changeFn(current);
  saveData(current);
  return current;
}

// İçe aktarılan veya localStorage'dan okunan verinin doğru biçimde olduğunu kontrol eder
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

  // Her işlemin zorunlu alanlarını kontrol et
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

  // Aylık bütçelerin anahtarını ("YYYY-MM") ve değerini kontrol et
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
