"use client";

import Link from "next/link";
import { Compass, Calendar, Heart, Settings, PlusCircle } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { useLanguage } from "@/contexts/LanguageContext";

export function Sidebar() {
  const pathname = usePathname();
  const { t } = useLanguage();

  const sidebarItems = [
    { icon: Compass, label: t.sidebar.exploreFeed, href: "/" },
    { icon: Calendar, label: t.sidebar.myTrips, href: "/my-trips" },
    { icon: Heart, label: t.sidebar.savedTrips, href: "/saved" },
    { icon: PlusCircle, label: t.sidebar.createTrip, href: "/create-trip" },
    { icon: Settings, label: t.sidebar.settings, href: "/settings" },
  ];

  return (
    <aside className="hidden lg:block w-64 h-[calc(100vh-4rem)] sticky top-16 border-r border-border bg-background/50 backdrop-blur-sm p-6 overflow-y-auto">
      <div className="space-y-6">
        <div>
          <h3 className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-4">
            {t.sidebar.menu}
          </h3>
          <nav className="space-y-2">
            {sidebarItems.map((item) => {
              const isActive = pathname === item.href;
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    isActive
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  )}
                >
                  <Icon className="w-5 h-5" />
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="pt-6 border-t border-border">
          <div className="bg-gradient-to-br from-emerald-900 to-emerald-800 rounded-xl p-4 text-white shadow-lg shadow-emerald-900/20">
            <h4 className="font-semibold mb-1">{t.sidebar.premium.title}</h4>
            <p className="text-xs text-emerald-100 mb-3">
              {t.sidebar.premium.desc}
            </p>
            <button className="w-full py-1.5 bg-white/10 hover:bg-white/20 rounded text-xs font-medium transition-colors">
              {t.sidebar.premium.button}
            </button>
          </div>
        </div>
      </div>
    </aside>
  );
}
