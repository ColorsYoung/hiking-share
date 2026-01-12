"use client";

import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

interface StatusBadgeProps {
  status: "open" | "full" | "completed" | "cancelled";
  className?: string;
}

const styles = {
  open: "bg-gradient-to-r from-emerald-500 to-teal-500 text-white border-0",
  full: "bg-gradient-to-r from-amber-500 to-orange-500 text-white border-0",
  completed: "bg-gradient-to-r from-slate-400 to-slate-500 text-white border-0",
  cancelled: "bg-gradient-to-r from-red-500 to-pink-500 text-white border-0",
};

export function StatusBadge({ status, className }: StatusBadgeProps) {
  const { t } = useLanguage();

  const labels = {
    open: t.status.open,
    full: t.status.full,
    completed: t.status.completed,
    cancelled: t.status.cancelled,
  };

  return (
    <span
      className={cn(
        "inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-lg",
        styles[status],
        className
      )}
    >
      {labels[status]}
    </span>
  );
}

export function DifficultyBadge({ level }: { level: 1 | 2 | 3 }) {
  const { t } = useLanguage();

  const config = {
    1: { label: t.difficulty.easy, color: "text-emerald-600 bg-emerald-50 border-emerald-200" },
    2: { label: t.difficulty.moderate, color: "text-amber-600 bg-amber-50 border-amber-200" },
    3: { label: t.difficulty.hard, color: "text-red-600 bg-red-50 border-red-200" },
  };

  return (
    <span className={cn("px-2.5 py-1 rounded-lg text-xs font-bold border", config[level].color)}>
      {config[level].label}
    </span>
  );
}
