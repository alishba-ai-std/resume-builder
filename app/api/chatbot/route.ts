import { NextRequest, NextResponse } from "next/server";
import { chatWithAI } from "@/lib/gemini";
import { AIChatRequest, AIChatResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    console.log("🔵 Chatbot API called");
    console.log("API Key present:", !!process.env.GEMINI_API_KEY);

    const body: AIChatRequest = await request.json();
    const { message, context } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 },
      );
    }

    console.log("📝 Processing message:", message.substring(0, 50) + "...");
    const response = await chatWithAI(message, context);
    console.log("✅ AI response received");

    const chatResponse: AIChatResponse = {
      response: response.trim(),
    };

    return NextResponse.json(chatResponse);
  } catch (error: any) {
    console.error("Error in chatbot API:", error);

    const errorMessage = error?.message || "Unknown error";
    console.error("Detailed error:", {
      message: errorMessage,
      status: error?.status,
      code: error?.code,
    });

    // Check if it's a model availability issue
    if (
      errorMessage.includes("404") ||
      errorMessage.includes("not found") ||
      errorMessage.includes("not supported")
    ) {
      return NextResponse.json(
        {
          error:
            "AI feature is temporarily unavailable. Please check your API key configuration.",
        },
        { status: 503 },
      );
    }

    // Check for rate limiting
    if (
      errorMessage.includes("quota") ||
      errorMessage.includes("rate") ||
      error?.status === 429
    ) {
      return NextResponse.json(
        { error: "Too many requests. Please wait a moment and try again." },
        { status: 429 },
      );
    }

    return NextResponse.json(
      { error: "Failed to get AI response" },
      { status: 500 },
    );
  }
}
