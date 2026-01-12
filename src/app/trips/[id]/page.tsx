import { MOCK_TRIPS } from "@/data/mock-trips";
import { notFound } from "next/navigation";
import { Calendar, MapPin, Users, ArrowLeft, Wallet, ShieldAlert } from "lucide-react";
import Link from "next/link";
import { InteractiveChecklist } from "@/components/features/trip-detail/InteractiveChecklist";
import { StatusBadge, DifficultyBadge } from "@/components/ui/StatusBadge";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TripDetailPage({ params }: PageProps) {
  const { id } = await params;
  const trip = MOCK_TRIPS.find((t) => t.id === id);

  if (!trip) {
    notFound();
  }

  // Calculate detailed budget breakdown (Mock logic based on total)
  // Assuming: Van 40%, Food 40%, Others 20%
  const budgetBreakdown = [
    { label: "Van Rental & Fuel", amount: trip.budget * 0.4, icon: "🚐" },
    { label: "Food & Water", amount: trip.budget * 0.4, icon: "🍱" },
    { label: "Entrance Fees & Porter", amount: trip.budget * 0.2, icon: "🎫" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-500">
      {/* Back Nav */}
      <Link href="/" className="inline-flex items-center text-sm text-muted-foreground hover:text-primary transition-colors">
        <ArrowLeft className="w-4 h-4 mr-1" />
        Back to Explore
      </Link>

      {/* Header Section */}
      <div className="space-y-4">
        <div className="relative h-[300px] md:h-[400px] w-full rounded-2xl overflow-hidden shadow-lg">
          <img
            src={trip.image}
            alt={trip.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute top-4 right-4">
            <StatusBadge status={trip.status} className="bg-white/90 backdrop-blur" />
          </div>
          <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 to-transparent p-6 text-white">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">{trip.title}</h1>
            <div className="flex items-center gap-4 text-sm md:text-base text-gray-200">
              <div className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-emerald-400" />
                {trip.location}
              </div>
            </div>
          </div>
        </div>

        {/* Quick Info Bar */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="bg-card p-4 rounded-xl border border-border flex flex-col items-center text-center">
            <Calendar className="w-5 h-5 text-emerald-600 mb-2" />
            <span className="text-xs text-muted-foreground uppercase">Date</span>
            <span className="font-semibold text-sm">{new Date(trip.date).toLocaleDateString()}</span>
          </div>
          <div className="bg-card p-4 rounded-xl border border-border flex flex-col items-center text-center">
            <Users className="w-5 h-5 text-amber-500 mb-2" />
            <span className="text-xs text-muted-foreground uppercase">Members</span>
            <span className="font-semibold text-sm">{trip.members.current} / {trip.members.max} Joined</span>
          </div>
          <div className="bg-card p-4 rounded-xl border border-border flex flex-col items-center text-center">
            <ShieldAlert className="w-5 h-5 text-blue-500 mb-2" />
            <span className="text-xs text-muted-foreground uppercase">Difficulty</span>
            <DifficultyBadge level={trip.difficulty} />
          </div>
          <div className="bg-emerald-50 p-4 rounded-xl border border-emerald-100 flex flex-col items-center text-center">
            <Wallet className="w-5 h-5 text-emerald-700 mb-2" />
            <span className="text-xs text-emerald-600 uppercase">Cost / Person</span>
            <span className="font-bold text-emerald-800">฿{trip.costPerPerson.toLocaleString()}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Description */}
          <section>
            <h2 className="text-xl font-bold mb-4">About this Trip</h2>
            <p className="text-muted-foreground leading-relaxed">
              {trip.description}
            </p>
          </section>

          {/* Checklist */}
          <section>
            <InteractiveChecklist initialItems={trip.checklist} />
          </section>
        </div>

        {/* Sidebar / Budget Details */}
        <div className="space-y-6">
          <div className="bg-card p-6 rounded-xl border border-border shadow-sm">
            <h3 className="font-bold mb-4 flex items-center gap-2">
              <Wallet className="w-4 h-4 text-muted-foreground" />
              Trip Budget Breakdown
            </h3>
            <div className="space-y-3">
              {budgetBreakdown.map((item, idx) => (
                <div key={idx} className="flex justify-between items-center text-sm">
                  <span className="text-muted-foreground flex items-center gap-2">
                    <span>{item.icon}</span> {item.label}
                  </span>
                  <span className="font-mono font-medium">฿{item.amount.toLocaleString()}</span>
                </div>
              ))}
              <div className="pt-3 border-t border-border mt-2 flex justify-between items-center font-bold">
                <span>Total Budget</span>
                <span className="text-emerald-600">฿{trip.budget.toLocaleString()}</span>
              </div>
            </div>
          </div>

          {/* Call to Action */}
          <div className="bg-emerald-900 text-white p-6 rounded-xl text-center space-y-4 shadow-lg">
            <h3 className="font-bold text-lg">Ready to Join?</h3>
            <p className="text-emerald-200 text-sm">
              {trip.members.max - trip.members.current} spots remaining! Join now to lock in your spot.
            </p>
            <button className="w-full py-3 bg-amber-500 hover:bg-amber-600 text-black font-bold rounded-lg transition-all transform hover:scale-105">
              Join This Trip
            </button>
            <p className="text-xs text-emerald-300">No payment required today.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
