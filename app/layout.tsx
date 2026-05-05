import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/sonner";
import Link from "next/link";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "LodgeLink • Premium Stays",
  description: "The modern platform for exceptional stays.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <nav className="sticky top-0 bg-white/95 backdrop-blur-lg border-b z-50 shadow-sm">
          <div className="max-w-screen-2xl mx-auto px-8 py-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-4xl">🏨</span>
              <h1 className="text-3xl font-bold tracking-tighter" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
                LodgeLink
              </h1>
            </div>

            <div className="flex gap-9 text-lg font-medium">
              <Link href="/explore" className="hover:text-teal-600">Explore</Link>
              <Link href="/guides" className="hover:text-teal-600">Guides</Link>
              <Link href="/list-property" className="hover:text-teal-600">List Property</Link>
              <Link href="/bookings" className="hover:text-teal-600">My Bookings</Link>
              <Link href="/my-listings" className="hover:text-teal-600">My Listings</Link>
              <Link href="/admin" className="hover:text-teal-600">Admin</Link>
            </div>

            <div className="flex gap-4">
              <Link href="/login" className="px-7 py-3 text-slate-700 font-medium hover:bg-slate-100 rounded-3xl">Login</Link>
              <Link href="/register" className="px-7 py-3 bg-teal-600 text-white rounded-3xl font-semibold hover:bg-teal-700">Join Free</Link>
            </div>
          </div>
        </nav>

        {children}
        <Toaster />
      </body>
    </html>
  );
}