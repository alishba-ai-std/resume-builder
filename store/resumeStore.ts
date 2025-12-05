import { create } from "zustand";
import {
  ResumeData,
  PersonalInfo,
  Education,
  Experience,
  Skill,
  Project,
  Certification,
} from "@/types";
import { doc, setDoc, getDoc } from "firebase/firestore";
import { db } from "@/lib/firebase";

interface ResumeStore {
  resumeId: string | null;
  userId: string | null;
  templateId: string;
  resumeTitle: string;
  data: ResumeData;
  isSaving: boolean;
  lastSaved: Date | null;

  // Actions
  setResumeId: (id: string) => void;
  setUserId: (id: string) => void;
  setTemplateId: (id: string) => void;
  setResumeTitle: (title: string) => void;

  updatePersonalInfo: (info: PersonalInfo) => void;
  addEducation: (education: Education) => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  addExperience: (experience: Experience) => void;
  updateExperience: (id: string, experience: Partial<Experience>) => void;
  removeExperience: (id: string) => void;

  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;

  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  removeProject: (id: string) => void;

  addCertification: (certification: Certification) => void;
  updateCertification: (
    id: string,
    certification: Partial<Certification>,
  ) => void;
  removeCertification: (id: string) => void;

  saveToFirestore: () => Promise<void>;
  loadFromFirestore: (resumeId: string, userId: string) => Promise<void>;
  resetResume: () => void;
}

const initialResumeData: ResumeData = {
  personalInfo: {
    fullName: "",
    email: "",
    phone: "",
    location: "",
    linkedIn: "",
    portfolio: "",
    github: "",
    summary: "",
  },
  education: [],
  experience: [],
  skills: [],
  projects: [],
  certifications: [],
};

export const useResumeStore = create<ResumeStore>((set, get) => ({
  resumeId: null,
  userId: null,
  templateId: "modern",
  resumeTitle: "Untitled Resume",
  data: initialResumeData,
  isSaving: false,
  lastSaved: null,

  setResumeId: (id) => set({ resumeId: id }),
  setUserId: (id) => set({ userId: id }),
  setTemplateId: (id) => set({ templateId: id }),
  setResumeTitle: (title) => set({ resumeTitle: title }),

  updatePersonalInfo: (info) =>
    set((state) => ({
      data: { ...state.data, personalInfo: info },
    })),

  addEducation: (education) =>
    set((state) => ({
      data: {
        ...state.data,
        education: [...state.data.education, education],
      },
    })),

  updateEducation: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        education: state.data.education.map((edu) =>
          edu.id === id ? { ...edu, ...updates } : edu,
        ),
      },
    })),

  removeEducation: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        education: state.data.education.filter((edu) => edu.id !== id),
      },
    })),

  addExperience: (experience) =>
    set((state) => ({
      data: {
        ...state.data,
        experience: [...state.data.experience, experience],
      },
    })),

  updateExperience: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        experience: state.data.experience.map((exp) =>
          exp.id === id ? { ...exp, ...updates } : exp,
        ),
      },
    })),

  removeExperience: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        experience: state.data.experience.filter((exp) => exp.id !== id),
      },
    })),

  addSkill: (skill) =>
    set((state) => ({
      data: {
        ...state.data,
        skills: [...state.data.skills, skill],
      },
    })),

  updateSkill: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        skills: state.data.skills.map((skill) =>
          skill.id === id ? { ...skill, ...updates } : skill,
        ),
      },
    })),

  removeSkill: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        skills: state.data.skills.filter((skill) => skill.id !== id),
      },
    })),

  addProject: (project) =>
    set((state) => ({
      data: {
        ...state.data,
        projects: [...state.data.projects, project],
      },
    })),

  updateProject: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        projects: state.data.projects.map((proj) =>
          proj.id === id ? { ...proj, ...updates } : proj,
        ),
      },
    })),

  removeProject: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        projects: state.data.projects.filter((proj) => proj.id !== id),
      },
    })),

  addCertification: (certification) =>
    set((state) => ({
      data: {
        ...state.data,
        certifications: [...state.data.certifications, certification],
      },
    })),

  updateCertification: (id, updates) =>
    set((state) => ({
      data: {
        ...state.data,
        certifications: state.data.certifications.map((cert) =>
          cert.id === id ? { ...cert, ...updates } : cert,
        ),
      },
    })),

  removeCertification: (id) =>
    set((state) => ({
      data: {
        ...state.data,
        certifications: state.data.certifications.filter(
          (cert) => cert.id !== id,
        ),
      },
    })),

  saveToFirestore: async () => {
    const { resumeId, userId, data, templateId, resumeTitle } = get();

    if (!userId) {
      throw new Error("User not authenticated");
    }

    set({ isSaving: true });

    try {
      const id = resumeId || `resume_${Date.now()}`;
      const resumeRef = doc(db, "users", userId, "resumes", id);

      await setDoc(
        resumeRef,
        {
          title: resumeTitle,
          templateId,
          data,
          updatedAt: new Date(),
          ...(resumeId ? {} : { createdAt: new Date() }),
        },
        { merge: true },
      );

      set({ resumeId: id, lastSaved: new Date(), isSaving: false });
    } catch (error) {
      console.error("Error saving resume:", error);
      set({ isSaving: false });
      throw error;
    }
  },

  loadFromFirestore: async (resumeId: string, userId: string) => {
    try {
      const resumeRef = doc(db, "users", userId, "resumes", resumeId);
      const resumeDoc = await getDoc(resumeRef);

      if (resumeDoc.exists()) {
        const resumeData = resumeDoc.data();
        set({
          resumeId,
          userId,
          templateId: resumeData.templateId,
          resumeTitle: resumeData.title,
          data: resumeData.data,
          lastSaved: resumeData.updatedAt?.toDate() || null,
        });
      }
    } catch (error) {
      console.error("Error loading resume:", error);
      throw error;
    }
  },

  resetResume: () =>
    set({
      resumeId: null,
      templateId: "modern",
      resumeTitle: "Untitled Resume",
      data: initialResumeData,
      lastSaved: null,
    }),
}));
