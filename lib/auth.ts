import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  User,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { auth, db } from "./firebase";

export type UserRole = "user" | "admin";

export interface UserData {
  uid: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

export async function signUp(
  email: string,
  password: string,
  role: UserRole = "user",
): Promise<{ user: User; role: UserRole }> {
  try {
    // Step 1: Create user in Firebase Auth
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const user = userCredential.user;
    console.log("✓ User created in Firebase Auth:", user.uid);

    // Step 2: Store user data in Firestore
    const userData = {
      uid: user.uid,
      email: user.email,
      role: role,
      createdAt: new Date().toISOString(),
    };

    try {
      console.log("Attempting to store user data in Firestore...");
      await setDoc(doc(db, "users", user.uid), userData);
      console.log("✓ User data stored in Firestore:", userData);
    } catch (firestoreError: any) {
      console.error("✗ Firestore write failed:", {
        code: firestoreError.code,
        message: firestoreError.message,
        userData,
      });
      throw firestoreError;
    }

    // Step 3: Cache role in localStorage
    if (typeof window !== "undefined") {
      localStorage.setItem(`user_role_${user.uid}`, role);
      console.log("✓ Role cached in localStorage");
    }

    return { user, role };
  } catch (error: any) {
    console.error("✗ Error during signup:", error);
    throw new Error(error.message || "Failed to create account");
  }
}

export async function signIn(email: string, password: string): Promise<User> {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    return userCredential.user;
  } catch (error: any) {
    throw new Error(error.message);
  }
}

export async function logout(): Promise<void> {
  try {
    await signOut(auth);
  } catch (error: any) {
    throw new Error(error.message);
  }
}

export async function getUserRole(uid: string): Promise<UserRole> {
  try {
    // Check localStorage cache first (instant return)
    if (typeof window !== "undefined") {
      const cachedRole = localStorage.getItem(`user_role_${uid}`);
      if (cachedRole) {
        return cachedRole as UserRole;
      }
    }

    // If not cached, try to fetch from Firestore with retry
    let retries = 0;
    const maxRetries = 3;

    while (retries < maxRetries) {
      try {
        const userDoc = await getDoc(doc(db, "users", uid));
        if (userDoc.exists()) {
          const role = userDoc.data().role as UserRole;
          // Cache the role for future use
          if (typeof window !== "undefined") {
            localStorage.setItem(`user_role_${uid}`, role);
          }
          return role;
        }
        return "user"; // default role
      } catch (error: any) {
        // If offline or connection error, retry with delay
        if (
          error?.message?.includes("offline") ||
          error?.message?.includes("unavailable") ||
          error?.code === "unavailable"
        ) {
          retries++;
          if (retries < maxRetries) {
            // Wait before retrying (exponential backoff)
            await new Promise((resolve) =>
              setTimeout(resolve, 500 * Math.pow(2, retries - 1)),
            );
            continue;
          }
        }
        throw error;
      }
    }

    return "user"; // default role if all retries exhausted
  } catch (error) {
    console.error("Error getting user role:", error);
    // Return default role to allow user to proceed
    return "user";
  }
}

export async function getUserData(uid: string): Promise<UserData | null> {
  try {
    const userDoc = await getDoc(doc(db, "users", uid));
    if (userDoc.exists()) {
      return userDoc.data() as UserData;
    }
    return null;
  } catch (error) {
    console.error("Error getting user data:", error);
    return null;
  }
}
