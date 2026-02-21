import "dotenv/config";

import { GoogleGenAI } from "@google/genai";

const GEMINI_API_KEY = process.env.GOOGLE_GENERATIVE_AI_API_KEY;

export const geminiAiAgent = new GoogleGenAI({
  apiKey: GEMINI_API_KEY,
});
