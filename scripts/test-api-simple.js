#!/usr/bin/env node

// Load environment variables
const fs = require("fs");
const path = require("path");

const envPath = path.join(__dirname, "..", ".env.local");
const envContent = fs.readFileSync(envPath, "utf-8");

// Parse .env.local manually
const envVars = {};
envContent.split("\n").forEach((line) => {
  if (line && !line.startsWith("#") && line.includes("=")) {
    const [key, ...valueParts] = line.split("=");
    envVars[key.trim()] = valueParts.join("=").trim();
  }
});

const GEMINI_API_KEY = envVars.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
  console.error("❌ GEMINI_API_KEY not found in .env.local");
  process.exit(1);
}

console.log("✅ API Key found");
console.log("Key starts with:", GEMINI_API_KEY.substring(0, 15) + "...\n");

// Now test with the API key
const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

const modelsToTest = [
  "gemini-pro",
  "gemini-1.5-pro",
  "gemini-1.5-flash",
  "gemini-2.0-flash",
];

async function testModels() {
  console.log("🧪 Testing models...\n");

  for (const modelName of modelsToTest) {
    try {
      console.log(`Testing ${modelName}...`);
      const model = genAI.getGenerativeModel({ model: modelName });
      const result = await model.generateContent("hello");
      await result.response;
      console.log(`✅ ${modelName} - WORKS\n`);
      return modelName; // Return first working model
    } catch (error) {
      const msg = error?.message || "";
      if (msg.includes("404")) {
        console.log(`❌ ${modelName} - NOT AVAILABLE\n`);
      } else {
        console.log(`⚠️  ${modelName} - ${msg.substring(0, 80)}...\n`);
      }
    }
  }

  console.log("❌ No models available with this API key!");
  console.log(
    "\n💡 Try getting a new key from: https://aistudio.google.com/app/apikey",
  );
  process.exit(1);
}

testModels().catch(console.error);
