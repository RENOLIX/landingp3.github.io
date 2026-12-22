// Commandes de la landing Magigoût -> Google Sheets
// 1. Crée une feuille Google, puis Extensions > Apps Script, colle ce fichier et enregistre.
// 2. Déployer > Nouveau déploiement > Application Web : « Exécuter en tant que : moi », « Accès : tout le monde ».
// 3. Copie l'URL qui finit par /exec dans public/config.js (googleSheetUrl) et pousse sur GitHub.
const SHEET_NAME = 'Commandes';
const COLUMNS = ['date', 'pack', 'prix', 'nom', 'telephone', 'wilaya', 'commune', 'livraison', 'prix_livraison', 'total', 'adresse', 'page'];
const HEADERS = ['Date', 'Pack', 'Prix', 'Nom', 'Téléphone', 'Wilaya', 'Commune', 'Livraison', 'Prix livraison', 'Total', 'Adresse', 'Page'];

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const book = SpreadsheetApp.getActiveSpreadsheet();
    const sheet = book.getSheetByName(SHEET_NAME) || book.insertSheet(SHEET_NAME);
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);
    const p = (e && e.parameter) || {};
    // l'apostrophe garde le 0 du numéro de téléphone
    sheet.appendRow(COLUMNS.map((k) => (k === 'telephone' ? "'" : '') + String(p[k] || '')));
    return ContentService.createTextOutput(JSON.stringify({ ok: true })).setMimeType(ContentService.MimeType.JSON);
  } finally {
    lock.releaseLock();
  }
}
