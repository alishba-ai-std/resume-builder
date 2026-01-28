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
  setEducation: (education: Education[]) => void;
  addEducation: (education: Education) => void;
  updateEducation: (id: string, education: Partial<Education>) => void;
  removeEducation: (id: string) => void;

  setExperience: (experience: Experience[]) => void;
  addExperience: (experience: Experience) => void;
  updateExperience: (id: string, experience: Partial<Experience>) => void;
  removeExperience: (id: string) => void;

  setSkills: (skills: Skill[]) => void;
  addSkill: (skill: Skill) => void;
  updateSkill: (id: string, skill: Partial<Skill>) => void;
  removeSkill: (id: string) => void;

  setProjects: (projects: Project[]) => void;
  addProject: (project: Project) => void;
  updateProject: (id: string, project: Partial<Project>) => void;
  removeProject: (id: string) => void;

  setCertifications: (certifications: Certification[]) => void;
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

  setEducation: (education) =>
    set((state) => ({
      data: { ...state.data, education },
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

  setExperience: (experience) =>
    set((state) => ({
      data: { ...state.data, experience },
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

  setSkills: (skills) =>
    set((state) => ({
      data: { ...state.data, skills },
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

  setProjects: (projects) =>
    set((state) => ({
      data: { ...state.data, projects },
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

  setCertifications: (certifications) =>
    set((state) => ({
      data: { ...state.data, certifications },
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

      // Helper function to remove undefined values recursively
      const removeUndefined = (
        obj: Record<string, unknown>,
      ): Record<string, unknown> => {
        const result: Record<string, unknown> = {};
        for (const key in obj) {
          const value = obj[key];
          if (value === undefined) {
            continue; // Skip undefined values
          } else if (Array.isArray(value)) {
            result[key] = value.map((item) =>
              typeof item === "object" && item !== null
                ? removeUndefined(item as Record<string, unknown>)
                : item,
            );
          } else if (
            typeof value === "object" &&
            value !== null &&
            !(value instanceof Date)
          ) {
            result[key] = removeUndefined(value as Record<string, unknown>);
          } else {
            result[key] = value;
          }
        }
        return result;
      };

      const cleanData = removeUndefined(
        data as unknown as Record<string, unknown>,
      );

      await setDoc(
        resumeRef,
        {
          title: resumeTitle,
          templateId,
          data: cleanData,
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
