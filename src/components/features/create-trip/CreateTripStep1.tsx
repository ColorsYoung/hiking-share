"use client";

import { Calendar, MapPin, Users } from "lucide-react";
import { TripFormData } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

interface Step1Props {
  data: TripFormData;
  updateData: (updates: Partial<TripFormData>) => void;
}

export function CreateTripStep1({ data, updateData }: Step1Props) {
  const { t } = useLanguage();

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-right-8 duration-500">
      <div className="text-center mb-6">
        <h3 className="text-lg font-semibold text-foreground">{t.createTrip.step1.title}</h3>
        <p className="text-sm text-muted-foreground">{t.createTrip.step1.subtitle}</p>
      </div>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-foreground mb-1">{t.createTrip.step1.tripName}</label>
          <input
            type="text"
            value={data.title}
            onChange={(e) => updateData({ title: e.target.value })}
            className="w-full p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all"
            placeholder={t.createTrip.step1.tripNamePlaceholder}
            autoFocus
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t.createTrip.step1.location}</label>
            <div className="relative">
              <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="text"
                value={data.location}
                onChange={(e) => updateData({ location: e.target.value })}
                className="w-full pl-10 p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none"
                placeholder={t.createTrip.step1.locationPlaceholder}
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t.createTrip.step1.tripDate}</label>
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="date"
                value={data.date}
                onChange={(e) => updateData({ date: e.target.value })}
                className="w-full pl-10 p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t.createTrip.step1.maxMembers}</label>
            <div className="relative">
              <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <input
                type="number"
                min="1"
                value={data.maxMembers}
                onChange={(e) => updateData({ maxMembers: parseInt(e.target.value) || 0 })}
                className="w-full pl-10 p-3 rounded-lg border border-input bg-background focus:ring-2 focus:ring-primary outline-none"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-foreground mb-1">{t.createTrip.step1.difficulty}</label>
            <div className="grid grid-cols-3 gap-2">
              {[1, 2, 3].map((level) => (
                <button
                  key={level}
                  type="button"
                  onClick={() => updateData({ difficulty: level as 1 | 2 | 3 })}
                  className={`p-2 rounded-lg border text-sm font-medium transition-colors ${data.difficulty === level
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground hover:bg-muted"
                    }`}
                >
                  {level}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
