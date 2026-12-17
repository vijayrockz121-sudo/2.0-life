const cors = (origin, allowed) => ({
  "Access-Control-Allow-Origin": origin === allowed ? allowed : "null",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
  "Vary": "Origin"
});
export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = cors(origin, env.APP_ORIGIN || "");
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers });
    if (origin !== env.APP_ORIGIN) return Response.json({ error: "Origin not allowed" }, { status: 403, headers });
    const url = new URL(request.url);
    if (url.pathname !== "/api/assist" || request.method !== "POST")
      return Response.json({ error: "Not found" }, { status: 404, headers });
    if (!env.OPENAI_API_KEY || !env.ACCESS_TOKEN)
      return Response.json({ error: "Server is not configured. Add OPENAI_API_KEY and ACCESS_TOKEN secrets." }, { status: 503, headers });
    const auth = request.headers.get("Authorization") || "";
    if (auth !== `Bearer ${env.ACCESS_TOKEN}`)
      return Response.json({ error: "Unauthorized" }, { status: 401, headers });
    let body;
    try { body = await request.json(); } catch { return Response.json({ error: "Invalid JSON" }, { status: 400, headers }); }
    if (typeof body.prompt !== "string" || !body.prompt.trim() || body.prompt.length > 12000)
      return Response.json({ error: "Prompt must be 1–12000 characters." }, { status: 400, headers });
    const input = [
      { role: "developer", content: "You are Second Life 2.0, a careful executive assistant. Give practical, context-aware, evidence-conscious advice. Distinguish facts from assumptions, state uncertainty, do not invent facts, and never claim to have taken actions. For messages, draft rather than send. For financial, legal, medical or safety-critical matters, identify important risks and recommend checking qualified sources. Keep responses structured and concise. The user explicitly approved sending this specific prompt to cloud AI." },
      { role: "user", content: body.prompt.trim() }
    ];
    let response;
    try {
      response = await fetch("https://api.openai.com/v1/responses", {
        method: "POST",
        headers: { "Authorization": `Bearer ${env.OPENAI_API_KEY}`, "Content-Type": "application/json" },
        body: JSON.stringify({ model: env.OPENAI_MODEL || "gpt-6.3-astra", store: false, reasoning: { effort: "medium" }, input, max_output_tokens: 1200 })
      });
    } catch {
      return Response.json({ error: "AI provider could not be reached." }, { status: 502, headers });
    }
    const data = await response.json().catch(() => ({}));
    if (!response.ok) return Response.json({ error: data.error?.message || "AI provider request failed." }, { status: response.status >= 500 ? 502 : response.status, headers });
    const answer = (data.output || []).flatMap(item => item.content || []).filter(part => part.type === "output_text").map(part => part.text).join("\n").trim();
    if (!answer) return Response.json({ error: "The AI returned no text. Please try again." }, { status: 502, headers });
    return Response.json({ answer, model: data.model || env.OPENAI_MODEL || "configured model" }, { headers });
  }
};
