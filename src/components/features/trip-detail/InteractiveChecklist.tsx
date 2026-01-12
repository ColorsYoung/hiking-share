"use client";

import { useState } from "react";
import { CheckCircle2, Circle, User } from "lucide-react";
import { cn } from "@/lib/utils";

interface ChecklistItem {
  name: string;
  assignedTo?: string; // name or null
}

interface InteractiveChecklistProps {
  initialItems: string[];
}

export function InteractiveChecklist({ initialItems }: InteractiveChecklistProps) {
  // Convert simple string list to object list for state management
  const [items, setItems] = useState<ChecklistItem[]>(
    initialItems.map((item) => ({ name: item, assignedTo: undefined }))
  );

  const handleToggle = (index: number) => {
    setItems((prev) => {
      const newItems = [...prev];
      const item = newItems[index];

      // Toggle assignment (Simulate "Me")
      if (item.assignedTo === "You") {
        item.assignedTo = undefined;
      } else if (!item.assignedTo) {
        item.assignedTo = "You";
      }
      // If assigned to someone else, can't toggle (mock logic)

      return newItems;
    });
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-border p-6">
      <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
        <span className="bg-primary/10 p-1.5 rounded text-primary">✓</span>
        Shared Gear Checklist
      </h3>
      <div className="space-y-3">
        {items.map((item, index) => {
          const isAssigned = !!item.assignedTo;
          const isMe = item.assignedTo === "You";

          return (
            <div
              key={index}
              onClick={() => handleToggle(index)}
              className={cn(
                "flex items-center justify-between p-3 rounded-lg border cursor-pointer transition-all",
                isMe
                  ? "bg-emerald-50 border-emerald-200"
                  : isAssigned
                    ? "bg-slate-50 border-slate-200 opacity-75"
                    : "bg-white border-slate-100 hover:border-emerald-200"
              )}
            >
              <div className="flex items-center gap-3">
                {isMe ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                ) : (
                  <Circle className="w-5 h-5 text-slate-300" />
                )}
                <span className={cn("font-medium", isMe ? "text-emerald-900" : "text-slate-700")}>
                  {item.name}
                </span>
              </div>

              {isAssigned && (
                <div className="flex items-center gap-1.5 text-xs font-semibold px-2 py-1 rounded-full bg-white/50 border border-black/5">
                  <User className="w-3 h-3" />
                  {item.assignedTo}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <p className="mt-4 text-xs text-muted-foreground text-center">
        Tap an item to volunteer bringing it.
      </p>
    </div>
  );
}
