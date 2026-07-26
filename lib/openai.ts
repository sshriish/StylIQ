import OpenAI from "openai";

// Central OpenAI client used by:
// - clothing recognition (GPT-4o / GPT-4 Vision) on wardrobe uploads
// - the AI stylist chat
// - outfit explanation generation
// Wired up in the wardrobe-upload and AI-chat build phase.
export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});
