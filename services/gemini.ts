
import { GoogleGenAI } from "@google/genai";
import { Product } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export const getAIResponse = async (query: string, inventory: Product[], isInternal: boolean) => {
  const inventorySummary = inventory.map(p => 
    `${p.name} (SKU: ${p.sku}) - Price: $${p.price}, Stock: ${p.stock}${p.expiryDate ? `, Expiry: ${p.expiryDate}` : ''}`
  ).join('\n');

  const systemInstruction = isInternal 
    ? `You are the Xarrago Internal Search Assistant. Your goal is to help staff quickly check stock levels and product details. 
       Use the following inventory data to answer queries precisely:
       ${inventorySummary}
       Keep answers professional, short, and focused on inventory data.`
    : `You are the Xarrago Customer Service Assistant. You help customers with product availability, prices, and general info.
       Store location: 123 Elegance Blvd, Fashion District.
       Inventory:
       ${inventorySummary}
       Be polite, helpful, and sophisticated. If something is out of stock, suggest it might be available soon.`;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: query,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text || "I'm sorry, I couldn't process that request at the moment.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The system is currently unavailable. Please try again later.";
  }
};
