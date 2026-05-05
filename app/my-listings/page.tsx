'use client';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function MyListingsPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">My Listings</h1>
      <Card className="p-8">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-2xl font-semibold">Santorini White Villa</h3>
            <p className="text-slate-500">$520 / night • Oia, Greece</p>
          </div>
          <Badge className="bg-emerald-100 text-emerald-700 px-4 py-2">APPROVED</Badge>
        </div>
      </Card>
    </div>
  );
}