import { GoogleGenerativeAI } from "@google/generative-ai";

if (!process.env.GEMINI_API_KEY) {
  throw new Error("GEMINI_API_KEY is not set in environment variables");
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

export const getGeminiModel = () => {
  return genAI.getGenerativeModel({ model: "gemini-pro" });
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
    const result = await model.generateContent(prompts[type]);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error enhancing content:", error);
    throw new Error("Failed to enhance content");
  }
}

export async function chatWithAI(
  message: string,
  context?: string,
): Promise<string> {
  const model = getGeminiModel();

  const prompt = context
    ? `You are a professional resume writing assistant. Context: ${context}\n\nUser question: ${message}\n\nProvide helpful, specific advice for improving their resume.`
    : `You are a professional resume writing assistant. User question: ${message}\n\nProvide helpful, specific advice.`;

  try {
    const result = await model.generateContent(prompt);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Error chatting with AI:", error);
    throw new Error("Failed to get AI response");
  }
}
