
import { GoogleGenAI, Chat } from "@google/genai";
import { SYSTEM_INSTRUCTION } from "../constants";

export class GeminiService {
  private ai: GoogleGenAI;
  private chat: Chat;

  constructor() {
    this.ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
    this.chat = this.ai.chats.create({
      model: 'gemini-3-flash-preview',
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
      },
    });
  }

  async sendMessage(message: string) {
    try {
      const response = await this.chat.sendMessage({ message });
      return response.text;
    } catch (error) {
      console.error("Gemini Error:", error);
      return "Xin lỗi, tôi đang gặp chút sự cố kết nối. Bạn vui lòng liên hệ Zalo để được hỗ trợ trực tiếp nhé!";
    }
  }

  async sendMessageStream(message: string, onChunk: (chunk: string) => void) {
    try {
      const response = await this.chat.sendMessageStream({ message });
      for await (const chunk of response) {
        onChunk(chunk.text || '');
      }
    } catch (error) {
      console.error("Gemini Stream Error:", error);
    }
  }
}

export const geminiService = new GeminiService();
