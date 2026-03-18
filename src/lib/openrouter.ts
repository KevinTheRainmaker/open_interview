import { OpenAI } from "openai";

export const getOpenRouterClient = () => {
  const apiKey = process.env.OPENROUTER_API_KEY || "";
  const baseURL = "https://openrouter.ai/api/v1";
  const siteUrl = process.env.OPENROUTER_SITE_URL || "";
  const appName = process.env.OPENROUTER_APP_NAME || "open-interview";

  return new OpenAI({
    apiKey,
    baseURL,
    maxRetries: 5,
    defaultHeaders: {
      "HTTP-Referer": siteUrl,
      "X-Title": appName,
    },
  });
};

export const getOpenRouterModel = () => {
  return process.env.OPENROUTER_MODEL || "openai/gpt-4o-mini";
};
