'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function Dashboard() {
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('currentUser');
    if (saved) setUser(JSON.parse(saved));
  }, []);

  if (!user) return <div className="p-10 text-center">Please login first</div>;

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-12">
      <h1 className="text-5xl font-bold">Welcome back, {user.name} 👋</h1>
      <p className="text-slate-500 text-xl mt-2">Your personal dashboard</p>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        <Card className="p-8">
          <h3 className="text-slate-500">Upcoming Stays</h3>
          <p className="text-6xl font-bold mt-4">2</p>
        </Card>
        <Card className="p-8">
          <h3 className="text-slate-500">My Listings</h3>
          <p className="text-6xl font-bold mt-4">1</p>
          <Button className="mt-6 w-full" onClick={() => window.location.href = '/list-property'}>
            Manage My Properties
          </Button>
        </Card>
        <Card className="p-8">
          <h3 className="text-slate-500">Total Earnings</h3>
          <p className="text-6xl font-bold mt-4">$4,820</p>
        </Card>
      </div>
    </div>
  );
}