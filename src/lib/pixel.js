// Pixel Meta (son code est dans index.html) : chaque commande enregistrée compte comme un achat,
// au prix du pack, sans la livraison. Ni le nom, ni le téléphone, ni l'adresse du client ne sont transmis.

export function trackPurchase(pack) {
  try {
    window.fbq('track', 'Purchase', { value: pack.price, currency: 'DZD', content_name: `Magigoût ${pack.id}`, num_items: 1 })
  } catch {
    // pixel bloqué par le navigateur : la commande, elle, est bien partie
  }
}
