import { initializeApp, getApps, getApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import {
  getFirestore,
  initializeFirestore,
  CACHE_SIZE_UNLIMITED,
  Firestore,
  enableNetwork,
  disableNetwork,
} from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID,
};

// Initialize Firebase
const app = getApps().length === 0 ? initializeApp(firebaseConfig) : getApp();
const auth = getAuth(app);

// Initialize Firestore with offline persistence and connection settings
let db: Firestore;
try {
  db = initializeFirestore(app, {
    cacheSizeBytes: CACHE_SIZE_UNLIMITED,
    experimentalForceLongPolling: true, // Use long-polling to avoid WebSocket issues
    experimentalAutoDetectLongPolling: true,
  });
} catch (error) {
  // If already initialized, get the existing instance
  db = getFirestore(app);
}

const storage = getStorage(app);

// Ensure network is enabled immediately and continuously
let networkEnabled = false;
let networkEnablingPromise: Promise<void> | null = null;

export async function ensureNetworkEnabled(): Promise<void> {
  // If already enabling, wait for that promise
  if (networkEnablingPromise) {
    return networkEnablingPromise;
  }

  // If already enabled, don't try again
  if (networkEnabled) {
    return Promise.resolve();
  }

  networkEnablingPromise = (async () => {
    try {
      await enableNetwork(db);
      networkEnabled = true;
      console.log("Firestore network enabled successfully");
    } catch (error: any) {
      console.warn("Error enabling network:", error?.message);
      networkEnabled = false;
      // Retry in 1 second if it failed
      await new Promise((resolve) => setTimeout(resolve, 1000));
      networkEnablingPromise = null;
      return ensureNetworkEnabled();
    }
  })();

  return networkEnablingPromise.finally(() => {
    networkEnablingPromise = null;
  });
}

// Disable network (for cleanup) - NOT used automatically to avoid terminating writes
export async function disableFirestoreNetwork() {
  try {
    await disableNetwork(db);
    networkEnabled = false;
    console.log("Firestore network disabled");
  } catch (error) {
    console.warn("Could not disable network:", error);
  }
}

// Add listener error handling - SIMPLIFIED to only enable, never disable automatically
export function addListenerErrorHandler() {
  if (typeof window !== "undefined") {
    // Ensure network is enabled when component mounts
    ensureNetworkEnabled().catch(console.error);

    // Only re-enable on online event, never disable on offline
    // Firestore handles offline mode automatically without disabling network
    window.addEventListener("online", () => {
      console.log("Browser online - ensuring Firestore network is enabled");
      networkEnabled = false; // Reset flag to force re-enable
      ensureNetworkEnabled().catch(console.error);
    });

    // Removed offline event listener - it was terminating writes mid-flight
    // Firestore SDK handles offline mode automatically with persistence
  }
}

// Try to enable network immediately if in browser
if (typeof window !== "undefined") {
  // Wait for next tick to ensure Firebase is ready
  setTimeout(() => {
    ensureNetworkEnabled().catch(console.error);
  }, 0);
}

export { app, auth, db, storage };
