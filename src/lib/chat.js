import { getAIClient, MODELS } from "./aiClient.js";

/**
 * General LLM helper matching the hackathon project-integration guide.
 */
export async function generateResponse(messages, model = MODELS.smart) {
  const client = getAIClient();
  if (!client) {
    throw new Error("AI_CREDIT_API_KEY is not configured in .env.local");
  }
  const response = await client.chat.completions.create({
    model,
    messages,
    temperature: 0.4,
    max_tokens: 450,
  });
  return response.choices[0]?.message?.content?.trim() || "";
}

/**
 * Privacy-preserving guidance rewriter.
 * IMPORTANT: Kavach's privacy rule guarantees that ONLY templated guidance
 * text and the chosen language/threat category are sent to the cloud LLM.
 * Raw chats, screenshots, UPI IDs, phone numbers, and handles are NEVER sent.
 */
export async function rewriteGuidanceStep({
  stepText,
  language = "en",
  threatType = "sextortion",
  tone = "calm",
}) {
  const langMap = {
    en: "English (simple, reassuring, short sentences)",
    hi: "Hindi (Devanagari script, simple everyday language, reassuring)",
    te: "Telugu (Telugu script, simple everyday language, reassuring)",
  };
  const targetLang = langMap[language] || langMap.en;

  const messages = [
    {
      role: "system",
      content:
        "You are Kavach's calm first-hour guidance assistant for online sextortion and harassment victims in India. " +
        "Rewrite ONLY the provided generic safety instruction into clear, reassuring, actionable wording in the requested language. " +
        "Do NOT ask for personal details, do NOT give legal advice, and do NOT invent phone numbers or URLs. Keep it under 3 short sentences.",
    },
    {
      role: "user",
      content: `Language: ${targetLang}\nCategory: ${threatType}\nTone: ${tone}\nTemplate step: ${stepText}`,
    },
  ];

  // Use DeepSeek V4 Flash for ultra-low-cost, fast guidance rewrites
  return generateResponse(messages, MODELS.fast);
}
