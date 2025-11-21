import { GoogleGenAI } from "@google/genai";

// Initialize the Gemini API client
// The API key is assumed to be available in process.env.API_KEY
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const generateAdDescription = async (
  productName: string,
  keyFeatures: string,
  category: string
): Promise<string> => {
  try {
    const model = 'gemini-2.5-flash';
    const prompt = `
      You are a professional copywriter for a classified ads platform called "SOOQonline".
      Write a compelling, concise, and professional ad description for the following item.
      
      Product Name: ${productName}
      Category: ${category}
      Key Features/Condition: ${keyFeatures}

      The tone should be persuasive yet honest. Use bullet points for features if appropriate.
      Keep it under 150 words.
      Do not include placeholders like [Insert Phone Number].
    `;

    const response = await ai.models.generateContent({
      model: model,
      contents: prompt,
    });

    return response.text || "Could not generate description. Please try again.";
  } catch (error) {
    console.error("Error generating ad description:", error);
    return "Error generating description. Please write one manually.";
  }
};