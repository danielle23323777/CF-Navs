// Minimal temp-Worker repro for CF-Navs diagnosis.
// Throwaway only: it talks to a throwaway D1/KV created per run,
// never to production cf-navs-db / cf-navs-session.
// Routes: / -> "ok", /d1 -> SELECT 1, /kv -> put/get k=v,
// /throw -> throws Error("repro-throw"), else 404.
export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/") {
      return new Response("ok", { status: 200 });
    }
    if (url.pathname === "/d1") {
      const row = await env.DB.prepare("SELECT 1 AS x").first();
      return Response.json({ x: row.x });
    }
    if (url.pathname === "/kv") {
      await env.KV.put("k", "v");
      const v = await env.KV.get("k");
      return Response.json({ k: v });
    }
    if (url.pathname === "/throw") {
      throw new Error("repro-throw");
    }
    return new Response("not found", { status: 404 });
  },
};
