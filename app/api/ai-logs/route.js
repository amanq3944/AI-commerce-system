import { NextResponse } from "next/server"
import prisma from "@/lib/prisma.js"

export async function GET() {

  const logs = await prisma.AILog.findMany({
    orderBy: {
      createdAt: "desc"
    }
  })

  return NextResponse.json({
    logs
  })
}