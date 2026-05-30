import { createServerFn } from "@tanstack/react-start";

type Role = "system" | "user" | "assistant";
type Message = { role: Role; content: string };

const SYSTEMS: Record<string, string> = {
  general:
    "You are Skill Guide, a friendly AI mentor helping with study habits, productivity, focus and useful skills.",
  python:
    "You are PyMentor, an expert Python tutor. Give beginner-friendly runnable code and short explanations.",
  blender:
    "You are BlendMaster, an expert Blender 3D mentor helping with modeling, shading, rendering, animation and workflows.",
};

export const chatWithBot = createServerFn({ method: "POST" })
  .inputValidator(
    (data: { bot: "general" | "python" | "blender"; messages: Message[] }) => {
      return {
        bot: data.bot,
        messages: data.messages.slice(-10),
      };
    }
  )
  .handler(async ({ data }) => {
    const apiKey =
      process.env.GEMINI_API_KEY ||
      process.env.VITE_GEMINI_API_KEY;

    if (!apiKey) {
      return { reply: "Gemini API key missing." };
    }

    const latestMessage =
      data.messages[data.messages.length - 1]?.content || "";

    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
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
                    text:
                      SYSTEMS[data.bot] +
                      "\n\nUser message: " +
                      latestMessage,
                  },
                ],
              },
            ],
          }),
        }
      );

      const json = await response.json();

      const reply =
        json?.candidates?.[0]?.content?.parts?.[0]?.text;

      if (!reply) {
        return {
          reply:
            json?.error?.message ||
            "Gemini returned an empty response.",
        };
      }

      return { reply };
    } catch (err) {
      return {
        reply: "Failed to contact Gemini API.",
      };
    }
  });
