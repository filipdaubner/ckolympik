# CK Olympik Trnava – web

Statický web (index.html + JSON v `content/`), editácia cez Decap CMS na `/admin`, hosting Netlify (auto-deploy z GitHubu).

## Ako funguje
- **Obsah** (texty, tím, členovia, partneri, plagáty, kalendár, dokumenty) je v `content/*.json`. Jarka ho mení v `/admin` – každá zmena je commit do GitHubu a Netlify web sám prenasadí.
- **Dokumenty** sa otvárajú lokálne z `dokumenty/`.

## Chatbot
Okienko „Opýtaj sa“ vpravo dole. Základ funguje **bez AI a bez poplatkov** – kľúčové slová + údaje z `content/*.json` (kontakt, preteky, partneri, 2 %, dokumenty). Keď nerozumie, odkáže na telefón.

**Voliteľne múdrejší (zadarmo):** `worker/chat.js` je Cloudflare Worker s Workers AI (bezplatný denný limit, nepýta kartu; po vyčerpaní limitu prestane odpovedať a web sa vráti k základným odpovediam – nič sa neplatí).
1. cloudflare.com → Workers & Pages → Create Worker → vložiť obsah `worker/chat.js`.
2. Settings → Bindings → pridať *Workers AI* s názvom `AI`; Variables: `SITE` = `https://ckolympik.sk`, `ALLOW_ORIGIN` = `https://ckolympik.sk`.
3. Adresu workera (napr. `https://olympik-chat.xxx.workers.dev`) vložiť do `content/settings.json` ako `"chat_url": "…"`.
Kým `chat_url` nie je vyplnené, používa sa len základný režim.

## Nasadenie
`git add . && git commit -m "..." && git push` → Netlify nasadí automaticky. Pri vlastnej doméne (ckolympik.sk) nastaviť DNS podľa Netlify.

## Kam siahnuť
- Farby a typografia: `:root` a `<style>` v `index.html`.
- 3D koleso v hlavičke: funkcia `start3d()` v `index.html` (three.js).
