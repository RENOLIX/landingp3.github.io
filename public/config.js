// Réception des commandes de la landing Magigoût.
// Une seule option suffit. Si toutes sont vides, le formulaire n'envoie rien et le dit clairement au visiteur.
window.MAGIGOUT_CONFIG = {
  // Hébergement cPanel (dossier hebergement/) : liste des commandes sur https://www.magimixalgerie.com/magigout/commandes/
  orderEndpoint: "https://www.magimixalgerie.com/magigout/commande.php",
  // URL /exec de l'application Web Google Apps Script (voir tools/google-apps-script.gs) : une ligne par commande dans Google Sheets.
  googleSheetUrl: "",
  // Clé d'accès Web3Forms (https://web3forms.com) : chaque commande arrive par e-mail.
  web3formsAccessKey: "",
  // Numéro WhatsApp au format international, chiffres seulement (ex. 213550000000) : la commande s'ouvre dans WhatsApp, pré-remplie.
  whatsappNumber: ""
};
