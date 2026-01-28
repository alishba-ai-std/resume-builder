# Setup Guide

Complete setup and configuration guide for the AI Resume Builder.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Firebase Setup](#firebase-setup)
- [Gemini AI Setup](#gemini-ai-setup)
- [Local Development](#local-development)
- [Environment Variables](#environment-variables)
- [Database Setup](#database-setup)
- [Creating Admin User](#creating-admin-user)
- [Troubleshooting](#troubleshooting)

---

## Prerequisites

Before you begin, ensure you have:

- **Node.js 18+** - [Download](https://nodejs.org/)
- **npm** or **yarn** or **pnpm**
- **Git** - [Download](https://git-scm.com/)
- **Firebase Account** - [Create one](https://firebase.google.com/)
- **Google Cloud Account** - For Gemini API access

---

## Firebase Setup

### 1. Create a Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click **"Create a project"**
3. Enter project name (e.g., "resume-builder")
4. Disable Google Analytics (optional for this project)
5. Click **"Create project"**

### 2. Enable Authentication

1. In Firebase Console, go to **Build > Authentication**
2. Click **"Get started"**
3. Go to **Sign-in method** tab
4. Enable **Email/Password** provider
5. Click **Save**

### 3. Create Firestore Database

1. Go to **Build > Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in production mode"**
4. Select a region close to your users
5. Click **"Enable"**

### 4. Get Firebase Configuration

1. Go to **Project Settings** (gear icon)
2. Under **"Your apps"**, click the web icon (`</>`)
3. Register your app with a nickname
4. Copy the configuration object:

```javascript
const firebaseConfig = {
  apiKey: "AIza...",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "1:123456789:web:abc123",
};
```

### 5. Deploy Security Rules

The project includes Firestore security rules in `firestore.rules`. Deploy them:

```bash
# Install Firebase CLI
npm install -g firebase-tools

# Login to Firebase
firebase login

# Initialize Firebase in project (select Firestore)
firebase init firestore

# Deploy rules
firebase deploy --only firestore:rules
```

Or copy the rules manually in Firebase Console:

1. Go to **Firestore Database > Rules**
2. Replace with contents of `firestore.rules`
3. Click **Publish**

---

## Gemini AI Setup

### 1. Get API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click **"Create API key"**
3. Select your Google Cloud project (or create one)
4. Copy the generated API key

### 2. API Usage

The Gemini API is used for:

- **Content Enhancement**: Improving resume bullet points
- **AI Chatbot**: Providing resume writing suggestions

The API key is only used server-side in API routes, never exposed to the client.

---

## Local Development

### 1. Clone Repository

```bash
git clone https://github.com/yourusername/resume-builder.git
cd resume-builder
```

### 2. Install Dependencies

```bash
npm install
# or
yarn install
# or
pnpm install
```

### 3. Configure Environment

```bash
# Copy example environment file
cp .env.example .env.local
```

Edit `.env.local` with your credentials (see next section).

### 4. Start Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## Environment Variables

Create a `.env.local` file in the project root:

```env
# Firebase Configuration (Client-side)
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Gemini AI (Server-side only - never exposed to client)
GEMINI_API_KEY=your_gemini_api_key
```

### Variable Descriptions

| Variable                                   | Description           | Where to Find                                                |
| ------------------------------------------ | --------------------- | ------------------------------------------------------------ |
| `NEXT_PUBLIC_FIREBASE_API_KEY`             | Firebase Web API Key  | Firebase Console > Project Settings                          |
| `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`         | Firebase Auth Domain  | Firebase Console > Project Settings                          |
| `NEXT_PUBLIC_FIREBASE_PROJECT_ID`          | Firebase Project ID   | Firebase Console > Project Settings                          |
| `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`      | Storage Bucket URL    | Firebase Console > Project Settings                          |
| `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Messaging Sender ID   | Firebase Console > Project Settings                          |
| `NEXT_PUBLIC_FIREBASE_APP_ID`              | Firebase App ID       | Firebase Console > Project Settings                          |
| `GEMINI_API_KEY`                           | Google Gemini API Key | [Google AI Studio](https://makersuite.google.com/app/apikey) |

---

## Database Setup

### Firestore Collections Structure

The app uses the following Firestore structure:

```
firestore/
├── users/
│   └── {userId}/
│       ├── email: string
│       ├── role: "user" | "admin"
│       ├── createdAt: timestamp
│       └── resumes/
│           └── {resumeId}/
│               ├── title: string
│               ├── templateId: string
│               ├── data: ResumeData
│               ├── createdAt: timestamp
│               └── updatedAt: timestamp
└── templates/
    └── {templateId}/
        ├── name: string
        ├── description: string
        ├── isActive: boolean
        └── createdAt: timestamp
```

### Security Rules

The included `firestore.rules` ensures:

- Users can only read/write their own data
- Admin users have elevated permissions
- All operations require authentication

---

## Creating Admin User

### Method 1: Manual (Firebase Console)

1. Create a regular user account through the app
2. Go to Firebase Console > Firestore Database
3. Find the user document in `users/{userId}`
4. Edit the `role` field from `"user"` to `"admin"`

### Method 2: Script (Recommended)

Create a file `scripts/seed-admin.ts`:

```typescript
import { initializeApp, cert } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";
import { getAuth } from "firebase-admin/auth";

// Initialize with service account
initializeApp({
  credential: cert("./service-account.json"),
});

async function createAdmin(email: string, password: string) {
  const auth = getAuth();
  const db = getFirestore();

  // Create user in Auth
  const user = await auth.createUser({
    email,
    password,
  });

  // Set admin role in Firestore
  await db.collection("users").doc(user.uid).set({
    email,
    role: "admin",
    createdAt: new Date(),
  });

  console.log(`Admin created: ${email}`);
}

createAdmin("admin@example.com", "securepassword123");
```

---

## Troubleshooting

### Common Issues

#### "Firebase: Error (auth/configuration-not-found)"

- Ensure all Firebase environment variables are set correctly
- Check that Email/Password auth is enabled in Firebase Console

#### "PERMISSION_DENIED" in Firestore

- Deploy the security rules from `firestore.rules`
- Ensure user is authenticated before database operations

#### "API key not valid" for Gemini

- Verify your Gemini API key is correct
- Check if the API is enabled in Google Cloud Console
- Ensure `GEMINI_API_KEY` is in `.env.local` (not `.env`)

#### PDF download shows blank

- This is caused by CSS color issues with Tailwind CSS v4
- The templates use inline styles to avoid this
- If modifying templates, use explicit hex colors (e.g., `#111827`)

#### Build fails with TypeScript errors

- Run `npm run build` to see full error output
- Ensure all required environment variables are set
- Check for missing type annotations on recursive functions

### Getting Help

1. Check the [GitHub Issues](https://github.com/yourusername/resume-builder/issues)
2. Review Firebase and Next.js documentation
3. Open a new issue with:
   - Error message
   - Steps to reproduce
   - Environment details

---

## Next Steps

- [Architecture Guide](ARCHITECTURE.md) - Understand the codebase
- [API Reference](API.md) - Learn about API endpoints
- [Deployment Guide](DEPLOYMENT.md) - Deploy to production
