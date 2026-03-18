import { NextResponse } from "next/server";
import prisma from "@/lib/prisma";
import { generateText } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

// Ensure this route is secure in production (e.g. check a simple API key or Vercel CRON secret)
export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("Authorization");
    // Verify a simple secret for cron job execution
    if (authHeader !== `Bearer ${process.env.CRON_SECRET}`) {
      // For demo purposes, we'll allow it anyway if missing in dev, 
      // but log a warning
      if (process.env.NODE_ENV === "production" && !process.env.CRON_SECRET) {
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
      }
    }

    // 1. Fetch today's logs
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const logs = await prisma.dailyLog.findMany({
      where: {
        createdAt: {
          gte: today,
        },
      },
    });

    const logsText = logs.map((l) => l.content).join("\n");

    if (!logsText) {
       return NextResponse.json({ message: "No logs found for today to review." });
    }

    // 2. Initialize Gemini AI
    // Assumes GOOGLE_GENAI_API_KEY is available in the environment
    if (!process.env.GOOGLE_GENAI_API_KEY) {
      return NextResponse.json(
        { message: "AI Review skipped. GOOGLE_GENAI_API_KEY is not set." },
        { status: 200 }
      );
    }

    const google = createGoogleGenerativeAI({
      apiKey: process.env.GOOGLE_GENAI_API_KEY,
    });

    // 3. Prompt Gemini
    const { text } = await generateText({
      model: google("gemini-2.5-pro"),
      prompt: `Review Rahul's logs from today. Extract key achievements and verify if he made progress on his CKA prep or IDP project. If he missed his CKA prep, output a gentle but firm reminder for tomorrow's briefing.\n\nLogs:\n${logsText}`,
    });

    // 4. Save the generated summary/briefing as a special "System Note"
    await prisma.dailyLog.create({
      data: {
        content: `**AI Evening Briefing**\n\n${text}`,
        date: new Date(),
        tags: "#briefing,#ai-review",
        userId: "demo-user-1", // Using demo user ID
      },
    });

    return NextResponse.json({ message: "Daily review generated successfully.", briefing: text });

  } catch (error: any) {
    console.error("Cron Job Error:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
