// Réception des commandes de la landing Magigoût.
// Remplis au moins une option puis pousse sur GitHub : le site se redéploie tout seul.
// Tant que les trois sont vides, le formulaire n'envoie rien et le dit clairement au visiteur.
window.MAGIGOUT_CONFIG = {
  // URL /exec de l'application Web Google Apps Script (voir tools/google-apps-script.gs) : une ligne par commande dans Google Sheets.
  googleSheetUrl: "",
  // Clé d'accès Web3Forms (https://web3forms.com) : chaque commande arrive par e-mail.
  web3formsAccessKey: "",
  // Numéro WhatsApp au format international, chiffres seulement (ex. 213550000000) : la commande s'ouvre dans WhatsApp, pré-remplie.
  whatsappNumber: ""
};
