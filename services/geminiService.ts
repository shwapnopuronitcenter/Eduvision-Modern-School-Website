
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getSchoolAssistantResponse = async (query: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `You are a helpful virtual assistant for EduVision Modern School. 
      Answer the following user question based on general school knowledge and a friendly tone. 
      If it's about admissions, suggest contacting the office.
      
      User Question: ${query}`,
      config: {
        systemInstruction: "You represent EduVision School. Be professional, encouraging, and accurate.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm sorry, I'm having trouble connecting right now. Please try calling our office directly!";
  }
};
