import { GoogleGenAI, Type } from "@google/genai";

// Initialize the client safely.
// Note: In a production environment, never expose keys on the client side directly.
// This is a demo setup as requested.
const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

/**
 * Asks Gemini to recommend a dish based on a vague feeling or ingredients.
 */
export const getAiRecommendation = async (prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    return "请先配置 API Key 才能使用 AI 功能。";
  }

  try {
    const modelId = 'gemini-2.5-flash';
    
    const systemInstruction = `
      你是一个幽默、懂生活的美食家。
      用户会告诉你他们现在的感觉、想吃的口味或者冰箱里剩下的食材。
      请推荐一道菜，并用简短、有趣的一句话描述为什么推荐它。
      格式要求：只返回一段纯文本，不要Markdown格式，像朋友聊天一样。
    `;

    const response = await ai.models.generateContent({
      model: modelId,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
        maxOutputTokens: 150,
      }
    });

    return response.text || "哎呀，我有点饿晕了，想不出来吃什么...";
  } catch (error) {
    console.error("AI Recommendation Error:", error);
    return "网络开小差了，要不你再试一次？";
  }
};

/**
 * Asks Gemini for a quick recipe for a specific dish name.
 */
export const getDishRecipe = async (dishName: string) => {
    if (!process.env.API_KEY) return null;

    try {
        const modelId = 'gemini-2.5-flash';
        const response = await ai.models.generateContent({
            model: modelId,
            contents: `告诉我如何做"${dishName}"。请尽量简单，适合家庭制作。`,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        ingredients: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "食材列表"
                        },
                        instructions: {
                            type: Type.ARRAY,
                            items: { type: Type.STRING },
                            description: "简化的步骤列表"
                        },
                        caloriesEstimate: {
                            type: Type.STRING,
                            description: "预估卡路里 (例如: '约500大卡')"
                        }
                    },
                    required: ["ingredients", "instructions"]
                }
            }
        });

        const jsonText = response.text;
        if (!jsonText) return null;
        return JSON.parse(jsonText);
    } catch (error) {
        console.error("Recipe fetch error", error);
        return null;
    }
}