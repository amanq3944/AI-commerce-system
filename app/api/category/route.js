import { NextResponse } from "next/server";
import { generateAI } from "@/services/aiService";
import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

export async function POST(req) {

  const body = await req.json();
  const { description } = body;

  const prompt = `Generate product category tags for: ${description}`;

  const aiResponse = await generateAI(prompt);

  await prisma.AILog.create({
    data: {
      module: "category-generator",
      prompt: prompt,
      response: aiResponse
    }
  });

  return NextResponse.json({
    tags: aiResponse
  });
}