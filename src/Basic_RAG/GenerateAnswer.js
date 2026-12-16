import { GoogleGenAI } from "@google/genai";
import "dotenv/config";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
});

export async function generateAnswer(query, context) {
  const response = await ai.models.generateContent({
    model: "gemini-3.5-flash-lite",
    contents: `Answer the user's question using only the supplied context. If the context does not contain the answer, say you don't know based on the provided context. Keep the answer concise.\n\nContext:\n${context}\n\nQuestion:\n${query}`,
  });

  return response.text?.trim() || "I couldn't generate an answer from the provided context.";
}
