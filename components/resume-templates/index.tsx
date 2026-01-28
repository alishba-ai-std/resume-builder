import { ResumeData } from "@/types";
import { ModernTemplate } from "./ModernTemplate";
import { ClassicTemplate } from "./ClassicTemplate";
import { MinimalTemplate } from "./MinimalTemplate";
import { CreativeTemplate } from "./CreativeTemplate";
import { ProfessionalTemplate } from "./ProfessionalTemplate";

interface ResumeTemplateProps {
  templateId: string;
  data: ResumeData;
}

export const AVAILABLE_TEMPLATES = [
  {
    id: "modern",
    name: "Modern",
    description: "Clean design with blue accents and icons",
  },
  {
    id: "classic",
    name: "Classic",
    description: "Traditional centered header, formal layout",
  },
  {
    id: "minimal",
    name: "Minimal",
    description: "Ultra-clean with subtle styling",
  },
  {
    id: "creative",
    name: "Creative",
    description: "Bold sidebar design with color gradient",
  },
  {
    id: "professional",
    name: "Professional",
    description: "Navy header with two-column layout",
  },
];

export function ResumeTemplate({ templateId, data }: ResumeTemplateProps) {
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
