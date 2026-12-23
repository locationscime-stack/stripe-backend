# Backend DysPlay

## Déploiement Render (proxy OCR Mistral)

1. https://dashboard.render.com -> New Web Service -> connecter ce repo
   (render.yaml configure le reste : runtime Node, plan free, build npm install, start npm start)
2. Variable d environnement : MISTRAL_API_KEY = clé depuis https://console.mistral.ai
3. URL obtenue : https://dysplay-backend.onrender.com/api/ocr
4. La copier dans OCR_API dans js/app.js de DysPlay

CORS limité a https://locationscime-stack.github.io
Note : le plan free Render met le service en veille apres ~15 min sans requete ; la 1re requete peut prendre ~30s de reveil.

## Fichiers
- server.js : serveur Express (/api/ocr)
- ocr.js : version serverless (Vercel), alternative
- create-checkout-session.js : Stripe checkout
