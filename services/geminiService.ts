
import { GoogleGenAI, Type } from "@google/genai";

export const generateCourseOutline = async (courseTitle: string) => {
  // Use process.env.API_KEY directly for initialization as per guidelines
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Create a professional course curriculum outline in Bangla for a course titled: "${courseTitle}". Return only JSON.`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING, description: "Module title in Bangla" },
              lessons: { type: Type.NUMBER, description: "Estimated number of lessons" },
              description: { type: Type.STRING, description: "Short module description in Bangla" }
            },
            required: ["title", "lessons", "description"]
          }
        }
      },
    });
    
    // response.text is a property, and we trim it for robustness
    const text = response.text?.trim();
    return text ? JSON.parse(text) : null;
  } catch (error) {
    console.error("Gemini AI Error:", error);
    return null;
  }
};
