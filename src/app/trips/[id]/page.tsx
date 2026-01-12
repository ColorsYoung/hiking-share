import { MOCK_TRIPS } from "@/data/mock-trips";
import { notFound } from "next/navigation";
import { Calendar, MapPin, Users, ArrowLeft, Wallet, Info, TrendingUp } from "lucide-react";
import Link from "next/link";
import { StatusBadge, DifficultyBadge } from "@/components/ui/StatusBadge";
import { ImageCarousel } from "@/components/ui/ImageCarousel";

interface PageProps {
  params: Promise<{ id: string }>;
}

export default async function TripDetailPage({ params }: PageProps) {
  const { id } = await params;
  const trip = MOCK_TRIPS.find((t) => t.id === id);

  if (!trip) {
    notFound();
  }

  const formattedDate = new Date(trip.date).toLocaleDateString("th-TH", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const spotsLeft = trip.members.max - trip.members.current;
  const percentFull = Math.round((trip.members.current / trip.members.max) * 100);

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
      <div className="container mx-auto px-4 max-w-6xl py-8">
        {/* Back Button */}
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-slate-600 hover:text-primary transition-colors mb-6 group"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          <span>กลับไปหน้าแรก</span>
        </Link>

        {/* Hero Image Gallery */}
        <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl mb-8">
          <ImageCarousel
            images={trip.images || [trip.image]}
            alt={trip.title}
            autoSlide={true}
            autoSlideInterval={5000}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none"></div>

          {/* Floating Info on Image */}
          <div className="absolute top-6 right-6 flex gap-3">
            <StatusBadge status={trip.status} />
            <span className="px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold">
              {trip.category}
            </span>
          </div>

          {/* Title Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12 text-white">
            <h1 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">
              {trip.title}
            </h1>
            <div className="flex flex-wrap gap-6 text-lg">
              <div className="flex items-center gap-2">
                <MapPin className="w-5 h-5" />
                <span>{trip.location}</span>
              </div>
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5" />
                <span>{formattedDate}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Main Info */}
          <div className="lg:col-span-2 space-y-8">
            {/* Key Stats Cards */}
            <div className="grid grid-cols-3 gap-4">
              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 text-center">
                <DifficultyBadge level={trip.difficulty} />
                <p className="text-xs text-slate-500 mt-2">ระดับความยาก</p>
              </div>
              <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100 text-center">
                <div className="text-3xl font-bold text-slate-800">{trip.members.current}/{trip.members.max}</div>
                <p className="text-xs text-slate-500 mt-1">ผู้เข้าร่วม</p>
              </div>
              <div className="bg-gradient-to-br from-primary to-accent p-6 rounded-2xl shadow-lg text-center text-white">
                <div className="text-3xl font-bold">฿{trip.costPerPerson.toLocaleString()}</div>
                <p className="text-xs opacity-90 mt-1">ราคาต่อคน</p>
              </div>
            </div>

            {/* Description */}
            <div className="bg-white p-8 rounded-2xl shadow-md border border-slate-100">
              <div className="flex items-center gap-2 mb-4">
                <Info className="w-5 h-5 text-primary" />
                <h2 className="text-2xl font-bold text-slate-800">รายละเอียดทริป</h2>
              </div>
              <p className="text-slate-600 leading-relaxed text-lg">
                {trip.description}
              </p>
            </div>

            {/* Budget Breakdown */}
            <div className="bg-gradient-to-br from-slate-50 to-slate-100 p-8 rounded-2xl border border-slate-200">
              <div className="flex items-center gap-2 mb-6">
                <Wallet className="w-5 h-5 text-slate-700" />
                <h3 className="text-xl font-bold text-slate-800">รายละเอียดค่าใช้จ่าย</h3>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-slate-300">
                  <span className="text-slate-700 flex items-center gap-2">
                    <span className="text-2xl">🚐</span>
                    <span className="font-medium">ค่ารถตู้และน้ำมัน</span>
                  </span>
                  <span className="font-bold text-slate-800">฿{(trip.budget * 0.4).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-300">
                  <span className="text-slate-700 flex items-center gap-2">
                    <span className="text-2xl">🍱</span>
                    <span className="font-medium">ค่าอาหารและน้ำ</span>
                  </span>
                  <span className="font-bold text-slate-800">฿{(trip.budget * 0.4).toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-slate-300">
                  <span className="text-slate-700 flex items-center gap-2">
                    <span className="text-2xl">🎫</span>
                    <span className="font-medium">ค่าเข้าและพนักงานหาม</span>
                  </span>
                  <span className="font-bold text-slate-800">฿{(trip.budget * 0.2).toLocaleString()}</span>
                </div>
                <div className="pt-4 flex justify-between items-center">
                  <span className="text-lg font-bold text-slate-800">งบรวมทั้งหมด</span>
                  <span className="text-2xl font-bold text-primary">฿{trip.budget.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Sticky Sidebar */}
          <div className="lg:sticky lg:top-24 lg:self-start space-y-6">
            {/* Join Card */}
            <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
              <div className="bg-gradient-to-br from-primary to-accent p-6 text-white">
                <div className="text-center mb-4">
                  <div className="text-4xl font-bold">฿{trip.costPerPerson.toLocaleString()}</div>
                  <div className="text-sm opacity-90 mt-1">ราคาต่อคน</div>
                </div>

                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>{trip.members.current} คน</span>
                    <span>{spotsLeft} ที่ว่าง</span>
                  </div>
                  <div className="h-3 bg-white/20 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-white rounded-full transition-all duration-500"
                      style={{ width: `${percentFull}%` }}
                    ></div>
                  </div>
                </div>
              </div>

              <div className="p-6 space-y-4">
                <button className="w-full py-4 bg-gradient-to-r from-secondary to-amber-600 text-white font-bold rounded-xl hover:shadow-lg transform hover:scale-105 transition-all">
                  เข้าร่วมทริปนี้
                </button>
                <p className="text-center text-xs text-slate-500">
                  ✓ ไม่ต้องจ่ายเงินล่วงหน้า • ✓ ยกเลิกได้ฟรี
                </p>

                {spotsLeft <= 3 && spotsLeft > 0 && (
                  <div className="flex items-center gap-2 text-sm text-secondary font-medium bg-amber-50 p-3 rounded-lg">
                    <TrendingUp className="w-4 h-4" />
                    <span>เหลือที่ว่างอีกเพียง {spotsLeft} ที่!</span>
                  </div>
                )}
              </div>
            </div>

            {/* Host Info Card */}
            <div className="bg-white p-6 rounded-2xl shadow-md border border-slate-100">
              <h4 className="font-bold text-slate-800 mb-4">เจ้าของทริป</h4>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-primary to-accent flex items-center justify-center text-white font-bold text-lg">
                  A
                </div>
                <div>
                  <div className="font-semibold text-slate-800">Admin User</div>
                  <div className="text-sm text-slate-500">สมาชิกตั้งแต่ 2024</div>
                </div>
              </div>
              <button className="w-full py-2 border-2 border-slate-200 text-slate-700 font-medium rounded-lg hover:border-primary hover:text-primary transition-colors">
                ส่งข้อความ
              </button>
            </div>

            {/* Safety Note */}
            <div className="bg-blue-50 p-5 rounded-xl border border-blue-100">
              <p className="text-sm text-blue-800">
                <strong>💡 เคล็ดลับ:</strong> ควรสอบถามรายละเอียดเพิ่มเติมกับเจ้าของทริปก่อนตัดสินใจเข้าร่วม
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
