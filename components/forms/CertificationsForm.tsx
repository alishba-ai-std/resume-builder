"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { certificationSchema, CertificationFormData } from "@/lib/schemas";
import { Certification } from "@/types";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PlusCircle, Trash2 } from "lucide-react";

interface CertificationsFormProps {
  defaultValues?: Certification[];
  onNext: (data: Certification[]) => void;
  onBack: () => void;
}

export function CertificationsForm({
  defaultValues,
  onNext,
  onBack,
}: CertificationsFormProps) {
  const [certificationsList, setCertificationsList] = useState<Certification[]>(
    defaultValues || [],
  );
  const [showForm, setShowForm] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CertificationFormData>({
    resolver: zodResolver(certificationSchema),
  });

  const onSubmit = (data: CertificationFormData) => {
    const newCertification: Certification = {
      id: `cert_${Date.now()}`,
      name: data.name,
      issuer: data.issuer,
      date: data.date,
      expiryDate: data.expiryDate || "",
      credentialId: data.credentialId || "",
      link: data.link || "",
    };
    setCertificationsList([...certificationsList, newCertification]);
    reset();
    setShowForm(false);
  };

  const removeCertification = (id: string) => {
    setCertificationsList(certificationsList.filter((cert) => cert.id !== id));
  };

  const handleNext = () => {
    onNext(certificationsList);
  };

  return (
    <div className="space-y-4">
      {certificationsList.map((cert) => (
        <Card key={cert.id}>
          <CardContent className="pt-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="font-semibold text-lg">{cert.name}</h3>
                <p className="text-gray-600">{cert.issuer}</p>
                <p className="text-sm text-gray-500">Issued: {cert.date}</p>
                {cert.expiryDate && (
                  <p className="text-sm text-gray-500">
                    Expires: {cert.expiryDate}
                  </p>
                )}
                {cert.credentialId && (
                  <p className="text-sm text-gray-500">
                    Credential ID: {cert.credentialId}
                  </p>
                )}
                {cert.link && (
                  <a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm text-primary hover:underline"
                  >
                    View Certificate
                  </a>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={() => removeCertification(cert.id)}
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
            <CardTitle>Add Certification</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="name">
                  Certification Name <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="name"
                  {...register("name")}
                  placeholder="AWS Certified Solutions Architect"
                />
                {errors.name && (
                  <p className="text-sm text-red-500">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="issuer">
                  Issuer <span className="text-red-500">*</span>
                </Label>
                <Input
                  id="issuer"
                  {...register("issuer")}
                  placeholder="Amazon Web Services"
                />
                {errors.issuer && (
                  <p className="text-sm text-red-500">
                    {errors.issuer.message}
                  </p>
                )}
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="date">
                    Issue Date <span className="text-red-500">*</span>
                  </Label>
                  <Input id="date" type="month" {...register("date")} />
                  {errors.date && (
                    <p className="text-sm text-red-500">
                      {errors.date.message}
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="expiryDate">Expiry Date (Optional)</Label>
                  <Input
                    id="expiryDate"
                    type="month"
                    {...register("expiryDate")}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="credentialId">Credential ID (Optional)</Label>
                <Input
                  id="credentialId"
                  {...register("credentialId")}
                  placeholder="ABC123456"
                />
              </div>

              <div className="space-y-2">
                <Label htmlFor="link">Certificate Link (Optional)</Label>
                <Input
                  id="link"
                  {...register("link")}
                  placeholder="https://credentials.example.com/cert"
                />
                {errors.link && (
                  <p className="text-sm text-red-500">{errors.link.message}</p>
                )}
              </div>

              <div className="flex gap-2">
                <Button type="submit" className="flex-1">
                  Add Certification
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
          Add Certification
        </Button>
      )}

      <div className="flex justify-between pt-4">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleNext}>Complete</Button>
      </div>
    </div>
  );
}
