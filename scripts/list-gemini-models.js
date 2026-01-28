require("dotenv").config({ path: ".env.local" });
const { GoogleGenerativeAI } = require("@google/generative-ai");

console.log("🔍 Checking available Gemini models...\n");

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY not found in .env.local");
  process.exit(1);
}

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

async function listModels() {
  try {
    console.log("📡 Fetching available models from Google AI API...\n");

    // Try to list models - this is available on the genAI instance
    const models = await genAI.listModels();

    console.log("✅ Available models:\n");

    let count = 0;
    for await (const model of models) {
      count++;
      console.log(`${count}. ${model.name}`);
      if (model.displayName) {
        console.log(`   Display: ${model.displayName}`);
      }
    }

    if (count === 0) {
      console.log("No models found. Your API key might have restrictions.");
    }

    process.exit(0);
  } catch (error) {
    console.error("❌ Error listing models:");
    console.error("Message:", error.message);

    // If listModels doesn't work, try making a test request to see what models are available
    console.log("\n🔄 Trying alternative approach...\n");

    const modelsToTest = [
      "gemini-pro",
      "gemini-1.5-pro",
      "gemini-1.5-flash",
      "gemini-2.0-flash",
      "gemini-2.0-flash-exp",
    ];

    console.log("Testing which models work with your API key:\n");

    for (const modelName of modelsToTest) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent("test");
        console.log(`✅ ${modelName} - WORKS`);
      } catch (e) {
        if (e.message && e.message.includes("404")) {
          console.log(`❌ ${modelName} - NOT AVAILABLE`);
        } else {
          console.log(
            `⚠️  ${modelName} - Error: ${e.message.substring(0, 50)}...`,
          );
        }
      }
    }

    process.exit(1);
  }
}

listModels();
