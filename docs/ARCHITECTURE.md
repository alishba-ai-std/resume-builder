# Architecture Guide

Detailed documentation of the AI Resume Builder's architecture, component structure, and data flow.

## Table of Contents

- [Overview](#overview)
- [Directory Structure](#directory-structure)
- [Core Components](#core-components)
- [Data Flow](#data-flow)
- [State Management](#state-management)
- [Authentication Flow](#authentication-flow)
- [Resume Builder Flow](#resume-builder-flow)
- [Template System](#template-system)
- [PDF Generation](#pdf-generation)

---

## Overview

The AI Resume Builder follows a modern React architecture with:

- **Next.js App Router** for routing and API
- **Component-based design** with separation of concerns
- **Zustand** for client-side state management
- **Firebase** for authentication and database
- **Server-side API routes** for AI integration

```
┌─────────────────────────────────────────────────────────────┐
│                         Client                              │
│  ┌─────────────┐  ┌──────────────┐  ┌────────────────────┐ │
│  │   Pages     │  │  Components  │  │  Zustand Store     │ │
│  │  (App Dir)  │◄─┤  (React)     │◄─┤  (Resume State)    │ │
│  └─────────────┘  └──────────────┘  └────────────────────┘ │
│         │                │                    │            │
└─────────┼────────────────┼────────────────────┼────────────┘
          │                │                    │
          ▼                ▼                    ▼
┌─────────────────────────────────────────────────────────────┐
│                      API Routes                              │
│  ┌───────────────────┐  ┌───────────────────────────────┐   │
│  │  /api/ai/enhance  │  │  /api/chatbot                 │   │
│  └───────────────────┘  └───────────────────────────────┘   │
└─────────────────────────────────────────────────────────────┘
          │                              │
          ▼                              ▼
┌─────────────────────┐    ┌─────────────────────────────────┐
│  Google Gemini API  │    │  Firebase                       │
│  (AI Enhancement)   │    │  ┌─────────┐  ┌──────────────┐ │
└─────────────────────┘    │  │  Auth   │  │  Firestore   │ │
                           │  └─────────┘  └──────────────┘ │
                           └─────────────────────────────────┘
```

---

## Directory Structure

```
resume/
├── app/                          # Next.js App Router
│   ├── layout.tsx               # Root layout with providers
│   ├── page.tsx                 # Landing page
│   ├── globals.css              # Global styles
│   │
│   ├── api/                     # Server-side API routes
│   │   ├── ai/enhance/route.ts  # AI content enhancement
│   │   └── chatbot/route.ts     # AI chatbot endpoint
│   │
│   ├── auth/                    # Authentication pages
│   │   ├── login/page.tsx       # Login page
│   │   └── signup/page.tsx      # Signup page
│   │
│   ├── dashboard/page.tsx       # User dashboard
│   ├── resume-builder/page.tsx  # Main resume builder
│   ├── admin/page.tsx           # Admin panel
│   │
│   └── [static pages]/          # About, Contact, etc.
│
├── components/                   # React components
│   ├── forms/                   # Resume form components
│   │   ├── PersonalInfoForm.tsx
│   │   ├── EducationForm.tsx
│   │   ├── ExperienceForm.tsx
│   │   ├── SkillsForm.tsx
│   │   ├── ProjectsForm.tsx
│   │   └── CertificationsForm.tsx
│   │
│   ├── resume-templates/        # Resume template components
│   │   ├── index.tsx            # Template switcher
│   │   ├── ModernTemplate.tsx
│   │   ├── ClassicTemplate.tsx
│   │   ├── MinimalTemplate.tsx
│   │   ├── CreativeTemplate.tsx
│   │   └── ProfessionalTemplate.tsx
│   │
│   ├── ui/                      # ShadCN UI components
│   │   ├── button.tsx
│   │   ├── card.tsx
│   │   ├── dialog.tsx
│   │   ├── form.tsx
│   │   ├── input.tsx
│   │   └── ...
│   │
│   ├── AIChatbot.tsx            # AI chatbot component
│   ├── Header.tsx               # Site header
│   ├── Footer.tsx               # Site footer
│   ├── ProtectedRoute.tsx       # Auth guard component
│   └── Stepper.tsx              # Multi-step form stepper
│
├── contexts/                     # React contexts
│   └── AuthContext.tsx          # Authentication context
│
├── lib/                          # Utility libraries
│   ├── firebase.ts              # Firebase initialization
│   ├── gemini.ts                # Gemini AI client
│   ├── schemas.ts               # Zod validation schemas
│   ├── pdfTemplates.ts          # PDF HTML templates
│   └── utils.ts                 # Utility functions
│
├── store/                        # State management
│   └── resumeStore.ts           # Zustand resume store
│
├── types/                        # TypeScript definitions
│   └── index.ts                 # All type definitions
│
└── public/                       # Static assets
```

---

## Core Components

### Forms (`components/forms/`)

Each form corresponds to a step in the resume builder:

| Component            | Step | Data Type         |
| -------------------- | ---- | ----------------- |
| `PersonalInfoForm`   | 1    | `PersonalInfo`    |
| `EducationForm`      | 2    | `Education[]`     |
| `ExperienceForm`     | 3    | `Experience[]`    |
| `SkillsForm`         | 4    | `Skill[]`         |
| `ProjectsForm`       | 5    | `Project[]`       |
| `CertificationsForm` | 6    | `Certification[]` |

**Key Features:**

- React Hook Form for form state
- Zod schemas for validation
- AI enhancement buttons
- Add/remove multiple items

### Resume Templates (`components/resume-templates/`)

All templates render the same `ResumeData` with different styles:

```tsx
interface TemplateProps {
  data: ResumeData;
}

export function ModernTemplate({ data }: TemplateProps) {
  // Render resume with Modern styling
}
```

**Important:** Templates use inline styles (not Tailwind classes) to ensure correct PDF rendering and avoid dark mode issues.

### UI Components (`components/ui/`)

ShadCN UI components customized for the project:

- `Button` - Primary, secondary, outline variants
- `Card` - Content containers
- `Dialog` - Modal dialogs
- `Form` - Form primitives with validation
- `Input`, `Textarea`, `Select` - Form inputs
- `Tabs` - Tabbed interfaces

---

## Data Flow

### Resume Data Structure

```typescript
interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
}
```

### Data Flow Diagram

```
┌──────────────┐     ┌──────────────┐     ┌──────────────┐
│   Form       │────▶│  Zustand     │────▶│  Firestore   │
│   Component  │     │  Store       │     │  Database    │
└──────────────┘     └──────────────┘     └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │   Template   │
                     │   Preview    │
                     └──────────────┘
                            │
                            ▼
                     ┌──────────────┐
                     │   PDF        │
                     │   Export     │
                     └──────────────┘
```

---

## State Management

### Zustand Store (`store/resumeStore.ts`)

The resume store manages all resume-related state:

```typescript
interface ResumeStore {
  // Data
  data: ResumeData;
  templateId: string;
  resumeTitle: string;
  resumeId: string | null;
  userId: string | null;

  // Status
  isSaving: boolean;
  isLoading: boolean;

  // Actions
  updatePersonalInfo: (info: PersonalInfo) => void;
  setEducation: (education: Education[]) => void;
  setExperience: (experience: Experience[]) => void;
  setSkills: (skills: Skill[]) => void;
  setProjects: (projects: Project[]) => void;
  setCertifications: (certifications: Certification[]) => void;

  setTemplateId: (id: string) => void;
  setResumeTitle: (title: string) => void;

  // Persistence
  saveToFirestore: () => Promise<void>;
  loadFromFirestore: (resumeId: string, userId: string) => Promise<void>;
  resetStore: () => void;
}
```

### Why Zustand?

- Simple, minimal boilerplate
- No providers needed
- Works with React Server Components
- Easy persistence integration

---

## Authentication Flow

### AuthContext (`contexts/AuthContext.tsx`)

Provides authentication state throughout the app:

```typescript
interface AuthContextType {
  user: User | null;
  userRole: UserRole | null;
  loading: boolean;
  signUp: (email: string, password: string) => Promise<void>;
  signIn: (email: string, password: string) => Promise<void>;
  signOut: () => Promise<void>;
}
```

### Flow Diagram

```
┌─────────────┐     ┌─────────────────┐     ┌─────────────┐
│   Login     │────▶│  Firebase Auth  │────▶│  Get User   │
│   Form      │     │  signIn()       │     │  Role       │
└─────────────┘     └─────────────────┘     └─────────────┘
                                                   │
                           ┌───────────────────────┘
                           ▼
                    ┌─────────────────┐
                    │  Redirect to    │
                    │  Dashboard or   │
                    │  Admin Panel    │
                    └─────────────────┘
```

### Protected Routes

The `ProtectedRoute` component guards authenticated pages:

```tsx
<ProtectedRoute requireRole="user">
  <DashboardPage />
</ProtectedRoute>

<ProtectedRoute requireRole="admin">
  <AdminPage />
</ProtectedRoute>
```

---

## Resume Builder Flow

### Step-by-Step Process

```
Step 1: Personal Info
    │
    ▼
Step 2: Education (add multiple)
    │
    ▼
Step 3: Experience (add multiple)
    │
    ▼
Step 4: Skills (categories)
    │
    ▼
Step 5: Projects (add multiple)
    │
    ▼
Step 6: Certifications (add multiple)
    │
    ▼
Completion Dialog
    │
    ├──▶ Download PDF
    │
    └──▶ Go to Dashboard
```

### Auto-Save Behavior

- Data saves to Firestore after each step
- Manual save button in navbar
- Resume loads from Firestore on page load

---

## Template System

### Available Templates

| ID             | Name         | Description                       |
| -------------- | ------------ | --------------------------------- |
| `modern`       | Modern       | Blue accents, icons, clean layout |
| `classic`      | Classic      | Centered header, serif font       |
| `minimal`      | Minimal      | Ultra-clean, light fonts          |
| `creative`     | Creative     | Gradient sidebar, bold colors     |
| `professional` | Professional | Navy header, two-column           |

### Template Switching

```tsx
// components/resume-templates/index.tsx
export function ResumeTemplate({ templateId, data }: Props) {
  switch (templateId) {
    case "modern":
      return <ModernTemplate data={data} />;
    case "classic":
      return <ClassicTemplate data={data} />;
    case "minimal":
      return <MinimalTemplate data={data} />;
    case "creative":
      return <CreativeTemplate data={data} />;
    case "professional":
      return <ProfessionalTemplate data={data} />;
    default:
      return <ModernTemplate data={data} />;
  }
}
```

### Styling Guidelines

**Critical:** Use inline styles with explicit colors:

```tsx
// ✅ Correct - inline styles
<h1 style={{ color: '#111827', fontSize: '24px' }}>Name</h1>

// ❌ Wrong - Tailwind classes (affected by dark mode)
<h1 className="text-gray-900 text-2xl">Name</h1>
```

---

## PDF Generation

### Process Overview

```
┌─────────────────┐
│  Resume Data    │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Generate HTML  │  (lib/pdfTemplates.ts)
│  for Template   │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Create iframe  │  (Isolated environment)
│  with HTML      │
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  html2canvas    │  (Render to canvas)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  jsPDF          │  (Convert to PDF)
└────────┬────────┘
         │
         ▼
┌─────────────────┐
│  Download PDF   │
└─────────────────┘
```

### Why Iframe Isolation?

The app uses an iframe to render PDF content because:

1. Isolates from app's CSS (especially dark mode)
2. Ensures consistent rendering
3. Prevents style conflicts

### PDF Template (`lib/pdfTemplates.ts`)

Generates standalone HTML for each template:

```typescript
export function generatePDFHTML(templateId: string, data: ResumeData): string {
  switch (templateId) {
    case "modern":
      return generateModernHTML(data);
    case "classic":
      return generateClassicHTML(data);
    // ...
  }
}
```

---

## Key Design Decisions

### 1. Inline Styles for Templates

**Problem:** Tailwind CSS v4 uses CSS variables for colors, which are affected by dark mode settings.

**Solution:** All resume templates use explicit inline styles with hex colors.

### 2. Server-Side AI API

**Problem:** API keys must not be exposed to clients.

**Solution:** AI calls go through Next.js API routes (`/api/ai/enhance`, `/api/chatbot`).

### 3. Zustand over Redux

**Problem:** Need simple, lightweight state management.

**Solution:** Zustand provides minimal boilerplate with excellent TypeScript support.

### 4. Firebase for Auth + Database

**Problem:** Need quick setup for authentication and real-time database.

**Solution:** Firebase provides both with excellent free tier for prototypes.

---

## Next Steps

- [API Reference](API.md) - Detailed API documentation
- [Deployment Guide](DEPLOYMENT.md) - Production deployment
