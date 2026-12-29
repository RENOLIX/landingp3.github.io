<?php
// Reçoit une commande du formulaire et l'ajoute au fichier des commandes.
require __DIR__ . '/stockage.php';

const ORIGINES = ['https://www.magimixalgerie.com', 'https://magimixalgerie.com', 'https://renolix.github.io'];
const LIMITES = ['pack' => 60, 'prix' => 40, 'nom' => 80, 'wilaya' => 60, 'commune' => 80, 'livraison' => 60, 'prix_livraison' => 40, 'total' => 60, 'adresse' => 250];

header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store');
header('X-Robots-Tag: noindex');
header('Vary: Origin');

function repondre($code, $ok, $erreur = null)
{
    http_response_code($code);
    echo json_encode($erreur ? ['ok' => $ok, 'erreur' => $erreur] : ['ok' => $ok]);
    exit;
}

$origine = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origine !== '') {
    if (!in_array($origine, ORIGINES, true)) {
        repondre(403, false, 'origine');
    }
    header('Access-Control-Allow-Origin: ' . $origine);
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    repondre(405, false, 'methode');
}

$commande = [];
foreach (LIMITES as $champ => $max) {
    $v = $_POST[$champ] ?? '';
    if (!is_string($v) || !preg_match('//u', $v)) {
        repondre(422, false, $champ);
    }
    $v = trim(preg_replace('/[\p{Cc}\s]+/u', ' ', $v));
    if (preg_match('/^.{' . ($max + 1) . '}/us', $v) || ($v === '' && $champ !== 'adresse')) {
        repondre(422, false, $champ);
    }
    // Excel exécuterait une cellule qui commence par l'un de ces signes
    $commande[$champ] = preg_match('/^[=+\-@]/', $v) ? "'" . $v : $v;
}
$tel = $_POST['telephone'] ?? '';
if (!is_string($tel) || !preg_match('/^0[567]\d{8}$/D', $tel)) {
    repondre(422, false, 'telephone');
}
// Les espaces gardent le 0 du début dans Excel
$commande['telephone'] = substr($tel, 0, 4) . ' ' . substr($tel, 4, 2) . ' ' . substr($tel, 6, 2) . ' ' . substr($tel, 8, 2);

$maintenant = new DateTime('now', new DateTimeZone('Africa/Algiers'));
$commande['date'] = $maintenant->format('Y-m-d H:i');

$fichier = fichier_commandes();
if (!$fichier || (!is_dir(dirname($fichier)) && !mkdir(dirname($fichier), 0700, true))) {
    error_log('Magigout : dossier des commandes inaccessible');
    repondre(500, false, 'stockage');
}
$f = fopen($fichier, 'c+b');
if (!$f || !flock($f, LOCK_EX)) {
    error_log('Magigout : fichier des commandes inaccessible');
    repondre(500, false, 'stockage');
}
@chmod($fichier, 0600);

// Un client qui renvoie la même commande dans les 10 minutes (connexion lente) ne crée pas de doublon.
$ligne = [];
foreach (COLONNES as $c) {
    $ligne[] = $commande[$c];
}
fgetcsv($f, 0, ';', '"', '');
while (($ancienne = fgetcsv($f, 0, ';', '"', '')) !== false) {
    if (array_slice($ancienne, 1) === array_slice($ligne, 1)) {
        $quand = DateTime::createFromFormat('Y-m-d H:i', (string) $ancienne[0], new DateTimeZone('Africa/Algiers'));
        if ($quand && $maintenant->getTimestamp() - $quand->getTimestamp() < 600) {
            repondre(200, true);
        }
    }
}

fseek($f, 0, SEEK_END);
$debut = ftell($f);
$ok = true;
if ($debut === 0) {
    $ok = fwrite($f, "\xEF\xBB\xBF") !== false && fputcsv($f, COLONNES, ';', '"', '') !== false; // BOM : Excel lit l'arabe
}
$ok = $ok && fputcsv($f, $ligne, ';', '"', '') !== false && fflush($f);
if (!$ok) {
    ftruncate($f, $debut); // disque plein : pas de ligne à moitié écrite
    error_log('Magigout : commande non enregistrée');
    repondre(500, false, 'stockage');
}
fclose($f);
repondre(200, true);
