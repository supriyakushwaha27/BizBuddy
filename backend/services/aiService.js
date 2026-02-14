import { GoogleGenAI } from "@google/genai";

export async function getAIAdvice(summary) {
  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const prompt = `
You are OpsAgent AI.

Give 3 SHORT business recommendations.

Risk Score: ${summary.riskScore}
Low stock items: ${summary.lowStockItems.join(", ") || "None"}
Pending payments: ${summary.pendingPayments}
Active staff: ${summary.activeStaff}
`;

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    if (!result?.text) {
      throw new Error("Empty AI response");
    }

    return result.text.trim(); // ⭐ KEEP ORIGINAL FORMAT
  } catch (err) {
    console.log("❌ AI ERROR:", err.message);
    return null; // ⭐ IMPORTANT (not string)
  }
}
