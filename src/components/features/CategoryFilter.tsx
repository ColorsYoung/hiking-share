"use client";

import { cn } from "@/lib/utils";
import { LayoutGrid, Mountain, Footprints, Tent, Binoculars } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

interface CategoryFilterProps {
  selectedCategory: string | null;
  onSelectCategory: (category: string | null) => void;
}

const CATEGORIES = [
  { id: "Hiking", labelKey: "hiking", icon: Mountain, gradient: "from-emerald-500 to-teal-500" },
  { id: "Trekking", labelKey: "trekking", icon: Footprints, gradient: "from-blue-500 to-indigo-500" },
  { id: "Camping", labelKey: "camping", icon: Tent, gradient: "from-amber-500 to-orange-500" },
  { id: "Climbing", labelKey: "climbing", icon: Binoculars, gradient: "from-purple-500 to-pink-500" },
];

export function CategoryFilter({ selectedCategory, onSelectCategory }: CategoryFilterProps) {
  const { t } = useLanguage();

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar">
      <button
        onClick={() => onSelectCategory(null)}
        className={cn(
          "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 whitespace-nowrap",
          selectedCategory === null
            ? "bg-gradient-to-r from-primary to-accent text-white shadow-xl shadow-primary/30 scale-105"
            : "bg-white text-slate-600 border border-slate-200 hover:border-primary hover:text-primary hover:shadow-lg"
        )}
      >
        <LayoutGrid className="w-4 h-4" />
        <span>{t.home.category.all}</span>
      </button>

      {CATEGORIES.map((category) => {
        const Icon = category.icon;
        const isSelected = selectedCategory === category.id;

        return (
          <button
            key={category.id}
            onClick={() => onSelectCategory(isSelected ? null : category.id)}
            className={cn(
              "flex items-center gap-2 px-6 py-3 rounded-2xl font-medium transition-all duration-300 whitespace-nowrap",
              isSelected
                ? `bg-gradient-to-r ${category.gradient} text-white shadow-xl scale-105`
                : "bg-white text-slate-600 border border-slate-200 hover:border-primary hover:text-primary hover:shadow-lg"
            )}
          >
            <Icon className="w-4 h-4" />
            <span>
              {/* @ts-ignore */}
              {t.home.category[category.labelKey]}
            </span>
          </button>
        );
      })}
    </div>
  );
}
