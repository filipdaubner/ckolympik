# CK Olympik Trnava – web

Statický web (index.html + JSON v `content/`), editácia cez Decap CMS na `/admin`, hosting Netlify (auto-deploy z GitHubu).

## Ako funguje
- **Obsah** (texty, tím, členovia, partneri, plagáty, kalendár, dokumenty) je v `content/*.json`. Jarka ho mení v `/admin` – každá zmena je commit do GitHubu a Netlify web sám prenasadí.
- **Dokumenty** sa otvárajú lokálne z `dokumenty/`.

## Nasadenie
`git add . && git commit -m "..." && git push` → Netlify nasadí automaticky. Pri vlastnej doméne (ckolympik.sk) nastaviť DNS podľa Netlify.

## Kam siahnuť
- Farby a typografia: `:root` a `<style>` v `index.html`.
- 3D koleso v hlavičke: funkcia `start3d()` v `index.html` (three.js).
