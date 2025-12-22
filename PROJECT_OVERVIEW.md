# 🎓 AI Resume Builder - Final Year Project

## Project Overview

A production-ready, full-stack web application that helps users create professional, ATS-friendly resumes with AI assistance. Built as a university Final Year Project demonstrating modern web development practices, clean architecture, and AI integration.

---

## ✨ Key Features

### User Features

1. **User Authentication**
   - Email/password authentication
   - Secure session management
   - Role-based access control (User/Admin)

2. **Resume Builder**
   - Step-by-step guided form (6 sections)
   - Real-time validation using Zod
   - Autosave to cloud (Firestore)
   - Progress tracking with visual stepper

3. **AI-Powered Enhancements**
   - Content optimization for experience bullets
   - Project description improvements
   - Skill suggestions
   - Professional tone adjustments

4. **Live Preview**
   - Real-time resume preview
   - Multiple template options
   - Switch templates instantly
   - What-you-see-is-what-you-get

5. **PDF Export**
   - One-click PDF download
   - Properly formatted A4 size
   - Professional layout
   - Print-ready quality

6. **AI Chatbot Assistant**
   - Contextual resume writing help
   - Best practices guidance
   - Interactive Q&A
   - Powered by Google Gemini

### Admin Features

1. **Template Management**
   - Create custom templates
   - Edit existing templates
   - Delete templates
   - Toggle active/inactive status

2. **Dashboard Analytics** (Extendable)
   - View all templates
   - Manage template metadata

---

## 🏗️ Architecture

### Frontend Architecture

```
Next.js App Router (React 18+)
├── /app (Pages & API Routes)
│   ├── /auth (Login, Signup)
│   ├── /dashboard (User Dashboard)
│   ├── /resume-builder (Main App)
│   ├── /admin (Admin Panel)
│   └── /api
│       ├── /ai/enhance (AI Enhancement)
│       └── /chatbot (AI Chat)
├── /components
│   ├── /forms (Form Components)
│   ├── /resume-templates (Templates)
│   └── /ui (Reusable UI)
├── /lib (Utilities & Config)
├── /store (State Management)
└── /types (TypeScript Definitions)
```

### State Management

- **Global State**: Zustand (Resume data, user preferences)
- **Form State**: React Hook Form (Form inputs, validation)
- **Server State**: Firebase Firestore (Persistence)
- **Auth State**: Firebase Auth + React Context

### Data Flow

```
User Input → React Hook Form → Zod Validation → Zustand Store
     ↓
Zustand Store → Live Preview Component
     ↓
Zustand Store → Firestore (Autosave)
     ↓
Firestore → User Dashboard (List Resumes)
```

---

## 🛠️ Technology Stack

| Category           | Technology          | Purpose                         |
| ------------------ | ------------------- | ------------------------------- |
| **Framework**      | Next.js 15          | React framework with App Router |
| **Language**       | TypeScript          | Type safety & better DX         |
| **Styling**        | Tailwind CSS        | Utility-first CSS               |
| **UI Library**     | ShadCN UI           | Accessible component library    |
| **Forms**          | React Hook Form     | Form management                 |
| **Validation**     | Zod                 | Schema validation               |
| **Authentication** | Firebase Auth       | User authentication             |
| **Database**       | Firestore           | NoSQL cloud database            |
| **AI**             | Google Gemini       | Content enhancement             |
| **PDF**            | html2canvas + jsPDF | PDF generation                  |
| **State**          | Zustand             | Client state management         |
| **Hosting**        | Vercel              | Serverless deployment           |

---

## 📊 Database Schema

### Firestore Collections

#### users/{userId}

```typescript
{
  uid: string;
  email: string;
  role: "user" | "admin";
  createdAt: Timestamp;
}
```

#### users/{userId}/resumes/{resumeId}

```typescript
{
  id: string
  title: string
  templateId: string
  data: {
    personalInfo: {...}
    education: [...]
    experience: [...]
    skills: [...]
    projects: [...]
    certifications: [...]
  }
  createdAt: Timestamp
  updatedAt: Timestamp
}
```

#### templates/{templateId}

```typescript
{
  id: string;
  name: string;
  description: string;
  previewImage: string;
  isActive: boolean;
  createdAt: Timestamp;
  updatedAt: Timestamp;
}
```

---

## 🔒 Security

### Authentication

- Firebase Authentication with email/password
- Secure session management
- Protected routes with role-based access
- Server-side verification for API routes

### Data Access

- Firestore security rules enforce user-level access
- Users can only read/write their own resumes
- Admin-only access for template management
- API keys stored as environment variables (server-only)

### Security Rules

```javascript
// Users can only access their own data
match /users/{userId}/resumes/{resumeId} {
  allow read, write: if request.auth.uid == userId;
}

// Templates: Read for all, Write for admins
match /templates/{templateId} {
  allow read: if isAuthenticated();
  allow write: if isAdmin();
}
```

---

## 🚀 Deployment Architecture

```
User Browser
    ↓
Vercel Edge Network (CDN)
    ↓
Next.js App (Serverless Functions)
    ↓
    ├── Firebase Auth (Authentication)
    ├── Firestore (Database)
    └── Google Gemini API (AI)
```

