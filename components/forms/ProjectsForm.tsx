"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectSchema, ProjectFormData } from "@/lib/schemas";
import { Project } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2, X, Sparkles } from "lucide-react";

interface ProjectsFormProps {
  defaultValues?: Project[];
  onNext: (data: Project[]) => void;
  onBack: () => void;
}

export function ProjectsForm({
  defaultValues,
  onNext,
  onBack,
}: ProjectsFormProps) {
  const [projectsList, setProjectsList] = useState<Project[]>(
    defaultValues || [],
  );
  const [showForm, setShowForm] = useState(false);
  const [currentTechs, setCurrentTechs] = useState<string[]>([]);
  const [techInput, setTechInput] = useState("");
  const [enhancing, setEnhancing] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    watch,
    formState: { errors },
  } = useForm<ProjectFormData>({
    resolver: zodResolver(projectSchema),
  });

  const addTech = () => {
    if (techInput.trim() && !currentTechs.includes(techInput.trim())) {
      setCurrentTechs([...currentTechs, techInput.trim()]);
      setTechInput("");
    }
  };

  const removeTech = (tech: string) => {
    setCurrentTechs(currentTechs.filter((t) => t !== tech));
  };

  const enhanceDescription = async () => {
    const description = watch("description");
    if (!description?.trim()) return;

    setEnhancing(true);
    try {
      const response = await fetch("/api/ai/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: description, type: "project" }),
      });

      const data = await response.json();
      setValue("description", data.enhanced);
    } catch (error) {
      console.error("Error enhancing:", error);
      alert("Failed to enhance content");
    } finally {
      setEnhancing(false);
    }
  };

  const onSubmit = (data: ProjectFormData) => {
    if (currentTechs.length === 0) {
      alert("Please add at least one technology");
      return;
    }

    const newProject: Project = {
      id: `proj_${Date.now()}`,
      name: data.name,
      description: data.description,
      technologies: currentTechs,
      link: data.link || "",
      startDate: data.startDate,
      endDate: data.endDate,
    };

    setProjectsList([...projectsList, newProject]);
    reset();
    setCurrentTechs([]);
    setShowForm(false);
  };

  const removeProject = (id: string) => {
    setProjectsList(projectsList.filter((proj) => proj.id !== id));
  };

  const handleNext = () => {
    onNext(projectsList);
  };

  return (
    <div className="space-y-4">
      {projectsList.map((proj) => (
        <Card key={proj.id}>
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{proj.name}</h3>
                <p className="text-gray-600 mt-1">{proj.description}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {proj.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-100 text-blue-700 rounded text-xs"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500 mt-2">
                  {proj.startDate} - {proj.endDate}
                </p>
                {proj.link && (
                  <a
                    href={proj.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    View Project
                  </a>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeProject(proj.id)}
              >
                <Trash2 className="h-4 w-4 text-red-500" />
              </Button>
            </div>
          </CardContent>
        </Card>
      ))}

      {showForm ? (
        <Card>
          <CardHeader>
            <CardTitle>Add Project</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Project Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  {...register("name")}
                  placeholder="My Awesome Project"
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <Label htmlFor="description">
                    Description <span className="text-red-500">*</span>
                  </Label>
                  <Button
                    type="button"
                    size="sm"
                    variant="outline"
                    onClick={enhanceDescription}
                    disabled={enhancing}
                  >
                    {enhancing ? (
                      <div className="animate-spin rounded-full h-4 w-4 border-t-2 border-b-2 border-primary mr-2"></div>
                    ) : (
                      <Sparkles className="mr-2 h-4 w-4" />
                    )}
                    Enhance with AI
                  </Button>
                </div>
                <Textarea
                  id="description"
                  {...register("description")}
                  placeholder="Describe your project..."
                  rows={4}
                />
                {errors.description && (
                  <p className="text-sm text-red-500">
                    {errors.description.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>
                  Technologies <span className="text-red-500">*</span>
                </Label>
                <div className="flex gap-2">
                  <Input
                    value={techInput}
                    onChange={(e) => setTechInput(e.target.value)}
                    placeholder="e.g., React, Node.js"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addTech();
                      }
                    }}
                  />
                  <Button type="button" onClick={addTech}>
                    Add
                  </Button>
                </div>

                {currentTechs.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {currentTechs.map((tech, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-blue-100 text-blue-700 rounded text-sm flex items-center gap-2"
                      >
                        {tech}
                        <button type="button" onClick={() => removeTech(tech)}>
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="startDate">
                    Start Date <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="startDate"
                    type="month"
                    {...register("startDate")}
                  />
                  {errors.startDate && (
                    <p className="text-sm text-red-500">
                      {errors.startDate.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="endDate">
                    End Date <span className="text-red-500">*</span>
                  </Label>
                  <Input id="endDate" type="month" {...register("endDate")} />
                  {errors.endDate && (
                    <p className="text-sm text-red-500">
                      {errors.endDate.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="link">Project Link (Optional)</Label>
                <Input
                  id="link"
                  {...register("link")}
                  placeholder="https://github.com/username/project"
                />
                {errors.link && (
                  <p className="text-sm text-red-500">{errors.link.message}</p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={currentTechs.length === 0}
                >
                  Add Project
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      ) : (
        <Button
          variant="outline"
          className="w-full"
          onClick={() => setShowForm(true)}
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Project
        </Button>
      )}

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleNext}>Next</Button>
      </div>
    </div>
  );
}
