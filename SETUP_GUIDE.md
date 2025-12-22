# 🚀 AI Resume Builder - Complete Setup Guide

## Table of Contents

1. [Firebase Setup](#firebase-setup)
2. [Gemini API Setup](#gemini-api-setup)
3. [Environment Configuration](#environment-configuration)
4. [Local Development](#local-development)
5. [Vercel Deployment](#vercel-deployment)
6. [Creating Admin User](#creating-admin-user)
7. [Testing](#testing)

---

## 1. Firebase Setup

### Step 1: Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Click "Add project"
3. Enter project name (e.g., "ai-resume-builder")
4. Disable Google Analytics (optional for MVP)
5. Click "Create project"

### Step 2: Enable Authentication

1. In Firebase Console, go to **Build > Authentication**
2. Click "Get started"
3. Under "Sign-in method", enable **Email/Password**
4. Save changes

### Step 3: Create Firestore Database

1. Go to **Build > Firestore Database**
2. Click "Create database"
3. Choose "Start in production mode"
4. Select your preferred location
5. Click "Enable"

### Step 4: Deploy Security Rules

1. In Firestore Database, go to the **Rules** tab
2. Copy the contents from `firestore.rules` file
3. Paste into the rules editor
4. Click "Publish"

### Step 5: Get Firebase Config

1. Go to **Project Settings** (gear icon)
2. Scroll to "Your apps" section
3. Click the web icon `</>`
4. Register app with a nickname
5. Copy the `firebaseConfig` object

---

## 2. Gemini API Setup

### Step 1: Get API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Select your Google Cloud project (or create new one)
5. Copy the API key

### Important Notes:

- Keep your API key secure (never commit to Git)
- The API is free for development with rate limits
- For production, consider setting up billing

---

## 3. Environment Configuration

### Step 1: Create `.env.local` file

In the root directory, create `.env.local`:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_firebase_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project_id.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project_id.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Gemini API (Server-side only - DO NOT share)
GEMINI_API_KEY=your_gemini_api_key_here
```

### Step 2: Verify Configuration

- Replace all placeholder values with your actual credentials
- Double-check no typos in variable names
- Ensure no spaces around `=` signs

---

## 4. Local Development

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Run Development Server

```bash
npm run dev
```

### Step 3: Access the Application

Open [http://localhost:3000](http://localhost:3000)

### Step 4: Test Basic Features

1. **Sign Up**: Create a test user account
2. **Dashboard**: Verify redirect to dashboard
3. **Create Resume**: Start building a resume
4. **AI Features**: Test AI enhancement (requires Gemini API key)
5. **PDF Export**: Download a test resume

---

## 5. Vercel Deployment

### Step 1: Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin your-github-repo-url
git push -u origin main
```

### Step 2: Import to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure project:
   - Framework Preset: Next.js
   - Root Directory: ./
   - Build Command: `npm run build`
   - Output Directory: .next

### Step 3: Add Environment Variables

In Vercel project settings, add all environment variables from `.env.local`:

1. Go to **Settings > Environment Variables**
2. Add each variable:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `GEMINI_API_KEY`

3. For each variable:
   - Select all environments (Production, Preview, Development)
   - Paste the value
   - Click "Add"

### Step 4: Deploy

1. Click "Deploy"
2. Wait for build to complete
3. Visit your live URL

### Step 5: Verify Deployment

- Test authentication
- Create a test resume
- Test AI features
- Download PDF

---

## 6. Creating Admin User

Since there's no UI to set admin role during signup, you need to manually set it in Firestore:

### Method 1: Firebase Console (Recommended)

1. Sign up a new user through the app
2. Go to Firebase Console > Firestore Database
3. Navigate to `users` collection
4. Find the user document by UID
5. Edit the document
6. Change `role` field from `user` to `admin`
7. Save changes

### Method 2: Using Firebase Admin SDK (Advanced)

Create a Node.js script to set admin role:

```javascript
const admin = require("firebase-admin");
// Initialize admin SDK
// Update user role to 'admin'
```

### Verify Admin Access

1. Logout and login with admin user
2. Navigate to `/admin`
3. You should see the admin dashboard

---

## 7. Testing

### Manual Testing Checklist

#### Authentication

- [ ] Sign up with email/password
- [ ] Login with existing account
- [ ] Logout functionality
- [ ] Protected routes redirect to login

#### User Dashboard

- [ ] View list of resumes
- [ ] Create new resume
- [ ] Edit existing resume
- [ ] Delete resume
- [ ] Resumes persist after refresh

#### Resume Builder

- [ ] Navigate through all 6 steps
- [ ] Fill Personal Info (validation works)
- [ ] Add multiple Education entries
- [ ] Add multiple Experience entries
- [ ] Add multiple Skill categories
- [ ] Add multiple Projects
- [ ] Add Certifications (optional)
- [ ] Live preview updates in real-time
- [ ] Switch between templates (Modern/Classic)
- [ ] Save resume (autosave works)

#### AI Features

- [ ] Enhance experience bullet points
- [ ] Enhance project descriptions
- [ ] Open AI chatbot
- [ ] Send messages to chatbot
- [ ] Receive helpful responses

#### PDF Export

- [ ] Download resume as PDF
- [ ] PDF formatting is correct
- [ ] All content is visible in PDF
- [ ] PDF file opens properly

#### Admin Panel (Admin Users Only)

- [ ] Access `/admin` route
- [ ] View all templates
- [ ] Create new template
- [ ] Edit existing template
- [ ] Delete template
- [ ] Toggle template active status

### Common Issues & Solutions

#### Issue: Firebase not connecting

**Solution**: Check environment variables are set correctly

#### Issue: AI enhancement not working

**Solution**: Verify Gemini API key is valid and has quota

#### Issue: PDF download fails

**Solution**: Check for browser console errors, ensure resume has content

#### Issue: Can't access admin panel

**Solution**: Verify user role is set to 'admin' in Firestore

---

## 8. Production Checklist

Before going live:

- [ ] Environment variables are set in Vercel
- [ ] Firebase security rules are deployed
- [ ] Admin user is created
- [ ] Test all features on production URL
- [ ] Custom domain configured (optional)
- [ ] Error tracking setup (optional - Sentry)
- [ ] Analytics setup (optional - Google Analytics)

---

## 9. Maintenance

### Regular Tasks

- Monitor Firebase usage (free tier limits)
- Monitor Gemini API usage
- Backup Firestore data regularly
- Review and update security rules as needed

### Scaling Considerations

- Firebase free tier: 50K reads/day, 20K writes/day
- Gemini free tier: 60 requests/minute
- Vercel free tier: 100GB bandwidth/month

---

## 10. Support

For issues or questions:

- Check the [README.md](README.md)
- Review Firebase/Gemini documentation
- Open an issue on GitHub

---

## Congratulations! 🎉

Your AI Resume Builder is now fully set up and deployed!

**Next Steps:**

1. Share the app with friends for testing
2. Gather feedback
3. Make improvements
4. Add more templates
5. Enhance AI prompts
