export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Metoda nuk lejohet" });
  }

  const { question } = req.body;

  if (!question) {
    return res.status(400).json({ error: "Nuk u dërgua asnjë pyetje." });
  }

  const apiKey = process.env.OPENROUTER_API_KEY;

  if (!apiKey) {
    console.error("OPENROUTER_API_KEY mungon");
    return res.status(500).json({ error: "Server misconfigured" });
  }

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "nvidia/llama-3.1-nemotron-ultra-253b-v1:free",
          messages: [{ role: "user", content: question }],
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Gabim nga OpenRouter:", response.status, errorText);
      return res.status(502).json({ error: "OpenRouter request failed" });
    }

    const data = await response.json();
    const answer =
      data.choices?.[0]?.message?.content?.trim() ||
      "Nuk u mor asnjë përgjigje.";

    res.status(200).json({ answer });
  } catch (error) {
    console.error("Gabim serveri:", error);
    res.status(500).json({ error: "Something went wrong" });
  }
}