# Backend DysPlay

Fonctions serverless (deploiement type Vercel) :

- create-checkout-session.js : Stripe checkout (existant)
- ocr.js : proxy OCR Mistral pour DysPlay

## ocr.js

POST { image: dataUrl } -> { text }

La cle API Mistral est lue dans la variable d environnement MISTRAL_API_KEY (jamais dans le code).

### Deployer
1. Importer ce repo dans Vercel (ou l ajouter au projet existant).
2. Variable d environnement : MISTRAL_API_KEY = cle depuis https://console.mistral.ai
3. L endpoint devient : https://<ton-projet>.vercel.app/api/ocr
4. Copier cette URL dans OCR_API dans js/app.js de DysPlay.

CORS limite a https://locationscime-stack.github.io.
