"use client";

import { useState } from "react";
import { useForm, useFieldArray } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { skillSchema, SkillFormData } from "@/lib/schemas";
import { Skill } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2, X } from "lucide-react";

interface SkillsFormProps {
  defaultValues?: Skill[];
  onNext: (data: Skill[]) => void;
  onBack: () => void;
}

export function SkillsForm({ defaultValues, onNext, onBack }: SkillsFormProps) {
  const [skillsList, setSkillsList] = useState<Skill[]>(defaultValues || []);
  const [showForm, setShowForm] = useState(false);
  const [currentSkills, setCurrentSkills] = useState<string[]>([]);
  const [skillInput, setSkillInput] = useState("");

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SkillFormData>({
    resolver: zodResolver(skillSchema),
  });

  const addSkillToList = () => {
    if (skillInput.trim() && !currentSkills.includes(skillInput.trim())) {
      setCurrentSkills([...currentSkills, skillInput.trim()]);
      setSkillInput("");
    }
  };

  const removeSkillFromList = (skill: string) => {
    setCurrentSkills(currentSkills.filter((s) => s !== skill));
  };

  const onSubmit = (data: SkillFormData) => {
    if (currentSkills.length === 0) {
      alert("Please add at least one skill");
      return;
    }

    setSkillsList([
      ...skillsList,
      { ...data, id: `skill_${Date.now()}`, skills: currentSkills },
    ]);
    reset();
    setCurrentSkills([]);
    setShowForm(false);
  };

  const removeSkillCategory = (id: string) => {
    setSkillsList(skillsList.filter((skill) => skill.id !== id));
  };

  const handleNext = () => {
    if (skillsList.length === 0) {
      alert("Please add at least one skill category");
      return;
    }
    onNext(skillsList);
  };

  return (
    <div className="space-y-4">
      {skillsList.map((skillCat) => (
        <Card key={skillCat.id}>
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-lg mb-2">
                  {skillCat.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {skillCat.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeSkillCategory(skillCat.id)}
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
            <CardTitle>Add Skill Category</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <input
                type="hidden"
                {...register("id")}
                value={`skill_${Date.now()}`}
              />

              <div className="space-y-2">
                <Label htmlFor="category">
                  Category <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="category"
                  {...register("category")}
                  placeholder="e.g., Programming Languages, Frameworks, Tools"
                />
                {errors.category && (
                  <p className="text-sm text-red-500">
                    {errors.category.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>
                  Skills <span className="text-red-500">*</span>
                </Label>
                <div className="flex gap-2">
                  <Input
                    value={skillInput}
                    onChange={(e) => setSkillInput(e.target.value)}
                    placeholder="Type a skill and press Add"
                    onKeyPress={(e) => {
                      if (e.key === "Enter") {
                        e.preventDefault();
                        addSkillToList();
                      }
                    }}
                  />
                  <Button type="button" onClick={addSkillToList}>
                    Add
                  </Button>
                </div>

                {currentSkills.length > 0 && (
                  <div className="flex flex-wrap gap-2 mt-2">
                    {currentSkills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm flex items-center gap-2"
                      >
                        {skill}
                        <button
                          type="button"
                          onClick={() => removeSkillFromList(skill)}
                          className="hover:bg-primary/20 rounded-full"
                        >
                          <X className="h-3 w-3" />
                        </button>
                      </span>
                    ))}
                  </div>
                )}

                {currentSkills.length === 0 && (
                  <p className="text-sm text-gray-500">
                    Add skills to this category
                  </p>
                )}
              </div>

              <div className="flex gap-2">
                <Button
                  type="submit"
                  className="flex-1"
                  disabled={currentSkills.length === 0}
                >
                  Add Category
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
          Add Skill Category
        </Button>
      )}

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleNext} disabled={skillsList.length === 0}>
          Next
        </Button>
      </div>
    </div>
  );
}
