'use client';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function MyBookingsPage() {
  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-12">
      <h1 className="text-4xl font-bold mb-8">My Bookings</h1>
      <Card className="p-8">
        <div className="flex gap-8">
          <img src="https://picsum.photos/id/1015/300/200" className="rounded-2xl" />
          <div className="flex-1">
            <h3 className="text-2xl font-semibold">Ocean Pearl Maldives</h3>
            <p className="text-slate-500">May 15 – May 22, 2026 • 2 guests</p>
            <p className="text-emerald-600 mt-2">Confirmed</p>
          </div>
          <div className="text-right">
            <div className="text-3xl font-bold">$2,723</div>
            <Button className="mt-6">View Details</Button>
          </div>
        </div>
      </Card>
    </div>
  );
}