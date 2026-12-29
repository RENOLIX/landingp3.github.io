<?php
// Emplacement et format du fichier des commandes, partagés par commande.php et commandes/index.php.
// Le fichier est dans le dossier personnel du compte cPanel, hors de public_html : aucune adresse web ne l'ouvre.

const COLONNES = ['date', 'pack', 'prix', 'nom', 'telephone', 'wilaya', 'commune', 'livraison', 'prix_livraison', 'total', 'adresse'];

function fichier_commandes()
{
    if (!preg_match('#^(/home\d*/[^/]+)/#', __DIR__ . '/', $m)) {
        return null;
    }
    return $m[1] . '/commandes-magigout/commandes.csv';
}

function lire_commandes()
{
    $fichier = fichier_commandes();
    if (!$fichier || !is_file($fichier) || !($f = fopen($fichier, 'rb'))) {
        return [];
    }
    flock($f, LOCK_SH);
    $commandes = [];
    fgetcsv($f, 0, ';', '"', ''); // titres
    while (($ligne = fgetcsv($f, 0, ';', '"', '')) !== false) {
        if (count($ligne) === count(COLONNES)) {
            $commandes[] = array_combine(COLONNES, $ligne);
        }
    }
    fclose($f);
    return $commandes;
}
