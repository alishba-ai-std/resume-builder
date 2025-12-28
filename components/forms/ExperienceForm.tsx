"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { experienceSchema } from "@/lib/schemas";
import { Experience } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2, Sparkles } from "lucide-react";
import { z } from "zod";

// Simplified form schema without achievements array
const experienceFormSchema = z.object({
  company: z.string().min(1, "Company is required"),
  position: z.string().min(1, "Position is required"),
  location: z.string().min(1, "Location is required"),
  startDate: z.string().min(1, "Start date is required"),
  endDate: z.string().optional(),
  current: z.boolean().optional(),
});

type ExperienceFormValues = z.infer<typeof experienceFormSchema>;

interface ExperienceFormProps {
  defaultValues?: Experience[];
  onNext: (data: Experience[]) => void;
  onBack: () => void;
}

export function ExperienceForm({
  defaultValues,
  onNext,
  onBack,
}: ExperienceFormProps) {
  const [experienceList, setExperienceList] = useState<Experience[]>(
    defaultValues || [],
  );
  const [showForm, setShowForm] = useState(false);
  const [enhancing, setEnhancing] = useState<number | null>(null);
  const [achievements, setAchievements] = useState<string[]>([""]);

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ExperienceFormValues>({
    resolver: zodResolver(experienceFormSchema),
  });

  const enhanceAchievement = async (index: number, text: string) => {
    if (!text.trim()) return;

    setEnhancing(index);
    try {
      const response = await fetch("/api/ai/enhance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: text, type: "experience" }),
      });

      const data = await response.json();
      setAchievements((prev) => {
        const updated = [...prev];
        updated[index] = data.enhanced;
        return updated;
      });
    } catch (error) {
      console.error("Error enhancing:", error);
      alert("Failed to enhance content");
    } finally {
      setEnhancing(null);
    }
  };

  const onSubmit = (data: ExperienceFormValues) => {
    const filteredAchievements = achievements.filter((a) => a.trim());
    if (filteredAchievements.length === 0) {
      alert("Please add at least one achievement");
      return;
    }

    setExperienceList([
      ...experienceList,
      {
        ...data,
        id: `exp_${Date.now()}`,
        achievements: filteredAchievements,
        endDate: data.current ? "" : data.endDate || "",
      } as Experience,
    ]);
    reset();
    setAchievements([""]);
    setShowForm(false);
  };

  const removeExperience = (id: string) => {
    setExperienceList(experienceList.filter((exp) => exp.id !== id));
  };

  const handleNext = () => {
    if (experienceList.length === 0) {
      alert("Please add at least one experience entry");
      return;
    }
    onNext(experienceList);
  };

  const addAchievement = () => {
    setAchievements([...achievements, ""]);
  };

  const removeAchievement = (index: number) => {
    if (achievements.length > 1) {
      setAchievements(achievements.filter((_, i) => i !== index));
    }
  };

  const updateAchievement = (index: number, value: string) => {
    setAchievements((prev) => {
      const updated = [...prev];
      updated[index] = value;
      return updated;
    });
  };

  return (
    <div className="space-y-6">
      {/* Experience List */}
      {experienceList.length > 0 && (
        <div className="space-y-4">
          {experienceList.map((exp) => (
            <Card key={exp.id}>
              <CardContent className="pt-6">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{exp.position}</h3>
                    <p className="text-sm text-gray-600">{exp.company}</p>
                    <p className="text-xs text-gray-500">
                      {exp.location} • {exp.startDate} -{" "}
                      {exp.current ? "Present" : exp.endDate}
                    </p>
                    <ul className="mt-2 list-disc list-inside space-y-1">
                      {exp.achievements.map((achievement, idx) => (
                        <li key={idx} className="text-sm">
                          {achievement}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => removeExperience(exp.id)}
                  >
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Add Experience Button */}
      {!showForm && (
        <Button
          onClick={() => setShowForm(true)}
          variant="outline"
          className="w-full"
        >
          <PlusCircle className="mr-2 h-4 w-4" />
          Add Experience
        </Button>
      )}

      {/* Experience Form */}
      {showForm && (
        <Card>
          <CardHeader>
            <CardTitle>Add Experience</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <Label htmlFor="company">Company</Label>
                <Input id="company" {...register("company")} />
                {errors.company && (
                  <p className="text-sm text-red-500">
                    {errors.company.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="position">Position</Label>
                <Input id="position" {...register("position")} />
                {errors.position && (
                  <p className="text-sm text-red-500">
                    {errors.position.message}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="location">Location</Label>
                <Input id="location" {...register("location")} />
                {errors.location && (
                  <p className="text-sm text-red-500">
                    {errors.location.message}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="startDate">Start Date</Label>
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
                <div>
                  <Label htmlFor="endDate">End Date</Label>
                  <Input
                    id="endDate"
                    type="month"
                    {...register("endDate")}
                    disabled={!!watch("current")}
                  />
                  {errors.endDate && (
                    <p className="text-sm text-red-500">
                      {errors.endDate.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <input type="checkbox" id="current" {...register("current")} />
                <Label htmlFor="current" className="cursor-pointer">
                  I currently work here
                </Label>
              </div>

              <div>
                <Label>Achievements</Label>
                <div className="space-y-3">
                  {achievements.map((achievement, index) => (
                    <div key={index} className="flex gap-2">
                      <Textarea
                        value={achievement}
                        onChange={(e) =>
                          updateAchievement(index, e.target.value)
                        }
                        placeholder="Describe your achievement or responsibility"
                        rows={2}
                      />
                      <div className="flex flex-col gap-2">
                        <Button
                          type="button"
                          size="sm"
                          variant="outline"
                          onClick={() => enhanceAchievement(index, achievement)}
                          disabled={enhancing === index}
                        >
                          <Sparkles className="h-4 w-4" />
                        </Button>
                        {achievements.length > 1 && (
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => removeAchievement(index)}
                          >
                            <Trash2 className="h-4 w-4" />
                          </Button>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={addAchievement}
                  className="mt-2"
                >
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Achievement
                </Button>
              </div>

              <div className="flex gap-2">
                <Button type="submit">Add Experience</Button>
                <Button
                  type="button"
                  variant="ghost"
                  onClick={() => setShowForm(false)}
                >
                  Cancel
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Navigation Buttons */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleNext}>Next</Button>
      </div>
    </div>
  );
}
