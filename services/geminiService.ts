
import { GoogleGenAI, Type } from "@google/genai";
import { Tribute } from "../types";

const API_KEY = process.env.API_KEY;

export const generateMoreTributes = async (): Promise<Tribute[]> => {
  if (!API_KEY) {
    console.warn("API_KEY is missing. Returning fallback tributes.");
    return [];
  }

  try {
    const ai = new GoogleGenAI({ apiKey: API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: "Generate 3 short, heartfelt mentor tributes for 'Sue' based on her 'Blue Mountain' painting and the 'NBCOT mountain' metaphor of overcoming obstacles in Occupational Therapy. Keep messages under 25 words.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              from: { type: Type.STRING },
              message: { type: Type.STRING },
              icon: { type: Type.STRING, description: "One of: mountain, palette, heart, star" }
            },
            required: ["id", "from", "message", "icon"]
          }
        }
      }
    });

    const text = response.text;
    if (text) {
      return JSON.parse(text.trim());
    }
    return [];
  } catch (error) {
    console.error("Gemini API Error:", error);
    return [];
  }
};
