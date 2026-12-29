// Pixel Meta (son code est dans index.html) : chaque commande enregistrée compte comme un achat,
// au prix du pack, sans la livraison. Ce fichier ne transmet rien sur le client.
// Le script de Meta, lui, envoie le téléphone haché : c'est la « correspondance avancée automatique » du pixel (voir README).

export function trackPurchase(pack) {
  try {
    window.fbq('track', 'Purchase', { value: pack.price, currency: 'DZD', content_name: `Magigoût ${pack.id}`, num_items: 1 })
  } catch {
    // pixel bloqué par le navigateur : la commande, elle, est bien partie
  }
}
