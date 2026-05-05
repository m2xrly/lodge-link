'use client';
import { useEffect, useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export default function AdminPanel() {
  const [users, setUsers] = useState<any[]>([]);
  const [listings, setListings] = useState<any[]>([]);

  useEffect(() => {
    // Demo data
    setUsers([
      { id: 1, name: "Emma Wilson", email: "emma@example.com", role: "GUEST" },
      { id: 2, name: "Michael Chen", email: "michael@example.com", role: "HOST" },
    ]);
    setListings([
      { id: 101, title: "Santorini Private Villa", status: "PENDING" },
      { id: 102, title: "Dubai Marina Penthouse", status: "PENDING" },
    ]);
  }, []);

  const approveListing = (id: number) => {
    alert(`✅ Listing #${id} approved and now live on Explore page!`);
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-8 py-12">
      <h1 className="text-5xl font-bold mb-8">Admin Control Center</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Users Management */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-6">👥 Manage Users</h2>
          {users.map(user => (
            <div key={user.id} className="flex justify-between items-center py-5 border-b">
              <div>
                <p className="font-medium">{user.name}</p>
                <p className="text-slate-500 text-sm">{user.email}</p>
              </div>
              <Badge>{user.role}</Badge>
            </div>
          ))}
        </Card>

        {/* Listings Moderation */}
        <Card className="p-8">
          <h2 className="text-2xl font-semibold mb-6">🏠 Pending Listings</h2>
          {listings.map(listing => (
            <div key={listing.id} className="flex justify-between items-center py-5 border-b">
              <div>
                <p className="font-medium">{listing.title}</p>
              </div>
              <div className="flex gap-3">
                <Badge variant="secondary">PENDING</Badge>
                <Button onClick={() => approveListing(listing.id)} size="sm">Approve</Button>
              </div>
            </div>
          ))}
        </Card>
      </div>
    </div>
  );
}