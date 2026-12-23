// Proxy OCR Mistral pour DysPlay — la clé API reste côté serveur.
// Déploiement : fonction serverless (Vercel/Netlify), variable d'environnement MISTRAL_API_KEY requise.
module.exports = async (req, res) => {
  res.setHeader('Access-Control-Allow-Origin', 'https://locationscime-stack.github.io');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') { res.status(204).end(); return; }
  if (req.method !== 'POST') { res.status(405).json({ error: 'POST uniquement' }); return; }
  var key = process.env.MISTRAL_API_KEY;
  if (!key) { res.status(500).json({ error: 'MISTRAL_API_KEY non configurée' }); return; }
  var image = req.body && req.body.image;
  if (!image || typeof image !== 'string' || image.indexOf('data:image/') !== 0) {
    res.status(400).json({ error: 'Champ image (data URL) manquant' }); return; }
  try {
    var r = await fetch('https://api.mistralai.com/v1/ocr', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
      body: JSON.stringify({ model: 'mistral-ocr-latest', pages: [{ type: 'image_url', image_url: image }] })
    });
    var data = await r.json();
    if (!r.ok) { res.status(502).json({ error: 'Mistral OCR ' + r.status, detail: data }); return; }
    var text = (data.pages && data.pages[0] && data.pages[0].markdown ? data.pages[0].markdown : '')
      .replace(/\*\*/g, '').replace(/^#{1,6}\s*/gm, '').replace(/^>\s?/gm, '').trim();
    res.status(200).json({ text: text });
  } catch (e) {
    res.status(500).json({ error: 'Erreur proxy : ' + (e && e.message) });
  }
};
