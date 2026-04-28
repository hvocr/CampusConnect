#!/usr/bin/env python3
"""
Complete File Generator for Campus Resource Sharing Platform
Run this script inside the project directory to generate all remaining files.

Usage:
    python3 generate_all_remaining_files.py
"""

import os
import sys

def create_file(filepath, content):
    """Create a file with given content, creating directories as needed."""
    os.makedirs(os.path.dirname(filepath) if os.path.dirname(filepath) else '.', exist_ok=True)
    with open(filepath, 'w', encoding='utf-8') as f:
        f.write(content)
    print(f"✓ Created: {filepath}")

# Dictionary of all files to create
FILES = {}

# ============================================================================
# ONBOARDING - Interests Selection
# ============================================================================

FILES["app/(dashboard)/onboarding/interests/page.tsx"] = '''"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { useToast } from '@/components/ui/use-toast';
import { AVAILABLE_INTERESTS } from '@/lib/constants';
import { Badge } from '@/components/ui/badge';

export default function OnboardingInterestsPage() {
  const router = useRouter();
  const { data: session } = useSession();
  const { toast } = useToast();
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  const toggleInterest = (interest: string) => {
    if (selectedInterests.includes(interest)) {
      setSelectedInterests(selectedInterests.filter(i => i !== interest));
    } else {
      setSelectedInterests([...selectedInterests, interest]);
    }
  };

  const handleSubmit = async () => {
    if (selectedInterests.length < 3) {
      toast({
        title: 'Select at least 3 interests',
        description: 'Please select at least 3 interests to continue',
        variant: 'destructive',
      });
      return;
    }

    setLoading(true);

    try {
      const response = await fetch('/api/user/interests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ interests: selectedInterests }),
      });

      if (!response.ok) {
        throw new Error('Failed to save interests');
      }

      toast({
        title: 'Interests Saved',
        description: 'Welcome to Campus Resource Sharing!',
      });

      router.push('/items');
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to save interests. Please try again.',
        variant: 'destructive',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Select Your Interests</CardTitle>
          <CardDescription>
            Choose at least 3 interests to help us match you with potential collaborators
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2 mb-6">
            {AVAILABLE_INTERESTS.map((interest) => (
              <Badge
                key={interest}
                variant={selectedInterests.includes(interest) ? 'default' : 'outline'}
                className="cursor-pointer px-3 py-2 text-sm"
                onClick={() => toggleInterest(interest)}
              >
                {interest}
              </Badge>
            ))}
          </div>
          <div className="text-sm text-gray-600 mb-4">
            Selected: {selectedInterests.length} / {AVAILABLE_INTERESTS.length}
            {selectedInterests.length < 3 && (
              <span className="text-destructive ml-2">
                (Select at least 3)
              </span>
            )}
          </div>
          <Button
            onClick={handleSubmit}
            disabled={loading || selectedInterests.length < 3}
            className="w-full"
          >
            {loading ? 'Saving...' : 'Continue'}
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
'''

# Continue with MORE files...

FILES["app/api/user/interests/route.ts"] = '''import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const interestsSchema = z.object({
  interests: z.array(z.string()).min(3),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { interests } = interestsSchema.parse(body);

    const userId = (session.user as any).id;

    // Delete existing interests
    await prisma.userInterest.deleteMany({
      where: { userId },
    });

    // Create new interests
    await prisma.userInterest.createMany({
      data: interests.map(interest => ({
        userId,
        interest,
      })),
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error('Save interests error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to save interests' },
      { status: 500 }
    );
  }
}
'''

# Add dashboard layout
FILES["app/(dashboard)/layout.tsx"] = '''import { redirect } from 'next/navigation';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import Navbar from '@/components/Navbar';

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  if (!session) {
    redirect('/login');
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main>{children}</main>
    </div>
  );
}
'''

print("File definitions loaded. Ready to generate...")

def main():
    """Main function to generate all files."""
    print("=" * 70)
    print("Campus Resource Sharing - Complete File Generator")
    print("=" * 70)
    print()
    
    # Check if we're in the right directory
    if not os.path.exists('package.json'):
        print("ERROR: package.json not found!")
        print("Please run this script from the project root directory.")
        sys.exit(1)
    
    print(f"Generating {len(FILES)} files...")
    print()
    
    for filepath, content in FILES.items():
        try:
            create_file(filepath, content)
        except Exception as e:
            print(f"✗ Error creating {filepath}: {e}")
    
    print()
    print("=" * 70)
    print("✓ File generation complete!")
    print("=" * 70)
    print()
    print("This script generated core structure files.")
    print("Additional files are needed for a complete application.")
    print()
    print("See the comprehensive file list in Part 2 of the generation.")

if __name__ == '__main__':
    main()
