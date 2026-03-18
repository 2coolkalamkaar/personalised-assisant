"use server";

import prisma from "@/lib/prisma";
import { revalidatePath } from "next/cache";

async function ensureDemoUser() {
  const user = await prisma.user.findUnique({
    where: { id: "demo-user-1" }
  });
  if (!user) {
    await prisma.user.create({
      data: {
        id: "demo-user-1",
        name: "Rahul",
        email: "rahul@example.com",
      }
    });
  }
}

export async function saveQuickLog(content: string) {
  if (!content.trim()) return;
  
  await ensureDemoUser();

  await prisma.dailyLog.create({
    data: {
      content,
      date: new Date(),
      tags: "#quicklog",
      userId: "demo-user-1", // Vibe coding fallback
    },
  });

  
  revalidatePath("/");
  revalidatePath("/library");
  revalidatePath("/chronicle");
}

export async function triggerEveningReview() {
  const baseUrl = process.env.NEXTAUTH_URL || "http://localhost:3000";
  try {
    const res = await fetch(`${baseUrl}/api/cron/review`);
    const data = await res.json();
    revalidatePath("/chronicle");
    revalidatePath("/library");
    return data;
  } catch (error) {
    console.error(error);
    return { error: "Failed to trigger review" };
  }
}

export async function addYearlyGoal(title: string) {
  if (!title.trim()) return;
  await ensureDemoUser();
  await prisma.yearlyGoal.create({
    data: {
      title,
      year: new Date().getFullYear(),
      userId: "demo-user-1",
    }
  });
  revalidatePath("/goals");
}

import { generateText } from "ai";
import { createGoogleGenerativeAI } from "@ai-sdk/google";

export async function searchLibrary(query: string) {
  if (!query.trim()) return { text: "Please enter a query." };
  
  if (!process.env.GOOGLE_GENAI_API_KEY) {
    return { text: "AI is not configured. (Missing GOOGLE_GENAI_API_KEY)" };
  }

  const logs = await prisma.dailyLog.findMany({
    orderBy: { createdAt: 'desc' },
    take: 50
  });

  const logsContext = logs.map(l => `[${l.date.toISOString()}] ${l.content}`).join("\n");

  const google = createGoogleGenerativeAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY,
  });

  try {
    const { text } = await generateText({
      model: google("gemini-2.5-pro"),
      prompt: `You are an AI assistant searching through Rahul's personal database of logs. Answer the query based ONLY on the following logs.\n\nLogs:\n${logsContext}\n\nQuery: ${query}`,
    });

    return { text };
  } catch (error: any) {
    return { text: `Error connecting to AI: ${error.message}` };
  }
}
