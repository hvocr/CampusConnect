import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const userId = (session.user as any).id;

    const lentItems = await prisma.borrowRequest.findMany({
      where: { ownerId: userId },
      include: {
        item: true,
        borrower: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        review: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });

    return NextResponse.json({ lentItems });
  } catch (error) {
    console.error('Fetch lent items error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch lent items' },
      { status: 500 }
    );
  }
}
