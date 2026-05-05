'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function RegisterPage() {
  const [step, setStep] = useState<'role' | 'form'>('role');
  const [role, setRole] = useState<'HOST' | 'GUEST' | null>(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const router = useRouter();

  const handleRoleSelect = (selectedRole: 'HOST' | 'GUEST') => {
    setRole(selectedRole);
    setStep('form');
  };

  const handleRegister = () => {
    if (!name || !email || !password) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      role: role || 'GUEST',
    };

    localStorage.setItem('currentUser', JSON.stringify(newUser));

    alert(`✅ Account created successfully as ${role === 'HOST' ? 'Host' : 'Traveler'}!`);
    router.push('/login');
  };

  if (step === 'role') {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
        <div className="max-w-4xl w-full">
          <h1 className="text-4xl font-bold text-center mb-4">Join LodgeLink</h1>
          <p className="text-center text-slate-600 mb-12 text-xl">Choose how you want to use the platform</p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Host / Hotel Owner */}
            <Card 
              onClick={() => handleRoleSelect('HOST')}
              className="p-10 hover:shadow-2xl transition-all cursor-pointer border-2 hover:border-cyan-500"
            >
              <div className="text-6xl mb-6">🏨</div>
              <h3 className="text-3xl font-semibold mb-3">I’m a Host / Hotel Owner</h3>
              <p className="text-slate-600 leading-relaxed">
                List your hotel, villa, or property.<br />
                Manage bookings and earn income.
              </p>
              <Button className="mt-10 w-full text-lg h-14">Continue as Host</Button>
            </Card>

            {/* Traveler / Guest */}
            <Card 
              onClick={() => handleRoleSelect('GUEST')}
              className="p-10 hover:shadow-2xl transition-all cursor-pointer border-2 hover:border-cyan-500"
            >
              <div className="text-6xl mb-6">🧳</div>
              <h3 className="text-3xl font-semibold mb-3">I’m a Traveler / Guest</h3>
              <p className="text-slate-600 leading-relaxed">
                Book unique stays worldwide.<br />
                Discover hotels, villas &amp; experiences.
              </p>
              <Button className="mt-10 w-full text-lg h-14">Continue as Traveler</Button>
            </Card>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6">
      <Card className="w-full max-w-md p-10">
        <h1 className="text-3xl font-bold text-center mb-8">
          Create {role === 'HOST' ? 'Host' : 'Traveler'} Account
        </h1>
        
        <div className="space-y-6">
          <div>
            <Label className="text-sm font-medium">Full Name</Label>
            <Input 
              value={name} 
              onChange={(e) => setName(e.target.value)} 
              placeholder="John Doe" 
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Email Address</Label>
            <Input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="you@email.com" 
            />
          </div>
          <div>
            <Label className="text-sm font-medium">Password</Label>
            <Input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
            />
          </div>

          <Button onClick={handleRegister} className="w-full h-14 text-xl font-semibold">
            Create Account
          </Button>
        </div>
      </Card>
    </div>
  );
}