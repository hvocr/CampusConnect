"use client"

import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { Users, Sparkles } from 'lucide-react';

export default function ProjectMatchPage() {
  const { data: session } = useSession();
  const router = useRouter();
  const { toast } = useToast();
  const [matches, setMatches] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [inviting, setInviting] = useState<string | null>(null);

  useEffect(() => {
    fetchMatches();
  }, []);

  const fetchMatches = async () => {
    try {
      const response = await fetch('/api/projects/match');
      const data = await response.json();
      setMatches(data.matches || []);
    } catch (error) {
      console.error('Failed to fetch matches:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInvite = async (userId: string, userName: string) => {
    setInviting(userId);

    try {
      const response = await fetch('/api/projects/rooms', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: `Collaboration: ${session?.user?.name} & ${userName}`,
          memberIds: [userId],
        }),
      });

      if (!response.ok) throw new Error('Failed to create project room');

      const data = await response.json();

      toast({
        title: 'Project Room Created',
        description: `Collaboration room created with ${userName}`,
      });

      router.push(`/projects/${data.room.id}`);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to create project room',
        variant: 'destructive',
      });
    } finally {
      setInviting(null);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-center text-gray-500">Finding your matches...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 flex items-center">
          <Sparkles className="h-8 w-8 mr-3 text-primary" />
          Find Collaborators
        </h1>
        <p className="text-gray-600 mt-2">
          Connect with peers who share your interests
        </p>
      </div>

      {matches.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Users className="h-12 w-12 mx-auto text-gray-400 mb-4" />
            <p className="text-gray-500 mb-2">No matches found</p>
            <p className="text-sm text-gray-400">
              Make sure you've selected your interests in your profile
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {matches.map((match) => (
            <Card key={match.id}>
              <CardHeader>
                <div className="flex justify-between items-start">
                  <div>
                    <CardTitle>{match.name || 'Anonymous User'}</CardTitle>
                    <CardDescription className="mt-1">
                      {match.email}
                    </CardDescription>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="outline">
                      {Math.round(match.similarity * 100)}% match
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <p className="text-sm font-medium text-gray-700 mb-2">
                      Shared Interests:
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {match.interests.map((interest: string) => (
                        <Badge key={interest} variant="secondary">
                          {interest}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  <Button
                    onClick={() => handleInvite(match.id, match.name)}
                    disabled={inviting === match.id}
                  >
                    {inviting === match.id ? 'Creating Room...' : 'Invite to Project'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
