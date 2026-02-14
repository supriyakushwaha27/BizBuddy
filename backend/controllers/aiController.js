import { GoogleGenAI } from "@google/genai";
import Inventory from "../models/Inventory.js";
import Alert from "../models/Alert.js";

export const getRecommendation = async (req, res) => {
  try {
    // Initialize AI HERE (safe)
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });

    const inventory = await Inventory.find();
    const alerts = await Alert.find();

    const prompt = `
You are BizBuddy, an AI assistant.

Give 3 short practical business recommendations.

Inventory:
${JSON.stringify(inventory)}

Alerts:
${JSON.stringify(alerts)}
`;

    const result = await ai.models.generateContent({
      model: "gemini-2.5-flash-lite",
      contents: [{ role: "user", parts: [{ text: prompt }] }],
    });

    res.json({ recommendation: result.text });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "AI failed" });
  }
};
