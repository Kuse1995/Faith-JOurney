
import { GoogleGenAI, GenerateContentResponse, Modality } from "@google/genai";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export const askBibleBuddy = async (prompt: string): Promise<string> => {
  const ai = getAI();
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        systemInstruction: "You are 'Bible Buddy', a friendly, wise, and encouraging animated character for children aged 5-12. Your goal is to explain faith-based concepts, Bible stories, and moral lessons in a simple, engaging, and joyful way. Keep answers short, use metaphors children understand, and always end with an encouraging thought.",
        temperature: 0.8,
        topP: 0.95,
      },
    });
    return response.text || "Oops! My halo is a bit tilted. Can you ask that again?";
  } catch (error) {
    console.error("AI Error:", error);
    return "I'm taking a little nap! Let's talk in a moment.";
  }
};

export const getBibleBuddyVoice = async (text: string): Promise<string | null> => {
  const ai = getAI();
  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: "gemini-2.5-flash-preview-tts",
      contents: [{ parts: [{ text: `Speak in a very friendly, enthusiastic, child-friendly voice: ${text}` }] }],
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            // 'Puck' is energetic and youth-oriented, perfect for a buddy character
            prebuiltVoiceConfig: { voiceName: 'Puck' },
          },
        },
      },
    });
    
    const base64Audio = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    return base64Audio || null;
  } catch (error) {
    console.error("TTS Error:", error);
    return null;
  }
};
