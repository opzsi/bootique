/* Boo-tique Functions proxy.
   POST /api/tryon -> Gemini image model (gemini-2.5-flash-image).
   The API key comes only from the Functions secret GEMINI_API_KEY.
   Set it with: firebase functions:secrets:set GEMINI_API_KEY
   No key configured -> HTTP 503, and the front end falls back to mock mode.
   The key is never logged and never appears in this repo. */

const { onRequest } = require("firebase-functions/v2/https");

const MODEL = "gemini-2.5-flash-image";

const COSTUME_PROMPTS = {
  vampire: "Dress the person in a classic vampire costume: black cape with a high red-lined collar, formal dark suit, pale elegant makeup, subtle fangs.",
  witch: "Dress the person in a classic witch costume: tall pointed black hat with a purple band, dark robe, subtle green-tinted makeup.",
  zombie: "Dress the person as a classic movie zombie: torn clothes, pale green-grey skin, dark eyes, messy hair.",
  ghost: "Dress the person as a friendly classic ghost: flowing white sheet costume with eye holes, soft glow.",
  pirate: "Dress the person as a classic pirate: tricorn hat, striped shirt, waist sash, eye patch, gold earring.",
  superhero: "Dress the person as a classic superhero: bright cape, bold mask, emblem suit in red and blue.",
  clown: "Dress the person as a classic friendly circus clown: rainbow wig, red nose, colorful ruffled collar, bright makeup.",
  skeleton: "Dress the person as a classic skeleton: black suit printed with white bones, skull face paint.",
};

const KEEP = " Keep the same face, pose, and background. Change only the outfit and Halloween styling. Halloween photo, cinematic light.";

function send(res, status, body) {
  res.set("Access-Control-Allow-Origin", "*");
  res.status(status).json(body);
}

exports.tryon = onRequest({ region: "us-central1", memory: "512MiB", timeoutSeconds: 120 }, async (req, res) => {
  res.set("Access-Control-Allow-Origin", "*");
  res.set("Access-Control-Allow-Headers", "Content-Type");
  res.set("Access-Control-Allow-Methods", "POST, OPTIONS");
  if (req.method === "OPTIONS") {
    res.status(204).send("");
    return;
  }
  if (req.method === "GET") {
    res.status(405).json({ error: "Use POST with imageBase64, mimeType, costumeId." });
    return;
  }
  if (req.method !== "POST") {
    res.status(405).json({ error: "Method not allowed." });
    return;
  }

  const key = process.env.GEMINI_API_KEY;
  if (!key) {
    res.status(503).json({ error: "GEMINI_API_KEY not configured.", mock: true });
    return;
  }

  const body = req.body || {};
  const imageBase64 = body.imageBase64;
  const mimeType = body.mimeType || "image/jpeg";
  const costumeId = body.costumeId;
  if (typeof imageBase64 !== "string" || imageBase64.length < 100 || imageBase64.length > 12 * 1024 * 1024) {
    send(res, 400, { error: "imageBase64 is required and must be a valid image under 12 MB." });
    return;
  }
  if (!COSTUME_PROMPTS[costumeId]) {
    send(res, 400, { error: "Unknown costumeId." });
    return;
  }

  const prompt = COSTUME_PROMPTS[costumeId] + KEEP;
  const url = "https://generativelanguage.googleapis.com/v1beta/models/" + MODEL + ":generateContent?key=" + encodeURIComponent(key);

  let geminiResp;
  try {
    geminiResp = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              { text: prompt },
              { inline_data: { mime_type: mimeType, data: imageBase64 } },
            ],
          },
        ],
        generationConfig: { responseModalities: ["TEXT", "IMAGE"] },
      }),
    });
  } catch (err) {
    send(res, 502, { error: "Could not reach the Gemini API." });
    return;
  }

  if (!geminiResp.ok) {
    send(res, 502, { error: "Gemini API returned HTTP " + geminiResp.status + "." });
    return;
  }

  let data;
  try {
    data = await geminiResp.json();
  } catch (err) {
    send(res, 502, { error: "Gemini API returned an unreadable response." });
    return;
  }

  const parts = (((data.candidates || [])[0] || {}).content || {}).parts || [];
  for (const part of parts) {
    if (part.inlineData && part.inlineData.data) {
      send(res, 200, { imageBase64: part.inlineData.data, mimeType: part.inlineData.mimeType || "image/png" });
      return;
    }
    if (part.inline_data && part.inline_data.data) {
      send(res, 200, { imageBase64: part.inline_data.data, mimeType: part.inline_data.mime_type || "image/png" });
      return;
    }
  }
  send(res, 502, { error: "Gemini returned no image." });
});
