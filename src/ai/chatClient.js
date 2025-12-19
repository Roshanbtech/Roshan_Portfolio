export async function askAssistant({ message, context }) {
  const res = await fetch("/.netlify/functions/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, context }),
  });

  const data = await res.json();
  if (!res.ok) throw new Error(data?.message || "Chat request failed");
  return data.reply;
}
