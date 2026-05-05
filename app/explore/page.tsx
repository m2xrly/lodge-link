'use client';
import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';

export default function ExplorePage() {
  const [listings, setListings] = useState<any[]>([]);
  const [search, setSearch] = useState('');
  const [priceRange, setPriceRange] = useState([100, 800]);
  const [minRating, setMinRating] = useState(4);

  useEffect(() => {
    setListings([
      { id: 1, title: "Ocean Pearl Maldives", location: "Maldives", price: 389, rating: 4.9, img: "https://picsum.photos/id/1015/800/600" },
      { id: 2, title: "Alpine Summit Lodge", location: "Switzerland", price: 245, rating: 4.8, img: "https://picsum.photos/id/1005/800/600" },
      { id: 3, title: "Santorini White Villa", location: "Greece", price: 520, rating: 5.0, img: "https://picsum.photos/id/1009/800/600" },
      { id: 4, title: "Tokyo Sky Garden Hotel", location: "Tokyo", price: 312, rating: 4.7, img: "https://picsum.photos/id/1016/800/600" },
    ]);
  }, []);

  const filtered = listings.filter(l => 
    l.price >= priceRange[0] && l.price <= priceRange[1] &&
    l.rating >= minRating &&
    (l.title.toLowerCase().includes(search.toLowerCase()) || l.location.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-12">
      <div className="flex gap-6 mb-12 items-end">
        <Input 
          placeholder="Where are you going?" 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          className="max-w-md h-14 text-lg"
        />
        <div className="flex-1 max-w-xs">
          <label className="text-xs font-medium">Price per night</label>
          <Slider value={priceRange} onValueChange={setPriceRange} max={1000} step={50} className="mt-2" />
          <div className="text-sm mt-1 flex justify-between">
            <span>${priceRange[0]}</span>
            <span>${priceRange[1]}</span>
          </div>
        </div>
        <select value={minRating} onChange={(e) => setMinRating(Number(e.target.value))} className="border rounded-3xl px-6 py-4">
          <option value={4}>4+ Stars</option>
          <option value={3}>3+ Stars</option>
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filtered.map(l => (
          <Card key={l.id} className="overflow-hidden hover:shadow-2xl transition-all cursor-pointer" onClick={() => alert(`Opened ${l.title}`)}>
            <img src={l.img} className="w-full h-72 object-cover" />
            <div className="p-6">
              <h3 className="font-semibold text-2xl">{l.title}</h3>
              <p className="text-slate-500">{l.location}</p>
              <div className="flex justify-between mt-6">
                <span className="text-4xl font-bold">$${l.price}</span>
                <span className="text-amber-500 text-xl">★ {l.rating}</span>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}