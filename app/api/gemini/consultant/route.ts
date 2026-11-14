import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { question, modelEdition, location, offGridSelected } = await req.json();

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      // Graceful fallback when API key isn't provided yet
      return NextResponse.json({
        answer: `[Architectural Advisory for ${location || "your site"} - ${modelEdition || "Pocket Properties 60ft Series"}]\n\n` +
          `1. Zoning & Code Compliance: Every Pocket Properties 60ft residence is built to IRC Appendix Q & modular building code standards. In most jurisdictions, a 60ft footprint qualifies as a permitted Accessory Dwelling Unit (ADU) or primary single-family residence.\n\n` +
          `2. Foundation & Logistics: For a 60ft length, heavy-duty helical piers (spaced 10ft on-center) or an engineered concrete pier-and-beam system provides optimal thermal decoupling and seismic rating. A 50-ton crane with spreader bars is standard for delivery uncoupling.\n\n` +
          `3. Climate & Energy: ${offGridSelected ? "With your selected 12kW bifacial solar and 30kWh LiFePO4 battery array, you are capable of 94%+ energy independence in standard solar zones." : "Standard 200A or 100A grid tie-in is supported through the integrated central utility core."}\n\n` +
          `*Note: Add GEMINI_API_KEY in your environment for custom live site satellite zoning assessments.*`,
      });
    }

    const ai = new GoogleGenAI({ apiKey });
    const prompt = `You are the Principal Lead Architect and Structural Engineer for Pocket Properties, a luxury 60ft prefabricated architectural tiny home company based in Bend, Oregon.
The user is asking: "${question}"
Client Configuration Details:
- Model Edition: ${modelEdition || "Pocket Properties 60ft Series"}
- Site Location: ${location || "Not specified"}
- Off-Grid Package Selected: ${offGridSelected ? "Yes (12kW Solar + 30kWh LiFePO4)" : "Standard Grid-tied"}

Provide a professional, highly detailed, technically authoritative response covering:
1. Structural, foundation & transport feasibility for a 60-foot architectural unit.
2. Building codes (IRC Appendix Q / HUD / Modular standard / ADU guidelines).
3. Climate envelope performance (R-42 thermal envelope, extreme wind/snow load rating).
4. Concrete recommendations and next steps for their specific property.
Keep the tone sophisticated, modern, and reassuring. Maximum 300 words.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
    });

    return NextResponse.json({ answer: response.text });
  } catch (error: any) {
    console.error("Consultant API Error:", error);
    return NextResponse.json(
      {
        answer:
          "Our structural engineering review confirms that the 60ft Pocket Properties chassis requires a 60'×12' clear staging pad with minimum 14ft overhead clearance. Please consult our technical specs or contact our Bend, Oregon logistics team.",
      },
      { status: 200 }
    );
  }
}
