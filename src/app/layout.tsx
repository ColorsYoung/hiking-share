import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { LanguageProvider } from "@/contexts/LanguageContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Hiking Share - Find Your Adventure Buddy",
  description: "Share costs, make friends, and conquer the trails together.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen bg-background text-foreground`}
      >
        <LanguageProvider>
          <Navbar />
          <main className="min-h-screen">
            {children}
          </main>

          {/* Footer */}
          <footer className="bg-slate-900 text-white py-12 mt-20">
            <div className="container mx-auto px-4 max-w-7xl">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                <div className="col-span-1 md:col-span-2">
                  <h3 className="text-2xl font-bold mb-4 gradient-text">Hiking Share</h3>
                  <p className="text-slate-400 max-w-md">
                    แพลตฟอร์มหาเพื่อนเดินป่าและแชร์ค่าใช้จ่าย ไม่ว่าจะเป็นมือใหม่หรือนักเดินทางตัวยง ก็พบเพื่อนร่วมทางได้ที่นี่
                  </p>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Quick Links</h4>
                  <ul className="space-y-2 text-slate-400">
                    <li><a href="/" className="hover:text-white transition-colors">หน้าแรก</a></li>
                    <li><a href="/create-trip" className="hover:text-white transition-colors">สร้างทริป</a></li>
                    <li><a href="#" className="hover:text-white transition-colors">เกี่ยวกับเรา</a></li>
                  </ul>
                </div>
                <div>
                  <h4 className="font-semibold mb-4">Contact</h4>
                  <ul className="space-y-2 text-slate-400">
                    <li>Email: hello@hikingshare.com</li>
                    <li>Facebook: @hikingshare</li>
                    <li>Line: @hikingshare</li>
                  </ul>
                </div>
              </div>
              <div className="border-t border-slate-800 mt-8 pt-8 text-center text-slate-500 text-sm">
                <p>&copy; 2024 Hiking Share. All rights reserved.</p>
              </div>
            </div>
          </footer>
        </LanguageProvider>
      </body>
    </html>
  );
}
