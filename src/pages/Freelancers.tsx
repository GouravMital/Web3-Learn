import { useEffect, useState } from 'react';
import Navigation from '@/components/Navigation';
import { supabase } from '@/integrations/supabase/client';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Skeleton } from '@/components/ui/skeleton';

interface Freelancer {
  id: string;
  full_name: string;
  bio: string | null;
  skills: string[];
  hourly_rate: number;
  verified: boolean;
  wallet_address: string | null;
}

export default function Freelancers() {
  const [freelancers, setFreelancers] = useState<Freelancer[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchFreelancers();
  }, []);

  const fetchFreelancers = async () => {
    try {
      const { data, error } = await supabase
        .from('freelancers')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;
      setFreelancers(data || []);
    } catch (error) {
      console.error('Error fetching freelancers:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navigation />
      <div className="min-h-screen bg-background pt-20 px-4">
        <div className="container mx-auto py-8">
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-foreground mb-4">Web3 Freelancers</h1>
            <p className="text-muted-foreground">
              Connect with verified Web3 developers and blockchain experts
            </p>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <Card key={i}>
                  <CardHeader>
                    <Skeleton className="h-6 w-3/4 mb-2" />
                    <Skeleton className="h-4 w-1/2" />
                  </CardHeader>
                  <CardContent>
                    <Skeleton className="h-20 w-full" />
                  </CardContent>
                </Card>
              ))}
            </div>
          ) : freelancers.length === 0 ? (
            <Card>
              <CardContent className="pt-6">
                <p className="text-center text-muted-foreground">
                  No freelancers found. Be the first to sign up!
                </p>
              </CardContent>
            </Card>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {freelancers.map((freelancer) => (
                <Card key={freelancer.id} className="hover:shadow-lg transition-shadow">
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl">{freelancer.full_name}</CardTitle>
                      {freelancer.verified && (
                        <Badge variant="default" className="ml-2">
                          ✓ Verified
                        </Badge>
                      )}
                    </div>
                    <CardDescription>
                      ${freelancer.hourly_rate}/hr
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {freelancer.bio && (
                      <p className="text-sm text-muted-foreground line-clamp-3">
                        {freelancer.bio}
                      </p>
                    )}
                    
                    <div>
                      <p className="text-sm font-semibold mb-2">Skills:</p>
                      <div className="flex flex-wrap gap-2">
                        {freelancer.skills.map((skill, index) => (
                          <Badge key={index} variant="secondary">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    {freelancer.wallet_address && (
                      <div className="pt-2 border-t">
                        <p className="text-xs text-muted-foreground">
                          Wallet: {freelancer.wallet_address.slice(0, 6)}...
                          {freelancer.wallet_address.slice(-4)}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </div>
    </>
  );
}
