import { cn } from "@/lib/utils";
import { Check } from "lucide-react";

interface StepIndicatorProps {
  currentStep: number;
  totalSteps: number;
}

export function StepIndicator({ currentStep, totalSteps }: StepIndicatorProps) {
  return (
    <div className="flex items-center justify-center w-full mb-8">
      {Array.from({ length: totalSteps }).map((_, index) => {
        const step = index + 1;
        const isCompleted = step < currentStep;
        const isCurrent = step === currentStep;

        return (
          <div key={step} className="flex items-center">
            {/* Line connector */}
            {index > 0 && (
              <div
                className={cn(
                  "w-12 h-1 mx-2 rounded",
                  isCompleted ? "bg-emerald-600" : "bg-slate-200"
                )}
              />
            )}

            {/* Step Circle */}
            <div
              className={cn(
                "flex items-center justify-center w-10 h-10 rounded-full border-2 font-bold transition-all duration-300",
                isCompleted
                  ? "bg-emerald-600 border-emerald-600 text-white"
                  : isCurrent
                    ? "bg-white border-emerald-600 text-emerald-600 ring-4 ring-emerald-50"
                    : "bg-white border-slate-200 text-slate-300"
              )}
            >
              {isCompleted ? <Check className="w-6 h-6" /> : step}
            </div>
          </div>
        );
      })}
    </div>
  );
}
