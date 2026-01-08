// Resume Data Types
export interface PersonalInfo {
  fullName: string;
  email: string;
  phone: string;
  location: string;
  linkedIn?: string;
  portfolio?: string;
  github?: string;
  summary?: string;
}

export interface Education {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  gpa?: string;
  achievements?: string[];
}

export interface Experience {
  id: string;
  company: string;
  position: string;
  location: string;
  startDate: string;
  endDate: string;
  current: boolean;
  achievements: string[];
}

export interface Skill {
  id: string;
  category: string;
  skills: string[];
}

export interface Project {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  link?: string;
  startDate: string;
  endDate: string;
}

export interface Certification {
  id: string;
  name: string;
  issuer: string;
  date: string;
  expiryDate?: string;
  credentialId?: string;
  link?: string;
}

export interface ResumeData {
  personalInfo: PersonalInfo;
  education: Education[];
  experience: Experience[];
  skills: Skill[];
  projects: Project[];
  certifications: Certification[];
}

export interface Resume {
  id: string;
  userId: string;
  templateId: string;
  title: string;
  data: ResumeData;
  createdAt: Date;
  updatedAt: Date;
}

// Template Types
export interface ResumeTemplate {
  id: string;
  name: string;
  description: string;
  previewImage: string;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

// User Types
export type UserRole = "user" | "admin";

export interface User {
  uid: string;
  email: string;
  role: UserRole;
  createdAt: Date;
}

// Form Steps
export type FormStep =
  | "personal"
  | "education"
  | "experience"
  | "skills"
  | "projects"
  | "certifications";

// AI Enhancement Types
export interface AIEnhanceRequest {
  content: string;
  type: "experience" | "project" | "skill";
}

export interface AIEnhanceResponse {
  enhanced: string;
}

export interface AIChatRequest {
  message: string;
  context?: string;
}

export interface AIChatResponse {
  response: string;
}
