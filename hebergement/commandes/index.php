<?php
// Liste des commandes. N'affiche rien tant que le dossier n'est pas protégé par un mot de passe dans cPanel.
require dirname(__DIR__) . '/stockage.php';

header('Cache-Control: no-store');
header('X-Robots-Tag: noindex, nofollow');
header('X-Frame-Options: DENY');
header("Content-Security-Policy: default-src 'none'; style-src 'unsafe-inline'");

if (empty($_SERVER['REMOTE_USER']) && empty($_SERVER['REDIRECT_REMOTE_USER'])) {
    http_response_code(403);
    header('Content-Type: text/plain; charset=utf-8');
    exit("Page fermée : protège d'abord ce dossier par un mot de passe dans cPanel (Confidentialité du répertoire).");
}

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
