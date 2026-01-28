"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { educationSchema, EducationFormData } from "@/lib/schemas";
import { Education } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2 } from "lucide-react";

interface EducationFormProps {
  defaultValues?: Education[];
  onNext: (data: Education[]) => void;
  onBack: () => void;
}

export function EducationForm({
  defaultValues,
  onNext,
  onBack,
}: EducationFormProps) {
  const [educationList, setEducationList] = useState<Education[]>(
    defaultValues || [],
  );
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<EducationFormData>({
    resolver: zodResolver(educationSchema),
  });

  const onSubmit = (data: EducationFormData) => {
    const newEducation: Education = {
      id: `edu_${Date.now()}`,
      institution: data.institution,
      degree: data.degree,
      fieldOfStudy: data.fieldOfStudy,
      startDate: data.startDate,
      endDate: data.endDate,
      gpa: data.gpa || "",
      achievements: data.achievements || [],
    };
    setEducationList([...educationList, newEducation]);
    reset();
    setShowForm(false);
  };

  const removeEducation = (id: string) => {
    setEducationList(educationList.filter((edu) => edu.id !== id));
  };

  const handleNext = () => {
    if (educationList.length === 0) {
      alert("Please add at least one education entry");
      return;
    }
    onNext(educationList);
  };

  return (
    <div className="space-y-4">
      {educationList.map((edu) => (
        <Card key={edu.id}>
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-semibold text-lg">
                  {edu.degree} in {edu.fieldOfStudy}
                </h3>
                <p className="text-gray-600">{edu.institution}</p>
                <p className="text-sm text-gray-500">
                  {edu.startDate} - {edu.endDate}
                </p>
                {edu.gpa && <p className="text-sm">GPA: {edu.gpa}</p>}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeEducation(edu.id)}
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
            <CardTitle>Add Education</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="institution">
                  Institution <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="institution"
                  {...register("institution")}
                  placeholder="University Name"
                />
                {errors.institution && (
                  <p className="text-sm text-red-500">
                    {errors.institution.message}
                  </p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="degree">
                    Degree <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="degree"
                    {...register("degree")}
                    placeholder="Bachelor of Science"
                  />
                  {errors.degree && (
                    <p className="text-sm text-red-500">
                      {errors.degree.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="fieldOfStudy">
                    Field of Study <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="fieldOfStudy"
                    {...register("fieldOfStudy")}
                    placeholder="Computer Science"
                  />
                  {errors.fieldOfStudy && (
                    <p className="text-sm text-red-500">
                      {errors.fieldOfStudy.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-4">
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

                <div className="space-y-2">
                  <Label htmlFor="gpa">GPA (Optional)</Label>
                  <Input id="gpa" {...register("gpa")} placeholder="3.8" />
                </div>
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  Add Education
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
          Add Education
        </Button>
      )}

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleNext} disabled={educationList.length === 0}>
          Next
        </Button>
      </div>
    </div>
  );
}
