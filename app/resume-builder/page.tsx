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
import {
  ResumeTemplate,
  AVAILABLE_TEMPLATES,
} from "@/components/resume-templates";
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
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  Save,
  Download,
  Eye,
  EyeOff,
  Palette,
  CheckCircle,
} from "lucide-react";
import {
  PersonalInfo,
  Education,
  Experience,
  Skill,
  Project,
  Certification,
} from "@/types";
import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import { generatePDFHTML } from "@/lib/pdfTemplates";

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
    setEducation,
    setExperience,
    setSkills,
    setProjects,
    setCertifications,
    saveToFirestore,
    loadFromFirestore,
    isSaving,
  } = useResumeStore();

  const [currentStep, setCurrentStep] = useState(0);
  const [showPreview, setShowPreview] = useState(true);
  const [downloading, setDownloading] = useState(false);
  const [showCompletionDialog, setShowCompletionDialog] = useState(false);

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
    setEducation(educationList);
    setCurrentStep(2);
    saveToFirestore();
  };

  const handleExperienceNext = (experienceList: Experience[]) => {
    setExperience(experienceList);
    setCurrentStep(3);
    saveToFirestore();
  };

  const handleSkillsNext = (skillsList: Skill[]) => {
    setSkills(skillsList);
    setCurrentStep(4);
    saveToFirestore();
  };

  const handleProjectsNext = (projectsList: Project[]) => {
    setProjects(projectsList);
    setCurrentStep(5);
    saveToFirestore();
  };

  const handleCertificationsNext = (certificationsList: Certification[]) => {
    setCertifications(certificationsList);
    saveToFirestore();
    setShowCompletionDialog(true);
  };

  const handleDownloadAndClose = async () => {
    await handleDownloadPDF();
    setShowCompletionDialog(false);
    router.push("/dashboard");
  };

  const handleSkipDownload = () => {
    setShowCompletionDialog(false);
    router.push("/dashboard");
  };

  const handleDownloadPDF = async () => {
    setDownloading(true);
    try {
      const element = document.getElementById("resume-preview");
      if (!element) {
        alert("Resume preview not found");
        return;
      }

      // Create an iframe to isolate styles
      const iframe = document.createElement("iframe");
      iframe.style.position = "absolute";
      iframe.style.left = "-9999px";
      iframe.style.width = "816px"; // 8.5 inches at 96 DPI
      iframe.style.height = "1056px"; // 11 inches at 96 DPI
      document.body.appendChild(iframe);

      const iframeDoc =
        iframe.contentDocument || iframe.contentWindow?.document;
      if (!iframeDoc) {
        document.body.removeChild(iframe);
        throw new Error("Could not access iframe document");
      }

      // Generate template-specific HTML
      const htmlContent = generatePDFHTML(templateId, data);

      iframeDoc.open();
      iframeDoc.write(htmlContent);
      iframeDoc.close();

      // Wait for iframe to render
      await new Promise((resolve) => setTimeout(resolve, 100));

      const container = iframeDoc.querySelector(
        ".resume-container",
      ) as HTMLElement;
      if (!container) {
        document.body.removeChild(iframe);
        throw new Error("Resume container not found in iframe");
      }

      const canvas = await html2canvas(container, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: "#ffffff",
      });

      // Clean up iframe
      document.body.removeChild(iframe);

      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const imgWidth = 210; // A4 width in mm
      const pageHeight = 297; // A4 height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;
      let heightLeft = imgHeight;
      let position = 0;

      pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;

      while (heightLeft > 0) {
        position = heightLeft - imgHeight;
        pdf.addPage();
        pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight);
        heightLeft -= pageHeight;
      }

      pdf.save(`${resumeTitle || "resume"}.pdf`);
    } catch (error) {
      console.error("Error generating PDF:", error);
      alert("Failed to download PDF. Please try again.");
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
                  <Palette className="h-4 w-4 text-gray-500" />
                  <Label htmlFor="template">Template:</Label>
                  <Select value={templateId} onValueChange={setTemplateId}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {AVAILABLE_TEMPLATES.map((template) => (
                        <SelectItem key={template.id} value={template.id}>
                          {template.name}
                        </SelectItem>
                      ))}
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
                <Card className="p-4" style={{ backgroundColor: "#f9fafb" }}>
                  <div className="flex items-center justify-between mb-4">
                    <h3
                      className="font-semibold text-lg"
                      style={{ color: "#111827" }}
                    >
                      Live Preview
                    </h3>
                    <span
                      className="text-xs px-2 py-1 rounded"
                      style={{ backgroundColor: "#e0e7ff", color: "#4338ca" }}
                    >
                      {AVAILABLE_TEMPLATES.find((t) => t.id === templateId)
                        ?.name || "Template"}
                    </span>
                  </div>
                  <div
                    className="overflow-auto max-h-[calc(100vh-200px)] rounded border"
                    style={{
                      backgroundColor: "#ffffff",
                      borderColor: "#e5e7eb",
                    }}
                  >
                    <div
                      className="transform scale-[0.6] origin-top-left"
                      style={{ width: "166.67%" }}
                    >
                      <ResumeTemplate templateId={templateId} data={data} />
                    </div>
                  </div>
                </Card>
              </div>
            )}
          </div>
        </div>

        {/* AI Chatbot */}
        <AIChatbot />

        {/* Completion Dialog */}
        <Dialog
          open={showCompletionDialog}
          onOpenChange={setShowCompletionDialog}
        >
          <DialogContent className="sm:max-w-md">
            <DialogHeader>
              <div className="flex justify-center mb-4">
                <CheckCircle className="h-16 w-16 text-green-500" />
              </div>
              <DialogTitle className="text-center text-xl">
                🎉 Resume Complete!
              </DialogTitle>
              <DialogDescription className="text-center">
                Your resume has been saved successfully. Would you like to
                download it as a PDF?
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="flex flex-col sm:flex-row gap-2 sm:gap-0">
              <Button
                variant="outline"
                onClick={handleSkipDownload}
                className="w-full sm:w-auto"
              >
                Skip for now
              </Button>
              <Button
                onClick={handleDownloadAndClose}
                disabled={downloading}
                className="w-full sm:w-auto"
              >
                <Download className="h-4 w-4 mr-2" />
                {downloading ? "Generating..." : "Download PDF"}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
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
