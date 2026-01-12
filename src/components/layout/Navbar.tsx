"use client";

import Link from "next/link";
import { Mountain, Menu, X, Globe, Plus } from "lucide-react";
import { useState } from "react";
import { useLanguage } from "@/contexts/LanguageContext";

export function Navbar() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { t, language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'th' ? 'en' : 'th');
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white/80 backdrop-blur-lg border-b border-slate-200/50 shadow-sm">
      <div className="container mx-auto px-4 max-w-7xl h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-2 group">
          <div className="bg-gradient-to-br from-primary to-accent p-2 rounded-xl shadow-lg group-hover:shadow-xl transition-shadow">
            <Mountain className="w-5 h-5 text-white" />
          </div>
          <span className="font-bold text-xl gradient-text hidden sm:block">
            Hiking Share
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          <Link
            href="/"
            className="text-sm font-medium text-slate-600 hover:text-primary transition-colors relative group"
          >
            {t.nav.explore}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            href="/my-trips"
            className="text-sm font-medium text-slate-600 hover:text-primary transition-colors relative group"
          >
            {t.sidebar.myTrips}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </Link>
          <Link
            href="/saved"
            className="text-sm font-medium text-slate-600 hover:text-primary transition-colors relative group"
          >
            {t.nav.saved}
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-primary group-hover:w-full transition-all duration-300"></span>
          </Link>
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3">
          <button
            onClick={toggleLanguage}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
          >
            <Globe className="w-3.5 h-3.5" />
            {language.toUpperCase()}
          </button>

          <Link
            href="/create-trip"
            className="hidden md:flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-primary to-primary-dark text-white text-sm font-medium rounded-full hover:shadow-lg hover:scale-105 transition-all"
          >
            <Plus className="w-4 h-4" />
            {t.nav.createTrip}
          </Link>

          {/* Mobile Menu Toggle */}
          <button
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg transition-colors"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white shadow-lg">
          <div className="container mx-auto px-4 py-4 space-y-3">
            <Link
              href="/"
              className="block text-base font-medium text-slate-700 py-2 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.nav.explore}
            </Link>
            <Link
              href="/my-trips"
              className="block text-base font-medium text-slate-700 py-2 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.sidebar.myTrips}
            </Link>
            <Link
              href="/saved"
              className="block text-base font-medium text-slate-700 py-2 hover:text-primary transition-colors"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.nav.saved}
            </Link>
            <Link
              href="/create-trip"
              className="block w-full text-center px-4 py-2.5 bg-gradient-to-r from-primary to-primary-dark text-white font-medium rounded-lg mt-2"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {t.nav.createTrip}
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
