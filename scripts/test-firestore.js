require("dotenv").config({ path: ".env.local" });
const admin = require("firebase-admin");

let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
} else {
  console.error("FIREBASE_SERVICE_ACCOUNT_KEY not set");
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: serviceAccount.project_id,
});

const db = admin.firestore();

async function test() {
  try {
    console.log("Testing Firestore connection...");

    // Try to read a collection
    const snapshot = await db.collection("users").limit(1).get();
    console.log("✓ Collection read successful, docs:", snapshot.size);

    // Try to write a test document
    const testRef = db.collection("_test").doc("connection");
    await testRef.set({ test: true, timestamp: new Date() });
    console.log("✓ Document write successful");

    // Clean up
    await testRef.delete();
    console.log("✓ Document delete successful");

    console.log("\n✅ Firestore connection is working!");
    process.exit(0);
  } catch (error) {
    console.error("❌ Firestore error:", error.message);
    console.error("Error code:", error.code);
    process.exit(1);
  }
}

test();
