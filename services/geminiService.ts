
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getAIResponse = async (prompt: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are the Golden Chat AI Assistant. You help with translations, summaries, and predictive text. Always maintain a luxurious, professional tone.",
      }
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The golden gates are currently locked. Please try again later.";
  }
};

export const translateMessage = async (text: string, targetLang: string) => {
  const prompt = `Translate the following text to ${targetLang}. Only return the translated text:\n\n${text}`;
  return getAIResponse(prompt);
};

export const summarizeChat = async (messages: string[]) => {
  const prompt = `Summarize the following chat messages into a concise golden summary:\n\n${messages.join('\n')}`;
  return getAIResponse(prompt);
};
