import { GoogleGenAI } from "@google/genai";
import dotenv from 'dotenv'

dotenv.config()


export const generate = async(prompt,apiKey) => {
  const ai = new GoogleGenAI({apiKey:apiKey});
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash",
    contents: prompt,
  });
  
  return response.text
}