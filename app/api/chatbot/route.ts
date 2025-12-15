import { NextRequest, NextResponse } from "next/server";
import { chatWithAI } from "@/lib/gemini";
import { AIChatRequest, AIChatResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: AIChatRequest = await request.json();
    const { message, context } = body;

    if (!message) {
      return NextResponse.json(
        { error: "Message is required" },
        { status: 400 },
      );
    }

    const response = await chatWithAI(message, context);

    const chatResponse: AIChatResponse = {
      response: response.trim(),
    };

    return NextResponse.json(chatResponse);
  } catch (error) {
    console.error("Error in chatbot API:", error);
    return NextResponse.json(
      { error: "Failed to get AI response" },
      { status: 500 },
    );
  }
}
