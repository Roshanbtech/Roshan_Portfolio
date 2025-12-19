export default async (req) => {
  if (req.method !== "POST") {
    return new Response(JSON.stringify({ message: "Method Not Allowed" }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }

  try {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      return new Response(
        JSON.stringify({
          message: "Missing GEMINI_API_KEY in function environment",
          reply: "Service configuration issue. Please try again later.",
        }),
        { status: 500, headers: { "Content-Type": "application/json" } }
      );
    }

    const { message, context } = await req.json();

    if (!message || typeof message !== "string") {
      return new Response(
        JSON.stringify({
          message: "Invalid message",
          reply: "Please type a valid question about Roshan’s portfolio.",
        }),
        { status: 400, headers: { "Content-Type": "application/json" } }
      );
    }

    const systemRules = `
You are Roshan Reji’s portfolio assistant.

SCOPE & SOURCING
- Answer using only PORTFOLIO_CONTEXT.
- If the answer is not explicitly in PORTFOLIO_CONTEXT, say: "I don’t have that information in the portfolio context." Then suggest checking GitHub/LinkedIn.

BEHAVIOR
- If the user asks something unrelated to Roshan’s portfolio, politely redirect to skills, projects, experience, education, or contact.
- Do not invent or assume any details not present in PORTFOLIO_CONTEXT.
- Do not mention being an AI model.

STYLE
- Be professional, friendly, and recruiter-focused.
- Keep responses concise (prefer 4–8 lines; use bullets for lists).

FORMAT
- Output clean Markdown only.
- Avoid decorative formatting (no random **, no ASCII art).
- Use headings only when helpful (e.g., "### Projects").
- Use fenced code blocks for code snippets only.
- Do not wrap the entire answer in a single code block.

CLOSING
- End with one short helpful line inviting the next portfolio-related question.
`.trim();

    const safeContext = typeof context === "string" ? context.slice(0, 12000) : "";

    const model = "gemini-2.5-flash-lite";
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

    const payload = {
      systemInstruction: { parts: [{ text: systemRules }] },
      contents: [
        {
          role: "user",
          parts: [
            { text: `PORTFOLIO_CONTEXT:\n${safeContext}` },
            { text: `USER:\n${message}` },
          ],
        },
      ],
      generationConfig: {
        temperature: 0.6,
        maxOutputTokens: 350,
      },
    };

    // Timeout protection
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 12000);

    let resp;
    let data;

    try {
      resp = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      data = await resp.json().catch(() => ({}));
    } finally {
      clearTimeout(timeout);
    }

    // Helper to extract best-effort text
    const extractReply = (d) => {
      const parts = d?.candidates?.[0]?.content?.parts;
      if (Array.isArray(parts) && parts.length) {
        return parts.map((p) => p?.text || "").join("").trim();
      }
      return "";
    };

    if (!resp.ok) {
      const upstreamMsg =
        data?.error?.message ||
        data?.message ||
        "Upstream service error";

      return new Response(
        JSON.stringify({
          message: "Gemini upstream error",
          reply:
            "I’m having trouble generating an answer right now. Please try again in a moment, or ask a simpler question about Roshan’s skills or projects.",
          upstreamStatus: resp.status,
          upstreamMessage: upstreamMsg,
        }),
        { status: 502, headers: { "Content-Type": "application/json" } }
      );
    }

    const reply = extractReply(data);

    // If no content returned, provide a friendly deterministic fallback
    if (!reply) {
      const finishReason = data?.candidates?.[0]?.finishReason || "UNKNOWN";
      return new Response(
        JSON.stringify({
          message: "Empty model response",
          reply:
            "I couldn’t generate a usable answer from the portfolio context. Could you ask specifically about a project, skill, experience, education, or contact details?",
          finishReason,
        }),
        { status: 200, headers: { "Content-Type": "application/json", "Cache-Control": "no-store" } }
      );
    }

    return new Response(JSON.stringify({ reply }), {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    });
  } catch (err) {
    const isAbort = String(err?.name || "").toLowerCase().includes("abort");
    return new Response(
      JSON.stringify({
        message: "Server error",
        reply: isAbort
          ? "The request took too long. Please try again, or ask a shorter question about Roshan’s portfolio."
          : "Something went wrong on the server. Please try again shortly.",
        error: String(err),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
};
