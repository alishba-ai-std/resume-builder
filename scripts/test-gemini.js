require("dotenv").config({ path: ".env.local" });
const { GoogleGenerativeAI } = require("@google/generative-ai");

console.log("🧪 Testing Gemini API...\n");

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY not found in .env.local");
  process.exit(1);
}

console.log("✅ API Key found");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function testGemini() {
  try {
    console.log("\n📝 Attempting to initialize gemini-2.0-flash-exp model...");
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash-exp" });
    console.log("✅ Model initialized successfully");

    console.log("\n📤 Sending test message to Gemini...");
    const result = await model.generateContent(
      "Say hello and confirm you're working properly",
    );

    console.log("📥 Received response");
    const response = await result.response;
    const text = response.text();

    console.log("\n✅ SUCCESS! Gemini is working\n");
    console.log("Response:", text);

    process.exit(0);
  } catch (error) {
    console.error("\n❌ Error testing Gemini API:");
    console.error("Message:", error.message);
    console.error("Code:", error.code);
    console.error("Status:", error.status);
    console.error("\nFull error:", error);

    if (error.message.includes("API_KEY")) {
      console.error("\n💡 Tip: Your API key might be invalid or empty");
    }
    if (error.message.includes("model")) {
      console.error(
        "\n💡 Tip: Try using 'gemini-1.5-flash' instead of 'gemini-2.0-flash-exp'",
      );
    }

    process.exit(1);
  }
}

testGemini();
