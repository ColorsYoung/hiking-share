"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { StepIndicator } from "@/components/forms/StepIndicator";
import { CreateTripStep1 } from "@/components/features/create-trip/CreateTripStep1";
import { CreateTripStep2 } from "@/components/features/create-trip/CreateTripStep2";
import { ArrowLeft, ArrowRight, Save } from "lucide-react";
import { TripFormData } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

export default function CreateTripPage() {
  const router = useRouter();
  const { t } = useLanguage();
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<TripFormData>({
    title: "",
    location: "",
    date: "",
    maxMembers: 1,
    difficulty: 1,
    expenses: {
      van: 0,
      porter: 0,
      food: 0,
    },
  });

  const updateData = (updates: Partial<TripFormData>) => {
    setFormData((prev) => ({ ...prev, ...updates }));
  };

  const nextStep = () => {
    if (currentStep < 2) setCurrentStep((prev) => prev + 1);
  };

  const prevStep = () => {
    if (currentStep > 1) setCurrentStep((prev) => prev - 1);
  };

  const handleSubmit = () => {
    // Mock Submission
    alert("Trip Created Successfully! (Mock)");
    router.push("/");
  };

  const isStep1Valid = formData.title && formData.location && formData.date && formData.maxMembers > 0;

  // Basic validation logic
  const canProceed = () => {
    if (currentStep === 1) return isStep1Valid;
    return true;
  }

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8 text-center space-y-2">
        <h1 className="text-3xl font-bold text-foreground">{t.createTrip.title}</h1>
        <p className="text-muted-foreground">{t.createTrip.subtitle}</p>
      </div>

      <StepIndicator currentStep={currentStep} totalSteps={2} />

      <div className="bg-card border border-border rounded-2xl p-6 md:p-8 shadow-sm min-h-[400px] flex flex-col justify-between">
        <div>
          {currentStep === 1 && (
            <CreateTripStep1 data={formData} updateData={updateData} />
          )}
          {currentStep === 2 && (
            <CreateTripStep2 data={formData} updateData={updateData} />
          )}
        </div>

        <div className="mt-8 flex justify-between pt-4 border-t border-border">
          <button
            onClick={prevStep}
            disabled={currentStep === 1}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${currentStep === 1
              ? "text-muted-foreground opacity-50 cursor-not-allowed"
              : "text-foreground hover:bg-muted"
              }`}
          >
            <ArrowLeft className="w-4 h-4" />
            {t.createTrip.back}
          </button>

          {currentStep < 2 ? (
            <button
              onClick={nextStep}
              disabled={!canProceed()}
              className={`flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium transition-colors ${canProceed()
                ? "bg-primary text-primary-foreground hover:bg-emerald-900 shadow-lg hover:shadow-xl"
                : "bg-muted text-muted-foreground cursor-not-allowed"
                }`}
            >
              {t.createTrip.nextStep}
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 px-6 py-2.5 bg-secondary text-secondary-foreground rounded-lg font-bold hover:bg-amber-600 transition-colors shadow-lg hover:shadow-xl"
            >
              {t.createTrip.createButton}
              <Save className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
