
import { GoogleGenAI } from "@google/genai";
import { SYSTEM_INSTRUCTION } from '../constants';

if (!process.env.API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getGameResponse = async (command: string, context: string): Promise<string> => {
  const model = "gemini-2.5-flash";
  
  const prompt = `
This is the recent history of the game. Use it to understand the current state (location, inventory, etc.):
---
${context}
---

Player Command: ${command}

Your response:
`;

  try {
    const response = await ai.models.generateContent({
        model: model,
        contents: prompt,
        config: {
            systemInstruction: SYSTEM_INSTRUCTION,
            temperature: 0.5,
            topK: 20,
            topP: 0.8,
            thinkingConfig: { thinkingBudget: 0 } // Low latency for game feel
        }
    });

    return response.text.trim();
  } catch (error) {
    console.error("Gemini API error:", error);
    throw new Error("The Zork mainframe is not responding. Please try again later.");
  }
};
