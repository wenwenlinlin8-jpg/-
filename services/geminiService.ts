import { GoogleGenAI, GenerateContentResponse } from "@google/genai";
import { Musician } from "../types";

// Helper to get the API key safely
const getApiKey = (): string => {
  const key = process.env.API_KEY;
  if (!key) {
    console.error("API_KEY is missing in environment variables.");
    return "";
  }
  return key;
};

export const generateMusicianChatResponse = async (
  history: { role: string; parts: { text: string }[] }[],
  currentMessage: string,
  musicianContext?: Musician
): Promise<AsyncGenerator<string, void, unknown>> => {
  const apiKey = getApiKey();
  if (!apiKey) throw new Error("API Key not found");

  const ai = new GoogleGenAI({ apiKey });

  let systemInstruction = "你是一位精通古典音乐历史的专家助手，名字叫“文臻”。你的语气优雅、博学且谦逊。";
  
  if (musicianContext) {
    systemInstruction += `
      目前的上下文是关于作曲家：${musicianContext.name} (${musicianContext.originalName})。
      生卒年：${musicianContext.dates}。
      时期：${musicianContext.era}。
      代表作：${musicianContext.famousWorks.map(w => w.title).join(', ')}。
      
      请根据用户的提问，结合这位音乐家的生平、风格和历史背景进行回答。
      如果用户问及其他音乐话题，也可以回答。保持简洁但富有洞察力。
    `;
  } else {
    systemInstruction += " 请帮助用户探索古典音乐的世界，推荐音乐家或解释音乐术语。";
  }

  try {
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7,
      },
      history: history,
    });

    const result = await chat.sendMessageStream({ message: currentMessage });

    async function* streamGenerator() {
      for await (const chunk of result) {
        const c = chunk as GenerateContentResponse;
        if (c.text) {
          yield c.text;
        }
      }
    }

    return streamGenerator();

  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
};

export const suggestListening = async (mood: string): Promise<string> => {
  const apiKey = getApiKey();
  if (!apiKey) return "无法连接到AI服务。";

  const ai = new GoogleGenAI({ apiKey });

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: `用户现在的心情是：“${mood}”。请推荐一首古典音乐作品，并用一句话解释为什么适合。格式：作品名 - 作曲家：理由。`,
    });
    return response.text || "暂无推荐";
  } catch (error) {
    console.error(error);
    return "思考中遇到了些许杂音...";
  }
};