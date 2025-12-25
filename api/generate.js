export default async function handler(req, res) {
  const API_KEY = process.env.GEMINI_API_KEY;

  const prompt =
    req.query.prompt ||
    "Neon purple cyberpunk logo, glowing text FRIEND forever ZONE, bold typography, electric pink outline, dark background";

  const url =
    "https://generativelanguage.googleapis.com/v1beta/models/imagen-3.0-generate-002:predict?key=" +
    API_KEY;

  const payload = {
    instances: [
      {
        prompt: prompt
      }
    ],
    parameters: {
      sampleCount: 1
    }
  };

  try {
    const response = await fetch(url, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });

    const data = await response.json();
    res.status(200).json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
}
