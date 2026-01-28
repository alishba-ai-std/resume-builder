/**
 * Seeder script to create an admin user in Firebase
 * Usage: node scripts/seed-admin.js
 */

require("dotenv").config({ path: ".env.local" });
const admin = require("firebase-admin");
const path = require("path");

// Initialize Firebase Admin SDK
// Make sure you have FIREBASE_SERVICE_ACCOUNT_KEY environment variable set
// or create a service account key and reference it here
let serviceAccount;

if (process.env.FIREBASE_SERVICE_ACCOUNT_KEY) {
  serviceAccount = JSON.parse(process.env.FIREBASE_SERVICE_ACCOUNT_KEY);
} else {
  console.error("❌ FIREBASE_SERVICE_ACCOUNT_KEY environment variable not set");
  console.log(
    "Please set the environment variable with your Firebase service account key",
  );
  process.exit(1);
}

admin.initializeApp({
  credential: admin.credential.cert(serviceAccount),
  projectId: serviceAccount.project_id,
});

const db = admin.firestore();

// Attempt to initialize the database connection
// For some Firebase projects, this may help establish connectivity
if (db._settings.preferRest) {
  console.log("Using REST transport for Firestore");
}

// Verify Firestore connection
console.log("📍 Firestore project ID:", serviceAccount.project_id);

const ADMIN_EMAIL = process.env.ADMIN_EMAIL || "admin@resume-builder.com";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "Admin@12345";

async function seedAdmin() {
  try {
    console.log("🔄 Creating admin user...");
    console.log(`Email: ${ADMIN_EMAIL}`);

    // Check if user already exists
    let userRecord;
    try {
      userRecord = await admin.auth().getUserByEmail(ADMIN_EMAIL);
      console.log(`ℹ️  Admin user already exists: ${userRecord.uid}`);
      console.log("Deleting existing user to recreate...");
      await admin.auth().deleteUser(userRecord.uid);
      console.log("✓ Existing user deleted");
    } catch (getUserError) {
      if (getUserError.code !== "auth/user-not-found") {
        throw getUserError;
      }
      // User doesn't exist, proceed with creation
    }

    // Create user in Firebase Auth
    userRecord = await admin.auth().createUser({
      email: ADMIN_EMAIL,
      password: ADMIN_PASSWORD,
      displayName: "Admin User",
    });

    console.log(`✓ Admin user created in Firebase Auth: ${userRecord.uid}`);

    // Store admin user data in Firestore
    const adminData = {
      uid: userRecord.uid,
      email: ADMIN_EMAIL,
      role: "admin",
      displayName: "Admin User",
      createdAt: new Date().toISOString(),
    };

    try {
      await db.collection("users").doc(userRecord.uid).set(adminData);
      console.log(`✓ Admin user data stored in Firestore`);
    } catch (firestoreError) {
      console.error("\n⚠️  Could not store user in Firestore");
      console.error("Error code:", firestoreError.code);
      console.error("Error message:", firestoreError.message);
      console.error("\nThis usually means:");
      console.error(
        "1. Firestore database hasn't been initialized in Firebase Console",
      );
      console.error("2. Service account doesn't have proper permissions");
      console.error("3. Network connectivity issue with Firebase");
      console.error("4. Firestore rules are too restrictive\n");

      console.log("✓ Firebase Auth user created successfully");
      console.log(
        "✓ You can manually create the Firestore document in Firebase Console",
      );
      console.log("---");
      console.log(`UID: ${userRecord.uid}`);
      console.log(`Email: ${ADMIN_EMAIL}`);
      console.log(`Password: ${ADMIN_PASSWORD}`);
      console.log(`Role: admin`);
      console.log("---\n");

      process.exit(0);
    }

    console.log("\n✅ Admin user seeded successfully!");
    console.log("---");
    console.log(`UID: ${userRecord.uid}`);
    console.log(`Email: ${ADMIN_EMAIL}`);
    console.log(`Password: ${ADMIN_PASSWORD}`);
    console.log(`Role: admin`);
    console.log("---\n");

    process.exit(0);
  } catch (error) {
    console.error("❌ Error during seeding:", error.message);
    console.error("Error details:", {
      code: error.code,
      message: error.message,
    });
    process.exit(1);
  }
}

seedAdmin();
