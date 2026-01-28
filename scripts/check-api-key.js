require("dotenv").config({ path: ".env.local" });
const { GoogleGenerativeAI } = require("@google/generative-ai");

console.log("🔍 Testing Gemini API Key Access...\n");

if (!process.env.GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY not found in .env.local");
  process.exit(1);
}

console.log("✅ API Key found\n");

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

// List of models to test
const modelsToTest = [
  "gemini-pro",
  "gemini-1.5-pro",
  "gemini-1.5-flash",
  "gemini-2.0-flash",
  "gemini-2.0-flash-exp",
  "gemini-2.0-pro-exp-02-05",
  "text-embedding-004",
];

async function testModels() {
  console.log("Testing which models work with your API key...\n");
  console.log("Model Name                      | Status");
  console.log("--------------------------------|----------\n");

  const workingModels = [];
  const notAvailableModels = [];
  const errorModels = [];

  for (const modelName of modelsToTest) {
    try {
      const model = genAI.getGenerativeModel({ model: modelName });

      // Try a simple test
      const result = await model.generateContent("test");
      const response = await result.response;

      console.log(`✅ ${modelName.padEnd(30)} | WORKS`);
      workingModels.push(modelName);
    } catch (error) {
      const message = error?.message || error?.toString() || "";

      if (
        message.includes("404") ||
        message.includes("not found") ||
        message.includes("not supported")
      ) {
        console.log(`❌ ${modelName.padEnd(30)} | NOT AVAILABLE`);
        notAvailableModels.push(modelName);
      } else if (message.includes("quota") || message.includes("rate")) {
        console.log(`⚠️  ${modelName.padEnd(30)} | RATE LIMITED`);
        workingModels.push(modelName + " (rate limited)");
      } else {
        console.log(`⚠️  ${modelName.padEnd(30)} | ERROR`);
        errorModels.push(modelName);
      }
    }
  }

  console.log("\n" + "=".repeat(50));
  console.log("\n📊 SUMMARY:\n");

  if (workingModels.length > 0) {
    console.log("✅ Working Models:");
    workingModels.forEach((m) => console.log(`   • ${m}`));
    console.log();
  }

  if (notAvailableModels.length > 0) {
    console.log("❌ Not Available (API key doesn't support these):");
    notAvailableModels.forEach((m) => console.log(`   • ${m}`));
    console.log();
  }

  if (errorModels.length > 0) {
    console.log("⚠️  Error Testing:");
    errorModels.forEach((m) => console.log(`   • ${m}`));
    console.log();
  }

  console.log("=".repeat(50));

  if (workingModels.length === 0) {
    console.log(
      "\n❌ ERROR: Your API key doesn't work with any Gemini models!",
    );
    console.log("\n💡 Solutions:");
    console.log(
      "1. Get a new API key from: https://aistudio.google.com/app/apikey",
    );
    console.log(
      "2. Make sure you're using Google AI Studio (not Cloud Console)",
    );
    console.log("3. Update GEMINI_API_KEY in .env.local");
    console.log("4. Restart the dev server\n");
    process.exit(1);
  } else {
    console.log("\n✅ SUCCESS! Your API key works with these models:");
    workingModels.forEach((m) => {
      console.log(`   ✓ ${m}`);
    });
    console.log(
      "\n📝 Use one of these model names in your code (gemini-pro recommended)\n",
    );
    process.exit(0);
  }
}

testModels().catch((error) => {
  console.error("Fatal error:", error.message);
  process.exit(1);
});