### Vercel Free Tier Limits

- ✅ Unlimited requests
- ✅ 100GB bandwidth/month
- ✅ Serverless functions included
- ✅ Automatic HTTPS
- ✅ Git integration

### Firebase Free Tier (Spark Plan)

- ✅ 50K document reads/day
- ✅ 20K document writes/day
- ✅ 1GB storage
- ✅ 10GB/month data transfer

### Gemini Free Tier

- ✅ 60 requests/minute
- ✅ Free during preview period

---

## 📱 User Flow

### New User Journey

1. **Landing Page** → See features, Click "Get Started"
2. **Sign Up** → Create account with email/password
3. **Dashboard** → Empty state, Click "Create New Resume"
4. **Resume Builder** → Step-by-step form:
   - Step 1: Personal Info (name, email, phone, etc.)
   - Step 2: Education (degrees, institutions)
   - Step 3: Experience (jobs, achievements) + AI enhancement
   - Step 4: Skills (categorized skills)
   - Step 5: Projects (with AI enhancement)
   - Step 6: Certifications (optional)
5. **Live Preview** → See resume update in real-time
6. **Download** → Export as PDF
7. **Dashboard** → View saved resumes, Edit anytime

### Returning User Journey

1. **Login** → Enter credentials
2. **Dashboard** → View existing resumes
3. **Edit Resume** → Make changes, Auto-saves
4. **Download** → Get updated PDF
5. **Create New** → Start another resume

---

## 🎨 Design Principles

### UI/UX

- **Simple & Clean**: Minimalist interface, focus on content
- **Guided Experience**: Step-by-step process reduces overwhelm
- **Real-time Feedback**: Validation errors shown immediately
- **Live Preview**: See changes as you type
- **Mobile-Friendly**: Responsive design (though best on desktop)

### Code Quality

- **TypeScript**: Type safety across the entire codebase
- **Component Reusability**: DRY principle, modular components
- **Clean Architecture**: Separation of concerns (UI/Logic/Data)
- **Error Handling**: Try-catch blocks, user-friendly messages
- **Performance**: Code splitting, lazy loading, optimized builds

### ATS-Friendly Templates

- **No Tables**: Use divs and flexbox (ATS-compatible)
- **Simple Fonts**: Standard web-safe fonts
- **Clear Hierarchy**: Proper heading structure
- **Semantic HTML**: Screen reader friendly
- **Print Optimized**: Perfect for PDF export

---

## 🧪 Testing Strategy

### Manual Testing (Implemented)

- Feature testing checklist
- User flow validation
- Cross-browser testing
- Responsive design testing

### Automated Testing (Future Enhancement)

- Unit tests: Jest + React Testing Library
- Integration tests: API route testing
- E2E tests: Playwright/Cypress
- CI/CD pipeline: GitHub Actions

---

## 📈 Future Enhancements

### Phase 2 (Post-MVP)

- [ ] More resume templates (5+ total)
- [ ] Cover letter generator
- [ ] LinkedIn profile import
- [ ] Multi-language support
- [ ] Resume analytics (views, downloads)

### Phase 3 (Advanced)

- [ ] Job application tracking
- [ ] ATS score checker
- [ ] Interview preparation AI
- [ ] Resume version control
- [ ] Team collaboration features

---

## 💡 Learning Outcomes

This project demonstrates proficiency in:

1. **Full-Stack Development**
   - Frontend: React, Next.js, TypeScript
   - Backend: Next.js API Routes, Serverless
   - Database: NoSQL (Firestore)

2. **Modern Web Practices**
   - Server-side rendering (SSR)
   - API design
   - Authentication & authorization
   - State management
   - Form handling & validation

3. **AI Integration**
   - API integration (Gemini)
   - Prompt engineering
   - Content enhancement
   - Chatbot implementation

4. **DevOps & Deployment**
   - Git version control
   - Environment management
   - Vercel deployment
   - Firebase configuration

5. **Software Engineering**
   - Clean code principles
   - Component architecture
   - Type safety
   - Error handling
   - Security best practices

---

## 📝 Project Statistics

- **Lines of Code**: ~5,000+
- **Components**: 30+
- **Pages**: 8
- **API Routes**: 2
- **Development Time**: 2-3 weeks (estimated)
- **Technologies Used**: 15+

---

## 🤝 Contributing

This is a Final Year Project, but contributions for learning purposes are welcome:

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

---

## 📄 License

MIT License - Free to use for educational purposes

---

## 👨‍💻 Author

**Final Year Computer Science Student**

Created as part of university Final Year Project demonstrating:

- Software engineering skills
- Modern web development
- AI integration capabilities
- Production-ready deployment

---

## 🙏 Acknowledgments

- Next.js team for amazing framework
- Vercel for hosting platform
- Firebase for backend services
- Google for Gemini AI API
- ShadCN for beautiful components
- Open source community

---

## 📞 Contact & Support

For questions about this project:

- Open an issue on GitHub
- Check [SETUP_GUIDE.md](SETUP_GUIDE.md) for detailed instructions
- Review [README.md](README.md) for quick start

---

**Built with ❤️ for university Final Year Project**
