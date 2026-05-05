'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function PropertyDetail() {
  const { id } = useParams();
  const router = useRouter();
  const [property, setProperty] = useState<any>(null);

  useEffect(() => {
    const demo = [
      { id: 1, title: "Ocean Pearl Maldives", location: "Maldives", price: 389, rating: 4.9, img: "https://picsum.photos/id/1015/1200/800", description: "Luxury overwater villa with private pool and stunning lagoon views." },
      { id: 2, title: "Alpine Summit Lodge", location: "Switzerland", price: 245, rating: 4.8, img: "https://picsum.photos/id/1005/1200/800", description: "Cozy mountain chalet with fireplace and breathtaking views." },
    ];
    const found = demo.find(p => p.id === Number(id));
    if (found) setProperty(found);
  }, [id]);

  if (!property) return <div className="p-20 text-center">Loading property...</div>;

  const bookNow = () => {
    alert(`🎟️ Booking confirmed for ${property.title}!\n\nThank you for using LodgeLink.`);
    router.push('/dashboard');
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-8">
          <img src={property.img} className="rounded-3xl shadow-2xl w-full" alt={property.title} />
          <h1 className="text-5xl font-bold mt-10">{property.title}</h1>
          <p className="text-2xl text-slate-600">{property.location}</p>
          <p className="mt-8 text-lg">{property.description}</p>
        </div>

        <div className="lg:col-span-4">
          <Card className="p-8 sticky top-8">
            <div className="text-6xl font-bold">${property.price}<span className="text-xl font-normal text-slate-500"> / night</span></div>
            <Button onClick={bookNow} className="w-full h-16 mt-10 text-2xl bg-gradient-to-r from-cyan-500 to-blue-600">
              Book Now • Instant Confirmation
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
}