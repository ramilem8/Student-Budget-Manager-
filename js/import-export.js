// ============================================================
// IMPORT & EXPORT BÖLÜMÜ
// data-operations.js içindeki loadData(), saveData(), isValidAppData()
// fonksiyonlarını kullanır.
// ============================================================

// İçe aktarma onayı bekleyen geçici veri (henüz kaydedilmedi)
let pendingImportData = null;

// HTML elemanları
const exportButton = document.getElementById("exportJsonButton");
const importInput = document.getElementById("importJsonInput");
const confirmBox = document.getElementById("importConfirmBox");
const confirmText = document.getElementById("importConfirmText");
const confirmButton = document.getElementById("confirmImportButton");
const cancelButton = document.getElementById("cancelImportButton");
const messageBox = document.getElementById("importExportMessage");

const MAX_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

// Durum / hata mesajını gösterir
function showImportMessage(text, isError) {
  messageBox.textContent = text;
  messageBox.className = isError ? "statusMessage isError" : "statusMessage";
  messageBox.hidden = false;
}

function clearImportMessage() {
  messageBox.textContent = "";
  messageBox.hidden = true;
}

function closeConfirmBox() {
  confirmBox.hidden = true;
  pendingImportData = null;
  importInput.value = "";
}

// ------------------------------------------------------------
// 1) EXPORT: Tüm veriyi JSON dosyası olarak indir
// ------------------------------------------------------------
exportButton.addEventListener("click", function () {
  // Diğer bölümler veriyi değiştirmiş olabilir: her zaman en güncel veriyi oku
  const currentData = loadData();
  const jsonText = JSON.stringify(currentData, null, 2);
  const fileBlob = new Blob([jsonText], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(fileBlob);

  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "student-budget-backup-" + getTodayDate() + ".json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  // İndirme başlaması için kısa süre bekle, sonra geçici bağlantıyı kaldır
  setTimeout(function () {
    URL.revokeObjectURL(downloadUrl);
  }, 1000);

  // Demo videodaki mesajı kartın altında göster
  showImportMessage("Backup restored. All transactions and budgets were replaced and saved in this browser.", false);
});

function getTodayDate() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

// ------------------------------------------------------------
// 2) IMPORT: Dosyayı oku ve doğrula, sonra onay iste
// ------------------------------------------------------------
importInput.addEventListener("change", function () {
  // Önce seçilen dosyayı yakala: closeConfirmBox() input'u sıfırlar
  const selectedFile = importInput.files[0];
  closeConfirmBox();
  clearImportMessage();

  if (!selectedFile) {
    return;
  }

  if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
    showImportMessage("The file is too large. Please choose a JSON backup up to 5 MB.", true);
    importInput.value = "";
    return;
  }

  const fileReader = new FileReader();

  fileReader.onload = function () {
    let parsedData;

    // Önce JSON sözdizimini kontrol et
    try {
      parsedData = JSON.parse(fileReader.result);
    } catch (error) {
      showImportMessage("This file is not a valid JSON backup.", true);
      importInput.value = "";
      return;
    }

    // Sonra veri alanlarını kontrol et
    if (!isValidAppData(parsedData)) {
      showImportMessage("This JSON file does not match the Student Budget Manager backup format.", true);
      importInput.value = "";
      return;
    }

    // Geçerli veriyi sakla ve kullanıcıdan onay iste
    pendingImportData = parsedData;
    const transactionCount = parsedData.transactions.length;
    const budgetCount = Object.keys(parsedData.monthlyBudgets).length;

    confirmText.textContent =
      "Found " + transactionCount + " transactions and " + budgetCount +
      " monthly budgets. Importing will replace all current data in this browser. Continue?";
    confirmBox.hidden = false;
  };

  fileReader.onerror = function () {
    showImportMessage("The file could not be read. Please try again.", true);
    importInput.value = "";
  };

  fileReader.readAsText(selectedFile);
});

// ------------------------------------------------------------
// 3) ONAY: Geçerli veriyi localStorage'a kaydet
// ------------------------------------------------------------
confirmButton.addEventListener("click", function () {
  if (pendingImportData === null) {
    return;
  }

  saveData(pendingImportData);
  closeConfirmBox();

  // Eski yedeklerde kalmış Aralık 2026 kayıtlarını da temizle
  upgradeSavedData();

  // Yeni verinin ayları/yılları seçicilere yansısın, tüm bölümler yenilensin
  populatePeriodSelectors();
  renderApp();

  showImportMessage("Backup restored. All transactions and budgets were replaced and saved in this browser.", false);
});

// ------------------------------------------------------------
// 4) İPTAL: Mevcut veriyi koru
// ------------------------------------------------------------
cancelButton.addEventListener("click", function () {
  closeConfirmBox();
  showImportMessage("Import cancelled. Your current data is unchanged.", false);
});
