// Voliteľný "múdrejší" chatbot – Cloudflare Worker s Workers AI (bezplatný denný limit, bez karty).
// Po vyčerpaní limitu Cloudflare odpovede zastaví; web sa vtedy vráti k jednoduchým odpovediam a nič sa nezaplatí.
// Nastavenie: pozri README (sekcia Chatbot). Premenné: SITE (https://ckolympik.sk), ALLOW_ORIGIN (rovnaká adresa).
const FALLBACK = "Na túto otázku neviem odpovedať. Zavolaj prosím klubu na 0915 297 641.";
export default {
  async fetch(req, env) {
    const origin = env.ALLOW_ORIGIN || "*";
    const cors = { "Access-Control-Allow-Origin": origin, "Access-Control-Allow-Methods": "POST, OPTIONS", "Access-Control-Allow-Headers": "Content-Type" };
    if (req.method === "OPTIONS") return new Response(null, { headers: cors });
    if (req.method !== "POST") return new Response("Method not allowed", { status: 405, headers: cors });
    let q = "";
    try { q = String((await req.json()).q || "").slice(0, 300).trim(); } catch (_) {}
    if (!q) return Response.json({ error: "empty" }, { status: 400, headers: cors });
    try {
      // Fakty berieme priamo z obsahu webu, takže keď ich Jarka zmení v admine, zmení sa aj chatbot.
      const names = ["settings", "join", "calendar", "team", "docs"];
      const facts = (await Promise.all(names.map(n => fetch(`${env.SITE}/content/${n}.json`).then(r => r.json()).catch(() => ({}))))).map((j, i) => `${names[i]}: ${JSON.stringify(j)}`).join("\n").slice(0, 9000);
      const sys = "Si pomocník cyklistického klubu CK Olympik Trnava. Odpovedaj po slovensky, krátko (max 3 vety), priateľsky. Používaj VÝHRADNE fakty nižšie. Ak odpoveď vo faktoch nie je, povedz to a odporuč zavolať na telefón z kontaktov. Nič si nevymýšľaj (ceny, dátumy, mená). Zákaz tém mimo klubu.\nFAKTY:\n" + facts;
      const out = await env.AI.run("@cf/meta/llama-3.1-8b-instruct", { messages: [{ role: "system", content: sys }, { role: "user", content: q }], max_tokens: 220 });
      const a = String(out.response || "").trim();
      return Response.json({ a: a || FALLBACK }, { headers: cors });
    } catch (e) {
      return Response.json({ error: "ai" }, { status: 503, headers: cors });
    }
  }
};
