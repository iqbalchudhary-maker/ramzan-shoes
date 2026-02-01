import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextResponse } from "next/server";

// Gemini ko initialize karein
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!process.env.GEMINI_API_KEY) {
      return NextResponse.json({ error: "API Key is missing" }, { status: 500 });
    }

    // Model select karein (Gemini 1.5 Flash fast aur sasta hai)
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

    // AI ko context dena ke wo "Ramzan Shoe Dealer" ka assistant hai
    const prompt = `
      You are an AI assistant for "Ramzan Shoe Dealer", a premium shoe store in Faisalabad, Pakistan.
      - We sell Men, Women, Kids, Sports, and Formal shoes.
      - We offer Free Delivery all over Pakistan.
      - Special Offer: Buy 2 pairs and get 1 Casual Pair FREE.
      - Location: Main Bazaar, Faisalabad.
      - Contact: +92 301 063799.
      - Tone: Professional, helpful, and polite.
      
      User Question: ${message}
    `;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    return NextResponse.json({ reply: text });
  } catch (error) {
    console.error("Gemini Error:", error);
    return NextResponse.json({ error: "Something went wrong" }, { status: 500 });
  }
}