'use client';
import { Card } from '@/components/ui/card';

export default function GuidesPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-16">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4">Travel Guides &amp; Inspiration</h1>
        <p className="text-xl text-slate-600">Curated by experts • Updated April 2026</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        <Card className="p-8 hover:shadow-2xl transition-all group cursor-pointer">
          <div className="text-6xl mb-6">🌴</div>
          <h3 className="text-2xl font-semibold mb-2">Maldives 2026 Luxury Guide</h3>
          <p className="text-slate-600">Best overwater villas, private islands, sustainable resorts and hidden beaches.</p>
          <button className="mt-8 text-cyan-600 font-medium group-hover:underline">Read full guide →</button>
        </Card>

        <Card className="p-8 hover:shadow-2xl transition-all group cursor-pointer">
          <div className="text-6xl mb-6">🏔️</div>
          <h3 className="text-2xl font-semibold mb-2">Swiss Alps Winter Escape</h3>
          <p className="text-slate-600">Romantic chalets, world-class ski resorts and mountain wellness experiences.</p>
          <button className="mt-8 text-cyan-600 font-medium group-hover:underline">Read full guide →</button>
        </Card>

        <Card className="p-8 hover:shadow-2xl transition-all group cursor-pointer">
          <div className="text-6xl mb-6">🏙️</div>
          <h3 className="text-2xl font-semibold mb-2">Tokyo Hidden Gems 2026</h3>
          <p className="text-slate-600">Local neighborhoods, secret ryokans, authentic experiences beyond the usual tourist spots.</p>
          <button className="mt-8 text-cyan-600 font-medium group-hover:underline">Read full guide →</button>
        </Card>
      </div>
    </div>
  );
}