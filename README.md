# ResumeX

<div align="center">

<img src="public/logo.png" alt="ResumeX Logo" width="250" />

<br />

![Next.js](https://img.shields.io/badge/Next.js-16.1.5-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue?logo=typescript)
![Firebase](https://img.shields.io/badge/Firebase-12.8-orange?logo=firebase)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.0-38bdf8?logo=tailwindcss)
![License](https://img.shields.io/badge/License-MIT-green)

**A production-ready AI-powered resume builder with multiple templates, real-time preview, and PDF export.**

[Features](#-features) • [Quick Start](#-quick-start) • [Documentation](#-documentation) • [Tech Stack](#-tech-stack)

</div>

---

## ✨ Features

| Feature                     | Description                                              |
| --------------------------- | -------------------------------------------------------- |
| 🔐 **Authentication**       | Email/Password login with role-based access (User/Admin) |
| 📝 **Step-by-Step Builder** | 6-step guided resume creation with real-time validation  |
| 🎨 **5 Templates**          | Modern, Classic, Minimal, Creative, Professional designs |
| 🤖 **AI Enhancement**       | Gemini AI integration for content optimization           |
| 💬 **AI Chatbot**           | Resume writing assistance and suggestions                |
| 📄 **PDF Export**           | High-quality PDF download with template-specific styling |
| 💾 **Auto-Save**            | Automatic saving to Firebase Firestore                   |
| 🔄 **Live Preview**         | Real-time resume preview as you type                     |
| 👨‍💼 **Admin Panel**          | User management and analytics                            |
| 📱 **Responsive**           | Works on desktop, tablet, and mobile                     |

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Firebase account
- Google Gemini API key

### Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/resume-builder.git
cd resume-builder

# Install dependencies
npm install

# Copy environment variables
cp .env.example .env.local

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

### Environment Setup

Edit `.env.local` with your credentials:

```env
# Firebase Configuration
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Gemini API
GEMINI_API_KEY=your_gemini_api_key
```

## 📚 Documentation

| Document                             | Description                                   |
| ------------------------------------ | --------------------------------------------- |
| [Setup Guide](docs/SETUP.md)         | Complete setup and configuration instructions |
| [Architecture](docs/ARCHITECTURE.md) | Project structure and component architecture  |
| [API Reference](docs/API.md)         | API endpoints and data models                 |
| [Deployment](docs/DEPLOYMENT.md)     | Production deployment guide                   |
| [Contributing](docs/CONTRIBUTING.md) | Contribution guidelines                       |

## 🛠 Tech Stack

### Frontend

- **Framework**: Next.js 16.1.5 (App Router, React 19)
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS 4, ShadCN UI
- **Forms**: React Hook Form + Zod validation
- **State**: Zustand
- **Icons**: Lucide React

### Backend & Services

- **Authentication**: Firebase Auth
- **Database**: Firebase Firestore
- **AI**: Google Gemini API
- **PDF Generation**: html2canvas + jsPDF

### Development

- **Linting**: ESLint 9
- **Hosting**: Vercel

## 📁 Project Structure

```
resume/
├── app/                    # Next.js App Router pages
│   ├── api/               # API routes (AI enhance, chatbot)
│   ├── auth/              # Login and signup pages
│   ├── dashboard/         # User dashboard
│   ├── resume-builder/    # Main resume builder
│   └── admin/             # Admin panel
├── components/            # React components
│   ├── forms/            # Form components (6 steps)
│   ├── resume-templates/ # 5 resume templates
│   └── ui/               # ShadCN UI components
├── contexts/             # React contexts (Auth)
├── lib/                  # Utility libraries
│   ├── firebase.ts      # Firebase configuration
│   ├── gemini.ts        # Gemini AI client
│   ├── schemas.ts       # Zod validation schemas
│   └── pdfTemplates.ts  # PDF generation templates
├── store/               # Zustand state management
├── types/               # TypeScript type definitions
└── docs/                # Documentation
```

## 🎨 Resume Templates

| Template         | Style                               | Best For                  |
| ---------------- | ----------------------------------- | ------------------------- |
| **Modern**       | Blue accents, icons, clean layout   | Tech, Creative industries |
| **Classic**      | Centered header, serif font, formal | Traditional, Corporate    |
| **Minimal**      | Ultra-clean, light fonts            | Design, Startups          |
| **Creative**     | Gradient sidebar, bold colors       | Marketing, Arts           |
| **Professional** | Navy header, two-column             | Finance, Legal            |

## 📜 Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run start    # Start production server
npm run lint     # Run ESLint
```

## 🔒 Security

- Firebase Security Rules protect user data
- Server-side API routes for AI calls (API keys never exposed)
- Role-based access control (User/Admin)
- Input validation with Zod schemas

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) - React Framework
- [Firebase](https://firebase.google.com/) - Backend Services
- [ShadCN UI](https://ui.shadcn.com/) - UI Components
- [Google Gemini](https://ai.google.dev/) - AI Services

---

<div align="center">

**Built with ❤️ for Final Year Project**

[⬆ Back to Top](#ai-resume-builder)

</div>
