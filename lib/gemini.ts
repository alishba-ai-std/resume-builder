import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  console.warn("⚠️  GEMINI_API_KEY is not set. AI features will be disabled.");
}

let genAI: GoogleGenerativeAI | null = null;

if (process.env.GEMINI_API_KEY) {
  try {
    genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
  } catch (error) {
    console.error("Failed to initialize Gemini:", error);
  }
}

export const getGeminiModel = () => {
  if (!genAI) {
    throw new Error("Gemini API is not properly configured");
  }

  // Using gemini-1.5-flash - the stable FREE tier model
  // Free tier limits: 15 requests/min, 1 million tokens/min, 1500 requests/day
  return genAI.getGenerativeModel({
    model: "gemini-2.5-flash-lite",
    generationConfig: {
      temperature: 0.7,
      maxOutputTokens: 1000,
    },
  });
};

export async function enhanceResumeContent(
  content: string,
  type: "experience" | "project" | "skill",
): Promise<string> {
  const model = getGeminiModel();

  const prompts = {
    experience: `Rewrite this resume bullet point to be professional, achievement-focused, and ATS-optimized. Use strong action verbs and quantify results where possible. Keep it concise (1-2 lines):\n\n${content}`,
    project: `Rewrite this project description to highlight technical skills, impact, and results. Make it ATS-friendly and professional:\n\n${content}`,
    skill: `Suggest 5 related technical skills or technologies that complement this skill for a resume:\n\n${content}`,
  };

  try {
    console.log(`🤖 Enhancing ${type} content...`);
    const result = await model.generateContent(prompts[type]);
    const response = await result.response;
    console.log(`✅ Successfully enhanced ${type}`);
    return response.text();
  } catch (error: any) {
    console.error(`❌ Error enhancing ${type}:`, error);

    const errorMessage = error?.message || "";

    if (
      errorMessage.includes("404") ||
      errorMessage.includes("not found") ||
      errorMessage.includes("not supported")
    ) {
      console.error(
        "⚠️  Model not available. The API key might not have access to this model.",
      );
      throw new Error(
        "AI enhancement is currently unavailable. Please verify your API configuration.",
      );
    }

    console.error("Error details:", {
      message: error?.message,
      code: error?.code,
      status: error?.status,
    });
    throw error;
  }
}

export async function chatWithAI(
  message: string,
  context?: string,
): Promise<string> {
  try {
    console.log("🤖 Initializing Gemini model...");
    const model = getGeminiModel();
    console.log("✅ Model initialized");

    const prompt = context
      ? `You are a professional resume writing assistant. Context: ${context}\n\nUser question: ${message}\n\nProvide helpful, specific advice for improving their resume.`
      : `You are a professional resume writing assistant. User question: ${message}\n\nProvide helpful, specific advice.`;

    console.log("📤 Sending to Gemini API...");
    const result = await model.generateContent(prompt);
    console.log("📥 Received response from Gemini");

    const response = await result.response;
    const text = response.text();
    console.log("✅ Successfully got text from response");
    return text;
  } catch (error: any) {
    console.error("❌ Error in chatWithAI:", error);

    // Provide more specific error information
    const errorMessage = error?.message || "";

    if (
      errorMessage.includes("404") ||
      errorMessage.includes("not found") ||
      errorMessage.includes("not supported")
    ) {
      console.error(
        "⚠️  Model not available. This usually means the API key doesn't have access to this model.",
      );
      throw new Error(
        "Model not available. Please verify your Gemini API key has access to the required models.",
      );
    }

    console.error("Error details:", {
      message: error?.message,
      code: error?.code,
      status: error?.status,
    });
    throw error;
  }
}
