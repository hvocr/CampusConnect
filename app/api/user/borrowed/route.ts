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

    const borrowRequests = await prisma.borrowRequest.findMany({
      where: { borrowerId: userId },
      include: {
        item: true,
        owner: {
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

    return NextResponse.json({ borrowRequests });
  } catch (error) {
    console.error('Fetch borrowed items error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch borrowed items' },
      { status: 500 }
    );
  }
}
