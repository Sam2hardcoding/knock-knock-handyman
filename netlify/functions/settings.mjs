import { getStore } from "@netlify/blobs";

// GET  -> public: returns the saved settings (hours, prices, words)
// POST -> admin only: saves settings. Needs header "Authorization: Bearer <ADMIN_PASSWORD>".
export default async (req) => {
  const store = getStore("site");
  const headers = { "Content-Type": "application/json", "Cache-Control": "no-store" };

  if (req.method === "GET") {
    const data = (await store.get("settings", { type: "json" })) || {};
    return new Response(JSON.stringify(data), { headers });
  }

  if (req.method === "POST") {
    const expected = process.env.ADMIN_PASSWORD || "";
    const given = (req.headers.get("authorization") || "").replace(/^Bearer\s+/i, "");
    if (!expected || given !== expected) return new Response(JSON.stringify({ error: "unauthorized" }), { status: 401, headers });
    let body;
    try { body = await req.json(); } catch { return new Response(JSON.stringify({ error: "bad json" }), { status: 400, headers }); }
    if (body && body.check) {
      const data = (await store.get("settings", { type: "json" })) || {};
      return new Response(JSON.stringify(data), { headers });
    }
    const clean = {};
    for (const k of ["phone","email","hoursline","p1","p2","p3","lede","about1","fine"]) clean[k] = String(body[k] || "").slice(0, 2000);
    clean.hours = {};
    for (const d of ["sun","mon","tue","wed","thu","fri","sat"]) {
      const h = (body.hours && body.hours[d]) || {};
      const ok = (t) => /^\d\d:\d\d$/.test(t);
      clean.hours[d] = { on: !!h.on, from: ok(h.from) ? h.from : "09:00", to: ok(h.to) ? h.to : "18:00" };
    }
    clean.off = Array.isArray(body.off) ? body.off.filter((x) => /^\d{4}-\d\d-\d\d$/.test(x)).slice(0, 200) : [];
    await store.setJSON("settings", clean);
    return new Response(JSON.stringify({ ok: true }), { headers });
  }
  return new Response("Method not allowed", { status: 405 });
};

export const config = { path: "/.netlify/functions/settings" };
