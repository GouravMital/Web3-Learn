import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { toast } from 'sonner';
import { User } from '@supabase/supabase-js';
import Navigation from '@/components/Navigation';
import { z } from 'zod';

const freelancerSchema = z.object({
  fullName: z.string().trim().min(2, { message: "Name must be at least 2 characters" }).max(100),
  bio: z.string().trim().max(500, { message: "Bio must be less than 500 characters" }).optional(),
  skills: z.string().trim().max(200, { message: "Skills must be less than 200 characters" }),
  hourlyRate: z.number().min(0, { message: "Rate must be positive" }).max(10000),
  walletAddress: z.string().trim().regex(/^0x[a-fA-F0-9]{40}$/, { message: "Invalid wallet address format" }).optional(),
});

const FreelancerSignup = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [isFreelancer, setIsFreelancer] = useState(false);
  
  const [fullName, setFullName] = useState('');
  const [bio, setBio] = useState('');
  const [skills, setSkills] = useState('');
  const [hourlyRate, setHourlyRate] = useState('');
  const [walletAddress, setWalletAddress] = useState('');

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (!session?.user) {
        navigate('/auth');
      } else {
        setUser(session.user);
        checkFreelancerStatus(session.user.id);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      if (!session?.user) {
        navigate('/auth');
      } else {
        setUser(session.user);
        checkFreelancerStatus(session.user.id);
      }
    });

    return () => subscription.unsubscribe();
  }, [navigate]);

  const checkFreelancerStatus = async (userId: string) => {
    const { data, error } = await supabase
      .from('freelancers')
      .select('*')
      .eq('user_id', userId)
      .maybeSingle();

    if (data) {
      setIsFreelancer(true);
      setFullName(data.full_name || '');
      setBio(data.bio || '');
      setSkills(data.skills?.join(', ') || '');
      setHourlyRate(data.hourly_rate?.toString() || '');
      setWalletAddress(data.wallet_address || '');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return;

    setLoading(true);

    try {
      const validated = freelancerSchema.parse({
        fullName,
        bio,
        skills,
        hourlyRate: parseFloat(hourlyRate),
        walletAddress: walletAddress || undefined,
      });

      const skillsArray = validated.skills.split(',').map(s => s.trim()).filter(s => s);

      const freelancerData = {
        user_id: user.id,
        full_name: validated.fullName,
        bio: validated.bio || null,
        skills: skillsArray,
        hourly_rate: validated.hourlyRate,
        wallet_address: validated.walletAddress || null,
        verified: false,
      };

      if (isFreelancer) {
        const { error } = await supabase
          .from('freelancers')
          .update(freelancerData)
          .eq('user_id', user.id);

        if (error) throw error;
        toast.success('Freelancer profile updated successfully!');
      } else {
        const { error } = await supabase
          .from('freelancers')
          .insert(freelancerData);

        if (error) throw error;
        toast.success('Freelancer profile created successfully!');
        setIsFreelancer(true);
      }

      navigate('/freelancers');
    } catch (error) {
      if (error instanceof z.ZodError) {
        toast.error(error.errors[0].message);
      } else {
        toast.error('Failed to save freelancer profile');
      }
    } finally {
      setLoading(false);
    }
  };

  if (!user) {
    return null;
  }

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-background pt-20 p-4">
        <div className="max-w-2xl mx-auto">
          <Card>
            <CardHeader>
              <CardTitle>
                {isFreelancer ? 'Update Freelancer Profile' : 'Become a Freelancer'}
              </CardTitle>
              <CardDescription>
                {isFreelancer 
                  ? 'Update your profile to showcase your Web3 skills' 
                  : 'Sign up as a freelancer to offer your Web3 and blockchain services'}
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="fullName">Full Name *</Label>
                  <Input
                    id="fullName"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    placeholder="Tell clients about your experience..."
                    rows={4}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="skills">Skills * (comma-separated)</Label>
                  <Input
                    id="skills"
                    value={skills}
                    onChange={(e) => setSkills(e.target.value)}
                    placeholder="Solidity, React, Web3.js, Smart Contracts"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="hourlyRate">Hourly Rate (USD) *</Label>
                  <Input
                    id="hourlyRate"
                    type="number"
                    step="0.01"
                    value={hourlyRate}
                    onChange={(e) => setHourlyRate(e.target.value)}
                    placeholder="50.00"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="walletAddress">Wallet Address (for verification)</Label>
                  <Input
                    id="walletAddress"
                    value={walletAddress}
                    onChange={(e) => setWalletAddress(e.target.value)}
                    placeholder="0x..."
                  />
                  <p className="text-sm text-muted-foreground">
                    Optional: Add your wallet address for smart contract verification
                  </p>
                </div>

                <Button type="submit" className="w-full" disabled={loading}>
                  {loading ? 'Saving...' : (isFreelancer ? 'Update Profile' : 'Create Profile')}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  );
};

export default FreelancerSignup;
