const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

async function askGemini(systemPrompt: string, message: string) {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [
          {
            parts: [
              {
                text: `${systemPrompt}\n\nUser: ${message}`
              }
            ]
          }
        ]
      })
    }
  );

  const data = await response.json();

  return data?.candidates?.[0]?.content?.parts?.[0]?.text || "No response";
}

export async function skillsBot(message: string) {
  return askGemini(
    "You are a friendly mentor teaching practical skills and career growth.",
    message
  );
}

export async function pythonBot(message: string) {
  return askGemini(
    "You are an expert Python coding tutor helping beginners clearly.",
    message
  );
}

export async function blenderBot(message: string) {
  return askGemini(
    "You are a highly advanced Blender expert helping with modeling, rendering, animation and workflows.",
    message
  );
}
