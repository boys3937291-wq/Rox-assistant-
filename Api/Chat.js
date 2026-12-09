export default async function handler(req, res) {
  const { text } = req.body;
  const r = await fetch("https://openrouter.ai/api/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
    },
    body: JSON.stringify({
      model: "meta-llama/llama-3.3-70b-instruct:free",
      messages: [
        { role: "system", content: "Short Hinglish mein jawab do." },
        { role: "user", content: text },
      ],
    }),
  });
  const data = await r.json();
  res.json({ reply: data.choices?.[0]?.message?.content || "Kuch gadbad hui" });
}
