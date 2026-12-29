<?php
// Liste des commandes, réservée aux administrateurs du WordPress installé à la racine du site.
define('DONOTCACHEPAGE', true); // les extensions de cache ne doivent jamais garder cette page

$wordpress = dirname(__DIR__, 2) . '/wp-load.php';
if (!is_file($wordpress)) {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    exit('Page fermée : WordPress est introuvable.');
}
require $wordpress;
require dirname(__DIR__) . '/stockage.php';

nocache_headers();
header('X-Robots-Tag: noindex, nofollow');

// La connexion WordPress ne vaut que pour l'adresse principale du site (avec www)
$hote = wp_parse_url(home_url(), PHP_URL_HOST);
if (strcasecmp($_SERVER['HTTP_HOST'] ?? '', $hote) !== 0) {
    wp_safe_redirect(home_url('/magigout/commandes/'));
    exit;
}
if (!is_user_logged_in()) {
    auth_redirect(); // page de connexion WordPress, puis retour ici
    exit;
}
if (!current_user_can('manage_options')) {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    exit('Cette page est réservée aux administrateurs du site.');
}

header('X-Frame-Options: DENY');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'");

if (isset($_GET['csv'])) {
    $fichier = fichier_commandes();
    if (!$fichier || !is_file($fichier)) {
        http_response_code(404);
        exit('Aucune commande.');
    }
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="commandes-magigout.csv"');
    readfile($fichier);
    exit;
}

$h = function ($v) { return htmlspecialchars((string) $v, ENT_QUOTES, 'UTF-8'); };
$commandes = array_reverse(lire_commandes());
header('Content-Type: text/html; charset=utf-8');
?>
<!doctype html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Commandes Magigoût</title>
<style>
body { margin: 0; padding: 20px 16px 48px; font: 16px/1.5 system-ui, sans-serif; color: #2a1512; background: #fff; }
main { max-width: 1200px; margin: 0 auto; }
header { display: flex; flex-wrap: wrap; align-items: center; justify-content: space-between; gap: 12px; margin-bottom: 20px; }
h1 { margin: 0; font-size: 24px; }
a { color: #b5130e; }
.csv { padding: 10px 16px; border-radius: 8px; background: #b5130e; color: #fff; font-weight: 600; text-decoration: none; }
.liste { overflow-x: auto; }
table { width: 100%; border-collapse: collapse; }
th, td { padding: 10px 12px; border-bottom: 1px solid #e6dad6; text-align: start; vertical-align: top; }
th { font-size: 14px; color: #6b4a43; white-space: nowrap; }
.fixe { white-space: nowrap; }
</style>
</head>
<body>
<main>
<header>
<h1>Commandes Magigoût (<?= count($commandes) ?>)</h1>
<?php if ($commandes): ?><a class="csv" href="?csv=1">Télécharger pour Excel</a><?php endif; ?>
</header>
<?php if (!$commandes): ?>
<p>Aucune commande pour le moment.</p>
<?php else: ?>
<div class="liste">
<table>
<thead><tr><th>Date</th><th>Nom</th><th>Téléphone</th><th>Pack</th><th>Wilaya</th><th>Commune</th><th>Livraison</th><th>Adresse</th><th>Total</th></tr></thead>
<tbody>
<?php foreach ($commandes as $c): ?>
<tr>
<td class="fixe"><?= $h($c['date']) ?></td>
<td dir="auto"><?= $h($c['nom']) ?></td>
<td class="fixe"><a href="tel:<?= $h(str_replace(' ', '', $c['telephone'])) ?>"><?= $h($c['telephone']) ?></a></td>
<td dir="auto"><?= $h($c['pack']) ?><br><?= $h($c['prix']) ?></td>
<td dir="auto"><?= $h($c['wilaya']) ?></td>
<td dir="auto"><?= $h($c['commune']) ?></td>
<td dir="auto"><?= $h($c['livraison']) ?><br><?= $h($c['prix_livraison']) ?></td>
<td dir="auto"><?= $h($c['adresse']) ?></td>
<td dir="auto"><strong><?= $h($c['total']) ?></strong></td>
</tr>
<?php endforeach; ?>
</tbody>
</table>
</div>
<?php endif; ?>
</main>
</body>
</html>
