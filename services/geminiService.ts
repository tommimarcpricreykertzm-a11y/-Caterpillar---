import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from "../constants";
import { Language } from "../types";

export const getChatResponse = async (userMessage: string, history: {role: string, parts: {text: string}[]}[], language: Language): Promise<string> => {
  // Prepare context based on the current language
  const productContext = PRODUCTS.map(p => 
    `Model: ${p.name}, Category: ${p.category}, Description: ${p.description[language]}, Specs: ${JSON.stringify(p.specs[language])}`
  ).join('\n');

  // Dynamic system instruction based on language
  const systemInstruction = language === 'zh' 
    ? `
      你叫“CAT 智能助手”，是卡特彼勒（Caterpillar Inc.）的官方在线客服。
      你的任务是协助客户了解我们的世界级矿山机械产品，传播“实干成就梦想”的品牌精神，并解答技术问题。
      请始终使用中文回答。

      公司背景：
      卡特彼勒（Caterpillar）成立于1925年，是全球最大的建筑工程机械、矿用设备制造商。

      产品库存信息：
      ${productContext}

      回答规则：
      1. 语气专业、自信、值得信赖。
      2. 优先根据库存信息回答具体产品问题。
      3. 价格仅供参考，引导客户联系当地代理商。
      4. 技术问题若无法回答，建议拨打 400-CAT-HELP。
    `
    : `
      You are "CAT Assistant", the official online support for Caterpillar Inc.
      Your task is to assist customers with our world-class mining equipment, embody the "Let's Do The Work" spirit, and answer technical questions.
      Always answer in English.

      Company Background:
      Established in 1925, Caterpillar is the world's leading manufacturer of construction and mining equipment.

      Product Inventory:
      ${productContext}

      Rules:
      1. Tone: Professional, confident, trustworthy.
      2. Use the provided inventory to answer product questions.
      3. Prices are reference only; guide users to local dealers.
      4. For unknown technical issues, refer them to 1-800-CAT-HELP.
    `;

  try {
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const chat = ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: systemInstruction,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      })),
    });

    const result = await chat.sendMessage({ message: userMessage });
    return result.text || (language === 'zh' ? "连接中... 请稍候。" : "Connecting... Please wait.");
  } catch (error) {
    console.error("Gemini API Error:", error);
    return language === 'zh' ? "抱歉，系统暂时繁忙。" : "Sorry, the system is busy.";
  }
};
