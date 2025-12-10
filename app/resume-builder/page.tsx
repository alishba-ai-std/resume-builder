"use client";

import { useEffect, useState, Suspense } from "react";
import { useAuth } from "@/contexts/AuthContext";
import { useRouter, useSearchParams } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import { useResumeStore } from "@/store/resumeStore";
import { Stepper, Step } from "@/components/Stepper";
import { PersonalInfoForm } from "@/components/forms/PersonalInfoForm";
import { EducationForm } from "@/components/forms/EducationForm";
import { ExperienceForm } from "@/components/forms/ExperienceForm";
import { SkillsForm } from "@/components/forms/SkillsForm";
import { ProjectsForm } from "@/components/forms/ProjectsForm";
import { CertificationsForm } from "@/components/forms/CertificationsForm";
import { ResumeTemplate } from "@/components/resume-templates";
import { AIChatbot } from "@/components/AIChatbot";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Save, Download, Eye, EyeOff } from "lucide-react";
import {
  PersonalInfo,
  Education,
  Experience,
  Skill,
  Project,
  Certification,
} from "@/types";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

const steps: Step[] = [
  { id: "personal", title: "Personal", description: "Basic info" },
  { id: "education", title: "Education", description: "Your degrees" },
  { id: "experience", title: "Experience", description: "Work history" },
  { id: "skills", title: "Skills", description: "Your expertise" },
  { id: "projects", title: "Projects", description: "Your work" },
  { id: "certifications", title: "Certifications", description: "Credentials" },
];

function ResumeBuilderContent() {
  const { user } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();
  const resumeId = searchParams.get("id");

  const {
    data,
    templateId,
    resumeTitle,
    setUserId,
    setResumeId,
    setTemplateId,
    setResumeTitle,
    updatePersonalInfo,
    addEducation,
    addExperience,
    addSkill,
    addProject,
    addCertification,
    saveToFirestore,
    loadFromFirestore,
    isSaving,
  } = useResumeStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [downloading, setDownloading] = useState(false);

  useEffect(() => {
    if (user) {
      setUserId(user.uid);

      if (resumeId) {
        loadFromFirestore(resumeId, user.uid);
      }
    }
  }, [user, resumeId]);

  const handlePersonalInfoNext = (data: PersonalInfo) => {
    updatePersonalInfo(data);
    setCurrentStep(1);
    saveToFirestore();
  };

  const handleEducationNext = (educationList: Education[]) => {
    // Clear existing and add new
    educationList.forEach((edu) => addEducation(edu));
    setCurrentStep(2);
    saveToFirestore();
  };

  const handleExperienceNext = (experienceList: Experience[]) => {
    experienceList.forEach((exp) => addExperience(exp));
    setCurrentStep(3);
    saveToFirestore();
  };

  const handleSkillsNext = (skillsList: Skill[]) => {
    skillsList.forEach((skill) => addSkill(skill));
    setCurrentStep(4);
    saveToFirestore();
  };

  const handleProjectsNext = (projectsList: Project[]) => {
    projectsList.forEach((proj) => addProject(proj));
    setCurrentStep(5);
    saveToFirestore();
  };

  const handleCertificationsNext = (certificationsList: Certification[]) => {
    certificationsList.forEach((cert) => addCertification(cert));
    saveToFirestore();
    router.push("/dashboard");
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const element = document.getElementById("resume-preview");
      if (!element) return;

      const canvas = await html2canvas(element, {
        scale: 2,
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, "PNG", 0, 0, imgWidth, imgHeight);
      pdf.save(`${resumeTitle || "resume"}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to download PDF");
    } finally {
      setDownloading(false);
    }
  };

  return (
    <ProtectedRoute requireRole="user">
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <nav className="bg-white shadow-sm sticky top-0 z-10">
          <div className="container mx-auto px-4 py-4">
            <div className="flex justify-between items-center">
              <div className="flex items-center gap-4">
                <Button
                  variant="outline"
                  onClick={() => router.push("/dashboard")}
                >
                  ← Back
                </Button>
                <div className="flex items-center gap-2">
                  <Label htmlFor="title">Resume Title:</Label>
                  <Input
                    id="title"
                    value={resumeTitle}
                    onChange={(e) => setResumeTitle(e.target.value)}
                    className="w-48"
                    placeholder="My Resume"
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Label htmlFor="template">Template:</Label>
                  <Select value={templateId} onValueChange={setTemplateId}>
                    <SelectTrigger className="w-32">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="modern">Modern</SelectItem>
                      <SelectItem value="classic">Classic</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setShowPreview(!showPreview)}
                >
                  {showPreview ? (
                    <EyeOff className="h-4 w-4 mr-2" />
                  ) : (
                    <Eye className="h-4 w-4 mr-2" />
                  )}
                  {showPreview ? "Hide" : "Show"} Preview
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => saveToFirestore()}
                  disabled={isSaving}
                >
                  <Save className="h-4 w-4 mr-2" />
                  {isSaving ? "Saving..." : "Save"}
                </Button>
                <Button
                  size="sm"
                  onClick={handleDownloadPDF}
                  disabled={downloading}
                >
                  <Download className="h-4 w-4 mr-2" />
                  {downloading ? "Generating..." : "Download PDF"}
                </Button>
              </div>
            </div>
          </div>
        </nav>

        <div className="container mx-auto px-4 py-8">
          <div className="mb-8">
            <Stepper
              steps={steps}
              currentStep={currentStep}
              onStepClick={setCurrentStep}
            />
          </div>

          <div
            className={`grid ${showPreview ? "lg:grid-cols-2" : "lg:grid-cols-1"} gap-6`}
          >
            {/* Form Section */}
            <div>
              {currentStep === 0 && (
                <PersonalInfoForm
                  defaultValues={data.personalInfo}
                  onNext={handlePersonalInfoNext}
                />
              )}
              {currentStep === 1 && (
                <EducationForm
                  defaultValues={data.education}
                  onNext={handleEducationNext}
                  onBack={() => setCurrentStep(0)}
                />
              )}
              {currentStep === 2 && (
                <ExperienceForm
                  defaultValues={data.experience}
                  onNext={handleExperienceNext}
                  onBack={() => setCurrentStep(1)}
                />
              )}
              {currentStep === 3 && (
                <SkillsForm
                  defaultValues={data.skills}
                  onNext={handleSkillsNext}
                  onBack={() => setCurrentStep(2)}
                />
              )}
              {currentStep === 4 && (
                <ProjectsForm
                  defaultValues={data.projects}
                  onNext={handleProjectsNext}
                  onBack={() => setCurrentStep(3)}
                />
              )}
              {currentStep === 5 && (
                <CertificationsForm
                  defaultValues={data.certifications}
                  onNext={handleCertificationsNext}
                  onBack={() => setCurrentStep(4)}
                />
              )}
            </div>

            {/* Preview Section */}
            {showPreview && (
              <div className="lg:sticky lg:top-24 h-fit">
                <Card className="p-4 bg-gray-50">
                  <h3 className="font-semibold text-lg mb-4">Live Preview</h3>
                  <div className="overflow-auto max-h-[calc(100vh-200px)] bg-white rounded">
                    <ResumeTemplate templateId={templateId} data={data} />
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* AI Chatbot */}
        <AIChatbot />
      </div>
    </ProtectedRoute>
  );
}

export default function ResumeBuilderPage() {
  return (
    <Suspense
      fallback={
        <div className="flex items-center justify-center min-h-screen">
          Loading...
        </div>
      }
    >
      <ResumeBuilderContent />
    </Suspense>
  );
}
