function json(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
    },
  });
}

export function onRequestGet(context) {
  return json({
    ok: true,
    authRequired: true,
    openaiConfigured: Boolean(context.env.OPENAI_API_KEY),
    model: (/^(?:gpt-4\.1-mini(?:-2025-04-14)?|gpt-6-luna)?$/i.test(String(context.env.OPENAI_MODEL || "").trim()) ? "gpt-6-luna" : String(context.env.OPENAI_MODEL).trim()),
  });
}
