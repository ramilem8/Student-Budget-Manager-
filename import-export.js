// ============================================================
// IMPORT & EXPORT İŞLEMLERİ
// data-model.js içindeki loadData(), saveData(), isValidAppData()
// fonksiyonlarını kullanır (önce o dosya yüklenmelidir).
// ============================================================

// Uygulama açılınca kayıtlı veriyi localStorage'dan geri yükler
let appData = loadData();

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
function showMessage(text, isError) {
  messageBox.textContent = text;
  messageBox.className = isError ? "statusMessage isError" : "statusMessage";
  messageBox.hidden = false;
}

function clearMessage() {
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
  const jsonText = JSON.stringify(appData, null, 2);
  const fileBlob = new Blob([jsonText], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(fileBlob);

  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "student-budget-backup-" + getTodayDate() + ".json";
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(downloadUrl);

  showMessage("Backup downloaded. Your current data is unchanged.", false);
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
  closeConfirmBox();
  clearMessage();

  const selectedFile = importInput.files[0];
  if (!selectedFile) {
    return;
  }

  if (selectedFile.size > MAX_FILE_SIZE_BYTES) {
    showMessage("The file is too large. Please choose a JSON backup up to 5 MB.", true);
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
      showMessage("This file is not a valid JSON backup.", true);
      importInput.value = "";
      return;
    }

    // Sonra veri alanlarını kontrol et
    if (!isValidAppData(parsedData)) {
      showMessage("This JSON file does not match the Student Budget Manager backup format.", true);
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
    showMessage("The file could not be read. Please try again.", true);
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

  appData = pendingImportData;
  saveData(appData);
  closeConfirmBox();

  showMessage("Backup restored. All transactions and budgets were replaced and saved in this browser.", false);
});

// ------------------------------------------------------------
// 4) İPTAL: Mevcut veriyi koru
// ------------------------------------------------------------
cancelButton.addEventListener("click", function () {
  closeConfirmBox();
  showMessage("Import cancelled. Your current data is unchanged.", false);
});
