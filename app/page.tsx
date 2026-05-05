import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0A2540] via-[#0F2A4A] to-[#1E3A5F] text-white">
      <div className="max-w-screen-2xl mx-auto px-8 pt-32 pb-20 text-center">
        <h1 className="text-7xl font-bold tracking-tighter leading-none mb-6" style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
          Exceptional stays.<br />
          Trusted hosts.<br />
          Timeless experiences.
        </h1>
        <p className="text-2xl text-slate-300 max-w-2xl mx-auto mb-12">
          Built with the precision and elegance expected from the world's best.
        </p>
        <Link 
          href="/explore"
          className="inline-block px-12 py-6 bg-white text-[#0A2540] text-2xl font-semibold rounded-3xl hover:scale-105 transition"
        >
          Discover Stays
        </Link>
      </div>
    </div>
  );
}