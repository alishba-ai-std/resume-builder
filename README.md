# AI Resume Builder

A production-ready AI-powered resume builder built with Next.js, Firebase, and Gemini AI for a university Final Year Project.

## Features

- 🔐 **Authentication**: Email/Password login with role-based access (User/Admin)
- 📝 **Resume Builder**: Step-by-step form with real-time validation
- 🎨 **Multiple Templates**: ATS-friendly resume templates (Modern & Classic)
- 🤖 **AI Enhancement**: Gemini AI integration for content optimization
- 💬 **AI Chatbot**: Resume writing assistance
- 📄 **PDF Export**: Download resumes as perfectly formatted PDFs
- 💾 **Autosave**: Automatic saving to Firestore
- 🔄 **Live Preview**: Real-time resume preview as you type
- 👨‍💼 **Admin Panel**: Manage resume templates

## Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, ShadCN UI
- **Forms**: React Hook Form + Zod validation
- **Auth**: Firebase Authentication
- **Database**: Firebase Firestore
- **AI**: Google Gemini API
- **PDF**: html2canvas + jsPDF
- **State Management**: Zustand
- **Hosting**: Vercel

## Getting Started

### Prerequisites

- Node.js 18+
- Firebase account
- Google Gemini API key

### Installation

1. Clone the repository:

```bash
git clone <your-repo-url>
cd resume
```

2. Install dependencies:

```bash
npm install
```

3. Configure environment variables:

Create a `.env.local` file in the root directory:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Gemini API (Server-side only)
GEMINI_API_KEY=your_gemini_api_key
```

4. Set up Firebase:
   - Create a Firebase project at https://console.firebase.google.com
   - Enable Authentication (Email/Password)
   - Create a Firestore database
   - Deploy the security rules from `firestore.rules`

5. Get Gemini API Key:
   - Visit https://makersuite.google.com/app/apikey
   - Create an API key

6. Run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
