import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import { generateAI } from "@/services/aiService";

const prisma = new PrismaClient();

export async function POST(req) {

  const body = await req.json();
  const { name, description } = body;

  const prompt = `
  Analyze this product and return JSON format:

  Product: ${name}
  Description: ${description}

  Return:
  {
    category: "",
    subcategory: "",
    filters: []
  }
  `;

  const aiResponse = await generateAI(prompt);

  return NextResponse.json({
    result: aiResponse
  });
}