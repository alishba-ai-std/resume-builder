"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

export interface Step {
  id: string;
  title: string;
  description: string;
}

interface StepperProps {
  steps: Step[];
  currentStep: number;
  onStepClick?: (stepIndex: number) => void;
}

export function Stepper({ steps, currentStep, onStepClick }: StepperProps) {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => (
          <div
            key={step.id}
            className="flex flex-col items-center flex-1 relative"
          >
            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={cn(
                  "absolute top-5 left-1/2 w-full h-0.5 -z-10",
                  index < currentStep ? "bg-primary" : "bg-gray-300",
                )}
              />
            )}

            {/* Step Circle */}
            <button
              onClick={() => onStepClick?.(index)}
              disabled={index > currentStep}
              className={cn(
                "w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all",
                index < currentStep
                  ? "bg-primary text-white"
                  : index === currentStep
                    ? "bg-primary text-white ring-4 ring-primary/20"
                    : "bg-gray-200 text-gray-500 cursor-not-allowed",
              )}
            >
              {index < currentStep ? <Check className="h-5 w-5" /> : index + 1}
            </button>

            {/* Step Label */}
            <div className="mt-2 text-center">
              <div
                className={cn(
                  "text-sm font-medium",
                  index <= currentStep ? "text-primary" : "text-gray-500",
                )}
              >
                {step.title}
              </div>
              <div className="text-xs text-gray-500 mt-1 hidden sm:block">
                {step.description}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
