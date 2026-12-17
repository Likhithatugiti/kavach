import OpenAI from "openai";

export const MODELS = {
  smart: "deepseek/deepseek-v4-pro", // default setup model
  fast: "deepseek/deepseek-v4-flash",
  alternative: "z-ai/glm-5.3-flash",
  mimo: "xiaomi/mimo-v2.6-pro",
  premium: "openai/gpt-5",
};

let _client = null;

export function getAIClient() {
  if (!process.env.AI_CREDIT_API_KEY) {
    return null;
  }
  if (!_client) {
    _client = new OpenAI({
      baseURL: "https://creditclaim.reskilll.com/llm/v1",
      apiKey: process.env.AI_CREDIT_API_KEY,
    });
  }
  return _client;
}
