const stripe = require('stripe')('sk_test_51ABC123XYZ'); // Remplacez par votre clé secrète

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Méthode non autorisée' });
  }

  const { priceId, productName } = req.body;
  let price = 0;

  switch (priceId) {
    case 'price_1': price = 1290; break; // 12,90 €
    case 'price_2': price = 1450; break; // 14,50 €
    case 'price_3': price = 1390; break; // 13,90 €
    default:
      return res.status(400).json({ error: 'Produit invalide' });
  }

  try {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{
        price_data: {
          currency: 'eur',
          product_data: {
            name: productName,
          },
          unit_amount: price,
        },
        quantity: 1,
      }],
      mode: 'payment',
      success_url: 'https://votre-site.com/success', // À personnaliser plus tard
      cancel_url: 'https://votre-site.com/cancel',   // À personnaliser plus tard
    });
    res.status(200).json({ id: session.id });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}