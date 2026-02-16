
import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || "";
const ai = new GoogleGenAI({ apiKey });

export async function getSmartInsights(data: any) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `بناءً على البيانات التالية لقطيع الماشية في موريتانيا، قدم 3 نصائح استراتيجية قصيرة ومباشرة للمربي (بالعربية): ${JSON.stringify(data)}`,
      config: {
        systemInstruction: "أنت خبير زراعي وبيطري متخصص في البيئة الموريتانية. قدم نصائح عملية ومباشرة.",
        temperature: 0.7,
      },
    });
    return response.text;
  } catch (error) {
    console.error("Gemini Error:", error);
    return "تعذر الحصول على التحليلات الذكية حالياً. يرجى مراجعة بياناتك يدوياً.";
  }
}
