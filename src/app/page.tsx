"use client";

import { useState, useMemo } from "react";
import { Search, Sparkles, TrendingUp, MapPin } from "lucide-react";
import { MOCK_TRIPS } from "@/data/mock-trips";
import { TripCard } from "@/components/ui/TripCard";
import { CategoryFilter } from "@/components/features/CategoryFilter";
import { Trip } from "@/types";
import { useLanguage } from "@/contexts/LanguageContext";

export default function Home() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const { t } = useLanguage();

  const filteredTrips = useMemo(() => {
    return MOCK_TRIPS.filter((trip) => {
      const lowerQuery = query.toLowerCase();
      const matchesSearch =
        trip.title.toLowerCase().includes(lowerQuery) ||
        trip.location.toLowerCase().includes(lowerQuery);

      const matchesCategory = selectedCategory ? trip.category === selectedCategory : true;

      return matchesSearch && matchesCategory;
    });
  }, [query, selectedCategory]);

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}></div>
        </div>

        <div className="container mx-auto px-4 max-w-7xl py-20 md:py-32 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-white text-sm font-medium border border-white/20">
              <Sparkles className="w-4 h-4" />
              <span>แพลตฟอร์มหาเพื่อนเดินป่าอันดับ 1 ในไทย</span>
            </div>

            {/* Title */}
            <div className="space-y-4 animate-in fade-in duration-1000">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight">
                {t.home.heroTitle}
              </h1>
              <p className="text-lg md:text-xl text-white/90 max-w-2xl mx-auto font-light">
                {t.home.heroSubtitle}
              </p>
            </div>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto group animate-in slide-in-from-bottom-5 duration-1000 delay-300">
              <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <input
                type="text"
                placeholder={t.home.searchPlaceholder}
                className="w-full pl-14 pr-6 py-5 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-white/50 text-slate-800 placeholder:text-slate-400 focus:outline-none focus:ring-4 focus:ring-white/30 focus:border-white transition-all shadow-2xl text-lg"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 max-w-2xl mx-auto pt-8">
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">50+</div>
                <div className="text-sm text-white/80 mt-1">ทริปที่เปิดรับ</div>
              </div>
              <div className="text-center border-x border-white/20">
                <div className="text-3xl md:text-4xl font-bold text-white">1,200+</div>
                <div className="text-sm text-white/80 mt-1">นักเดินทาง</div>
              </div>
              <div className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-white">4.9★</div>
                <div className="text-sm text-white/80 mt-1">คะแนนเฉลี่ย</div>
              </div>
            </div>
          </div>
        </div>

        {/* Wave Separator */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" className="w-full h-auto">
            <path
              fill="#fafbfc"
              d="M0,64L48,69.3C96,75,192,85,288,80C384,75,480,53,576,48C672,43,768,53,864,58.7C960,64,1056,64,1152,58.7C1248,53,1344,43,1392,37.3L1440,32L1440,120L1392,120C1344,120,1248,120,1152,120C1056,120,960,120,864,120C768,120,672,120,576,120C480,120,384,120,288,120C192,120,96,120,48,120L0,120Z"
            ></path>
          </svg>
        </div>
      </section>

      {/* Main Content */}
      <section className="container mx-auto px-4 max-w-7xl py-12 md:py-16">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-slate-800 mb-2">
              {t.home.upcomingTrips}
            </h2>
            <p className="text-slate-500">
              {filteredTrips.length} {t.home.tripsFound} • อัพเดทล่าสุด: วันนี้
            </p>
          </div>

          <div className="flex items-center gap-2 text-sm text-slate-600">
            <TrendingUp className="w-4 h-4 text-secondary" />
            <span>กำลังได้รับความนิยม</span>
          </div>
        </div>

        {/* Category Filter */}
        <div className="mb-12">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
          />
        </div>

        {/* Trips Grid */}
        {filteredTrips.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredTrips.map((trip) => (
              <TripCard key={trip.id} trip={trip} />
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-gradient-to-br from-slate-50 to-slate-100 rounded-3xl border-2 border-dashed border-slate-200">
            <div className="bg-white w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg">
              <MapPin className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-3">{t.home.noTrips}</h3>
            <p className="text-slate-500 mb-8">ลองเปลี่ยนคำค้นหาหรือเลือกหมวดหมู่อื่นดูนะ</p>
            <button
              onClick={() => { setQuery(""); setSelectedCategory(null); }}
              className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-full font-medium hover:shadow-xl transition-all"
            >
              {t.home.clearFilters}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}
