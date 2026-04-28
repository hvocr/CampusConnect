import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { findTopMatches } from '@/lib/matching';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    // Get current user's interests
    const currentUser = await prisma.user.findUnique({
      where: { id: userId },
      include: { interests: true },
    });

    if (!currentUser || currentUser.interests.length === 0) {
      return NextResponse.json({ matches: [] });
    }

    const currentUserInterests = currentUser.interests.map(i => i.interest);

    // Get all other users with interests
    const allUsers = await prisma.user.findMany({
      where: {
        id: { not: userId },
      },
      include: {
        interests: true,
      },
    });

    // Filter users with interests
    const usersWithInterests = allUsers.filter(u => u.interests.length > 0);

    // Find top matches
    const matches = findTopMatches(currentUserInterests, usersWithInterests, 10);

    return NextResponse.json({ matches });
  } catch (error) {
    console.error('Fetch matches error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch matches' },
      { status: 500 }
    );
  }
}
