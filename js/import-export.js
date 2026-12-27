// ============================================================
// IMPORT & EXPORT SECTION
// Uses loadData(), saveData(), and isValidAppData() from
// data-operations.js.
// ============================================================

// Temporary storage for import data awaiting user confirmation.
let pendingImportData = null;

// ---------- DOM elements ----------

const exportButtonElement = document.getElementById("exportJsonButton");
const importInputElement = document.getElementById("importJsonInput");
const importConfirmBoxElement = document.getElementById("importConfirmBox");
const importConfirmTextElement = document.getElementById("importConfirmText");
const confirmImportButtonElement = document.getElementById("confirmImportButton");
const cancelImportButtonElement = document.getElementById("cancelImportButton");
const importStatusMessageElement = document.getElementById("importExportMessage");

const MAXIMUM_FILE_SIZE_BYTES = 5 * 1024 * 1024; // 5 MB

// Show a status or error message below the cards.
function showImportStatusMessage(text, isError) {
  importStatusMessageElement.textContent = text;
  importStatusMessageElement.className = isError ? "statusMessage isError" : "statusMessage";
  importStatusMessageElement.hidden = false;
}

function clearImportStatusMessage() {
  importStatusMessageElement.textContent = "";
  importStatusMessageElement.hidden = true;
}

function closeImportConfirmationBox() {
  importConfirmBoxElement.hidden = true;
  pendingImportData = null;
  importInputElement.value = "";
}

// ------------------------------------------------------------
// 1) EXPORT: Download all data as a JSON file
// ------------------------------------------------------------
exportButtonElement.addEventListener("click", function () {
  // Other sections may have changed data: always read the latest.
  const currentData = loadData();
  const jsonText = JSON.stringify(currentData, null, 2);
  const fileBlob = new Blob([jsonText], { type: "application/json" });
  const downloadUrl = URL.createObjectURL(fileBlob);

  const link = document.createElement("a");
  link.href = downloadUrl;
  link.download = "student-budget-backup-" + getCurrentDateString() + ".json";
  document.body.appendChild(link);
  link.click();
  link.remove();

  // Revoke the temporary URL after the download starts.
  setTimeout(function () {
    URL.revokeObjectURL(downloadUrl);
  }, 1000);

  showImportStatusMessage("Backup restored. All transactions and budgets were replaced and saved in this browser.", false);
});

// Return today's date as "YYYY-MM-DD" for the backup filename.
function getCurrentDateString() {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return year + "-" + month + "-" + day;
}

// ------------------------------------------------------------
// 2) IMPORT: Read file, validate, then ask for confirmation
// ------------------------------------------------------------
importInputElement.addEventListener("change", function () {
  // Capture the selected file before closeImportConfirmationBox() clears the input.
  const selectedFile = importInputElement.files[0];
  closeImportConfirmationBox();
  clearImportStatusMessage();

  if (!selectedFile) {
    return;
  }

  if (selectedFile.size > MAXIMUM_FILE_SIZE_BYTES) {
    showImportStatusMessage("The file is too large. Please choose a JSON backup up to 5 MB.", true);
    importInputElement.value = "";
    return;
  }

  const fileReader = new FileReader();

  fileReader.onload = function () {
    let parsedData;

    // First check JSON syntax.
    try {
      parsedData = JSON.parse(fileReader.result);
    } catch (error) {
      showImportStatusMessage("This file is not a valid JSON backup.", true);
      importInputElement.value = "";
      return;
    }

    // Then check that the data fields match the app format.
    if (!isValidAppData(parsedData)) {
      showImportStatusMessage("This JSON file does not match the Student Budget Manager backup format.", true);
      importInputElement.value = "";
      return;
    }

    // Valid data: keep it and ask the user for confirmation.
    pendingImportData = parsedData;
    const transactionCount = parsedData.transactions.length;
    const budgetCount = Object.keys(parsedData.monthlyBudgets).length;

    importConfirmTextElement.textContent =
      "Found " + transactionCount + " transactions and " + budgetCount +
      " monthly budgets. Importing will replace all current data in this browser. Continue?";
    importConfirmBoxElement.hidden = false;
  };

  fileReader.onerror = function () {
    showImportStatusMessage("The file could not be read. Please try again.", true);
    importInputElement.value = "";
  };

  fileReader.readAsText(selectedFile);
});

// ------------------------------------------------------------
// 3) CONFIRM: Save current data to localStorage
// ------------------------------------------------------------
confirmImportButtonElement.addEventListener("click", function () {
  if (pendingImportData === null) {
    return;
  }

  saveData(pendingImportData);
  closeImportConfirmationBox();

  // Refresh month/year selectors and re-render all sections.
  populatePeriodSelectors();
  renderApp();

  showImportStatusMessage("Backup restored. All transactions and budgets were replaced and saved in this browser.", false);
});

// ------------------------------------------------------------
// 4) CANCEL: Keep current data
// ------------------------------------------------------------
cancelImportButtonElement.addEventListener("click", function () {
  closeImportConfirmationBox();
  showImportStatusMessage("Import cancelled. Your current data is unchanged.", false);
});