# API Reference

Complete documentation of API endpoints, data models, and type definitions.

## Table of Contents

- [API Endpoints](#api-endpoints)
- [Data Models](#data-models)
- [Type Definitions](#type-definitions)
- [Validation Schemas](#validation-schemas)
- [Error Handling](#error-handling)

---

## API Endpoints

### AI Enhancement

Enhance resume content using Google Gemini AI.

```
POST /api/ai/enhance
```

#### Request

```typescript
interface AIEnhanceRequest {
  content: string; // Original content to enhance
  type: "experience" | "project" | "skill";
}
```

#### Response

```typescript
interface AIEnhanceResponse {
  enhanced: string; // AI-enhanced content
}
```

#### Example

```bash
curl -X POST http://localhost:3000/api/ai/enhance \
  -H "Content-Type: application/json" \
  -d '{
    "content": "Developed web application",
    "type": "experience"
  }'
```

```json
{
  "enhanced": "Developed and deployed a full-stack web application using React and Node.js, resulting in a 40% improvement in user engagement and serving 10,000+ daily active users."
}
```

---

### AI Chatbot

Get resume writing assistance from AI.

```
POST /api/chatbot
```

#### Request

```typescript
interface AIChatRequest {
  message: string; // User's question or request
  context?: string; // Optional resume context
}
```

#### Response

```typescript
interface AIChatResponse {
  response: string; // AI response
}
```

#### Example

```bash
curl -X POST http://localhost:3000/api/chatbot \
  -H "Content-Type: application/json" \
  -d '{
    "message": "How can I improve my experience section?",
    "context": "Software developer with 3 years experience"
  }'
```

```json
{
  "response": "Here are some tips to improve your experience section:\n\n1. **Use action verbs** - Start each bullet with strong verbs like 'Developed', 'Led', 'Implemented'\n\n2. **Quantify achievements** - Include metrics like '40% increase' or 'reduced costs by $10K'\n\n3. **Focus on impact** - Explain the business value of your work\n\n4. **Be specific** - Mention technologies and methodologies used"
}
```

---

## Data Models

### User

```typescript
interface User {
  uid: string; // Firebase Auth UID
  email: string; // User email
  role: UserRole; // "user" | "admin"
  createdAt: Date; // Account creation date
}

type UserRole = "user" | "admin";
```

### Resume

```typescript
interface Resume {
  id: string; // Firestore document ID
  userId: string; // Owner's UID
  templateId: string; // Template identifier
  title: string; // Resume title
  data: ResumeData; // Resume content
  createdAt: Date; // Creation timestamp
  updatedAt: Date; // Last update timestamp
}
```

### ResumeData

The main data structure containing all resume sections:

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

---

## Type Definitions

### PersonalInfo

Basic personal and contact information.

```typescript
interface PersonalInfo {
  fullName: string; // Full name
  email: string; // Email address
  phone: string; // Phone number
  location: string; // City, State/Country
  linkedIn?: string; // LinkedIn URL (optional)
  portfolio?: string; // Portfolio URL (optional)
  github?: string; // GitHub URL (optional)
  summary?: string; // Professional summary (optional)
}
```

### Education

Educational background entries.

```typescript
interface Education {
  id: string; // Unique identifier
  institution: string; // School/University name
  degree: string; // Degree type (e.g., "Bachelor of Science")
  fieldOfStudy: string; // Major/Field
  startDate: string; // Start date (e.g., "2018")
  endDate: string; // End date or "Present"
  gpa?: string; // GPA (optional)
  achievements?: string[]; // Notable achievements (optional)
}
```

### Experience

Work experience entries.

```typescript
interface Experience {
  id: string; // Unique identifier
  company: string; // Company name
  position: string; // Job title
  location: string; // Work location
  startDate: string; // Start date
  endDate: string; // End date
  current: boolean; // Currently employed here
  achievements: string[]; // Bullet points of achievements
}
```

### Skill

Skill categories with individual skills.

```typescript
interface Skill {
  id: string; // Unique identifier
  category: string; // Skill category (e.g., "Programming Languages")
  skills: string[]; // List of skills in category
}
```

### Project

Project portfolio entries.

```typescript
interface Project {
  id: string; // Unique identifier
  name: string; // Project name
  description: string; // Project description
  technologies: string[]; // Technologies used
  link?: string; // Project URL (optional)
  startDate: string; // Start date
  endDate: string; // End date
}
```

### Certification

Professional certifications.

```typescript
interface Certification {
  id: string; // Unique identifier
  name: string; // Certification name
  issuer: string; // Issuing organization
  date: string; // Date obtained
  expiryDate?: string; // Expiry date (optional)
  credentialId?: string; // Credential ID (optional)
  link?: string; // Verification URL (optional)
}
```

---

## Validation Schemas

The app uses Zod for runtime validation. Schemas are defined in `lib/schemas.ts`.

### Personal Info Schema

```typescript
const personalInfoSchema = z.object({
  fullName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(10, "Phone number must be at least 10 digits"),
  location: z.string().min(2, "Location is required"),
  linkedIn: z.string().url().optional().or(z.literal("")),
  portfolio: z.string().url().optional().or(z.literal("")),
  github: z.string().url().optional().or(z.literal("")),
  summary: z.string().optional(),
});
```

### Education Schema

```typescript
const educationSchema = z.object({
  id: z.string(),
  institution: z.string().min(2, "Institution name is required"),
  degree: z.string().min(2, "Degree is required"),
  fieldOfStudy: z.string().min(2, "Field of study is required"),
  startDate: z.string().min(4, "Start date is required"),
  endDate: z.string().min(4, "End date is required"),
  gpa: z.string().optional(),
  achievements: z.array(z.string()).optional(),
});
```

### Experience Schema

```typescript
const experienceSchema = z.object({
  id: z.string(),
  company: z.string().min(2, "Company name is required"),
  position: z.string().min(2, "Position is required"),
  location: z.string().min(2, "Location is required"),
  startDate: z.string().min(4, "Start date is required"),
  endDate: z.string(),
  current: z.boolean(),
  achievements: z.array(z.string()).min(1, "At least one achievement required"),
});
```

---

## Error Handling

### API Error Responses

All API endpoints return consistent error responses:

```typescript
interface APIError {
  error: string; // Error message
  code?: string; // Error code (optional)
}
```

### HTTP Status Codes

| Code | Description                      |
| ---- | -------------------------------- |
| 200  | Success                          |
| 400  | Bad Request - Invalid input      |
| 401  | Unauthorized - Not authenticated |
| 403  | Forbidden - Not authorized       |
| 404  | Not Found                        |
| 500  | Internal Server Error            |

### Example Error Response

```json
{
  "error": "Content is required for enhancement",
  "code": "MISSING_CONTENT"
}
```

---

## Firebase Collections

### users

```
/users/{userId}
├── email: string
├── role: "user" | "admin"
├── createdAt: timestamp
└── /resumes/{resumeId}
    ├── title: string
    ├── templateId: string
    ├── data: ResumeData
    ├── createdAt: timestamp
    └── updatedAt: timestamp
```

### templates

```
/templates/{templateId}
├── name: string
├── description: string
├── previewImage: string
├── isActive: boolean
├── createdAt: timestamp
└── updatedAt: timestamp
```

---

## Rate Limiting

The Gemini API has rate limits. The app handles this gracefully:

- Shows loading state during API calls
- Displays user-friendly error messages
- Recommends waiting before retrying

---

## Security Considerations

1. **API Keys**: Gemini API key is server-side only
2. **Authentication**: All API routes check for valid Firebase auth
3. **Authorization**: Users can only access their own data
4. **Validation**: All inputs validated with Zod schemas
5. **Sanitization**: Undefined values removed before Firestore writes
