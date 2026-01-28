import { NextRequest, NextResponse } from "next/server";
import { enhanceResumeContent } from "@/lib/gemini";
import { AIEnhanceRequest, AIEnhanceResponse } from "@/types";

export async function POST(request: NextRequest) {
  try {
    const body: AIEnhanceRequest = await request.json();
    const { content, type } = body;

    if (!content || !type) {
      return NextResponse.json(
        { error: "Content and type are required" },
        { status: 400 },
      );
    }

    if (!["experience", "project", "skill"].includes(type)) {
      return NextResponse.json(
        { error: "Invalid type. Must be 'experience', 'project', or 'skill'" },
        { status: 400 },
      );
    }

    const enhanced = await enhanceResumeContent(content, type);

    const response: AIEnhanceResponse = {
      enhanced: enhanced.trim(),
    };

    return NextResponse.json(response);
  } catch (error: any) {
    console.error("Error in AI enhance API:", error);

    const errorMessage = error?.message || "Unknown error";
    console.error("Detailed error:", {
      message: errorMessage,
      code: error?.code,
    });

    let userMessage = "Failed to enhance content";
    if (errorMessage.includes("quota")) {
      userMessage = "API quota exceeded. Please try again later.";
    } else if (errorMessage.includes("rate")) {
      userMessage = "Too many requests. Please wait a moment and try again.";
    }

    return NextResponse.json({ error: userMessage }, { status: 500 });
  }
}
