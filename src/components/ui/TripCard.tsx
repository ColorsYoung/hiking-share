"use client";

import Link from "next/link";
import { Trip } from "@/types";
import { Calendar, MapPin, Users, Wallet, TrendingUp } from "lucide-react";
import { StatusBadge, DifficultyBadge } from "./StatusBadge";
import { useLanguage } from "@/contexts/LanguageContext";

interface TripCardProps {
  trip: Trip;
}

export function TripCard({ trip }: TripCardProps) {
  const { language, t } = useLanguage();

  const formattedDate = new Date(trip.date).toLocaleDateString(language === 'th' ? "th-TH" : "en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });

  const percentFull = Math.round((trip.members.current / trip.members.max) * 100);

  return (
    <Link href={`/trips/${trip.id}`} className="group block">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl transition-all duration-500 group-hover:-translate-y-2 border border-slate-100">
        {/* Image Display */}
        <div className="relative h-56 w-full bg-gradient-to-br from-slate-100 to-slate-200 overflow-hidden">
          <img
            src={trip.image}
            alt={trip.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent"></div>

          {/* Status Badge */}
          <div className="absolute top-4 right-4">
            <StatusBadge status={trip.status} />
          </div>

          {/* Category Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-slate-800">
              {trip.category}
            </span>
          </div>

          {/* Location */}
          <div className="absolute bottom-4 left-4 right-4">
            <div className="flex items-center gap-2 text-white">
              <MapPin className="w-4 h-4" />
              <span className="text-sm font-medium">{trip.location}</span>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="p-5 space-y-4">
          <div>
            <h3 className="font-bold text-xl text-slate-800 line-clamp-2 group-hover:text-primary transition-colors mb-2">
              {trip.title}
            </h3>
            <p className="text-sm text-slate-500 line-clamp-2">{trip.description}</p>
          </div>

          <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-2 text-slate-600">
              <Calendar className="w-4 h-4 text-primary" />
              <span>{formattedDate}</span>
            </div>
            <DifficultyBadge level={trip.difficulty} />
          </div>

          <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
            {/* Members */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 text-slate-600">
                <Users className="w-4 h-4 text-accent" />
                <span className="text-sm font-medium">{trip.members.current}/{trip.members.max}</span>
              </div>
              {/* Progress Bar */}
              <div className="w-20 h-2 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-accent to-primary rounded-full transition-all duration-300"
                  style={{ width: `${percentFull}%` }}
                />
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-1.5">
              <Wallet className="w-4 h-4 text-secondary" />
              <div className="text-right">
                <div className="flex items-baseline gap-1">
                  <span className="text-lg font-bold text-slate-800">{trip.costPerPerson.toLocaleString()}</span>
                  <span className="text-xs text-slate-500">{t.tripCard.baht}</span>
                </div>
                <span className="text-xs text-slate-400">{t.tripCard.perPerson}</span>
              </div>
            </div>
          </div>

          {/* Trending indicator for popular trips */}
          {trip.members.current >= trip.members.max * 0.7 && (
            <div className="flex items-center gap-1.5 text-xs text-secondary font-medium pt-2">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>ใกล้เต็ม!</span>
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}
