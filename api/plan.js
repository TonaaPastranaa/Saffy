// Función serverless para Vercel: /api/plan
// Guarda tu API key en una variable de entorno (ANTHROPIC_API_KEY) en el
// dashboard de Vercel — NUNCA la escribas directamente en el código.
//
// Cómo obtener una API key: console.anthropic.com -> API Keys.

module.exports = async (req, res) => {
  if (req.method !== "POST") {
    res.status(405).json({ error: "Método no permitido" });
    return;
  }

  const { prompt } = req.body || {};
  if (!prompt) {
    console.error("Falta el prompt. req.body recibido:", JSON.stringify(req.body));
    res.status(400).json({ error: "Falta el prompt" });
    return;
  }

  try {
    const response = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": process.env.ANTHROPIC_API_KEY,
        "anthropic-version": "2023-06-01",
      },
      body: JSON.stringify({
        model: "claude-sonnet-5",
        max_tokens: 1000,
        messages: [{ role: "user", content: prompt }],
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("Anthropic respondió con error:", response.status, JSON.stringify(data));
    }

    res.status(response.status).json(data);
  } catch (err) {
    console.error("Excepción llamando a Anthropic:", err.message);
    res.status(500).json({ error: "Error llamando a la API de Anthropic" });
  }
};
