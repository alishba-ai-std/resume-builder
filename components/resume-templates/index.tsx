import { ResumeData } from "@/types";
import { ModernTemplate } from "./ModernTemplate";
import { ClassicTemplate } from "./ClassicTemplate";

interface ResumeTemplateProps {
  templateId: string;
  data: ResumeData;
}

export function ResumeTemplate({ templateId, data }: ResumeTemplateProps) {
  switch (templateId) {
    case "modern":
      return <ModernTemplate data={data} />;
    case "classic":
      return <ClassicTemplate data={data} />;
    default:
      return <ModernTemplate data={data} />;
  }
}
