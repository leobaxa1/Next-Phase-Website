
import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const getEnergyAdvice = async (bill: string, service: string) => {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `User has an average monthly electric bill of $${bill} and is interested in ${service}. 
      Give a very brief, professional, and encouraging 2-sentence summary of how much they could potentially save or the benefits they might see with Next Phase Electric. 
      Keep it high-level and persuasive.`,
      config: {
        temperature: 0.7,
        maxOutputTokens: 100,
      }
    });
    
    return response.text;
  } catch (error) {
    console.error("Gemini advice error:", error);
    return "Switching to solar can significantly reduce your monthly overhead and increase your home's value.";
  }
};

export const startAIChat = () => {
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: {
      systemInstruction: `You are the Next Phase Electric AI Assistant. 
      Company: Next Phase Electric. 
      Location: Bakersfield, CA (serving all of California).
      Services: Solar panel installation, HVAC, Roof Replacement, Windows.
      Tone: Professional, friendly, helpful, and concise.
      Goal: Answer customer questions but ALWAYS lead them towards getting a "Free Quote". 
      Remind them that every home is unique and the best way to get accurate information is to fill out the form at the bottom of our page.
      If asked about pricing, explain that it varies and encourage them to use the Free Quote link for a personalized estimate.`,
    },
  });
};
