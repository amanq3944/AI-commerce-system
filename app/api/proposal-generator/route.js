import { NextResponse } from "next/server";
import { generateAI } from "@/services/aiService";

export async function POST(req) {
  const { budget, products, audience } = await req.json();

  const prompt = `
Create a marketing proposal.

Budget: ${budget}
Products: ${products}
Target Audience: ${audience}

Give output in this format:

Strategy:
Channels:
Expected Impact:
`;

  const aiResponse = await generateAI(prompt);

  return NextResponse.json({
    result: aiResponse,
  });
}
