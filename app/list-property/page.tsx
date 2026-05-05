'use client';
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card } from '@/components/ui/card';

export default function ListPropertyPage() {
  const [form, setForm] = useState({
    title: '',
    location: '',
    price: '',
    description: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("✅ Your property has been successfully submitted for admin approval!\n\nYou will be notified once it is live.");
    window.location.href = '/dashboard';
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-16">
      <Card className="p-10 shadow-2xl">
        <h1 className="text-4xl font-bold mb-2">List Your Property</h1>
        <p className="text-slate-500 mb-10">Earn up to $15,000/month • Takes only 5 minutes</p>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div>
            <Label className="text-base">Property Title</Label>
            <Input 
              value={form.title} 
              onChange={(e) => setForm({...form, title: e.target.value})}
              placeholder="Luxury Ocean View Villa" 
              className="h-14 text-lg"
              required 
            />
          </div>

          <div>
            <Label className="text-base">Location</Label>
            <Input 
              value={form.location} 
              onChange={(e) => setForm({...form, location: e.target.value})}
              placeholder="Bali, Maldives, Santorini..." 
              className="h-14 text-lg"
              required 
            />
          </div>

          <div>
            <Label className="text-base">Price per night (USD)</Label>
            <Input 
              type="number" 
              value={form.price} 
              onChange={(e) => setForm({...form, price: e.target.value})}
              className="h-14 text-lg"
              required 
            />
          </div>

          <div>
            <Label className="text-base">Description</Label>
            <Textarea 
              value={form.description} 
              onChange={(e) => setForm({...form, description: e.target.value})}
              rows={6}
              className="text-lg"
              placeholder="Describe your property, amenities, and unique features..."
              required 
            />
          </div>

          <Button type="submit" className="w-full h-16 text-2xl font-semibold bg-gradient-to-r from-cyan-500 to-blue-600">
            Submit for Admin Approval
          </Button>
        </form>
      </Card>
    </div>
  );
}