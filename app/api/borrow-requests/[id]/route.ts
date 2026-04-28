import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const updateSchema = z.object({
  action: z.enum(['return', 'cancel']),
  rating: z.number().min(1).max(5).optional(),
  comment: z.string().max(500).optional(),
});

export async function PATCH(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { action, rating, comment } = updateSchema.parse(body);

    const userId = (session.user as any).id;

    const borrowRequest = await prisma.borrowRequest.findUnique({
      where: { id: params.id },
      include: { item: true },
    });

    if (!borrowRequest) {
      return NextResponse.json(
        { error: 'Borrow request not found' },
        { status: 404 }
      );
    }

    if (borrowRequest.borrowerId !== userId) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 403 });
    }

    if (action === 'return') {
      if (!rating) {
        return NextResponse.json(
          { error: 'Rating is required when returning an item' },
          { status: 400 }
        );
      }

      // Update borrow request
      await prisma.borrowRequest.update({
        where: { id: params.id },
        data: {
          status: 'RETURNED',
          returnedAt: new Date(),
        },
      });

      // Create review
      await prisma.review.create({
        data: {
          borrowRequestId: params.id,
          rating,
          comment: comment || null,
        },
      });

      // Update item availability and rating
      const reviews = await prisma.review.findMany({
        where: {
          borrowRequest: {
            itemId: borrowRequest.itemId,
          },
        },
      });

      const avgRating =
        reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length;

      await prisma.item.update({
        where: { id: borrowRequest.itemId },
        data: {
          available: true,
          averageRating: avgRating,
          totalReviews: reviews.length,
        },
      });

      return NextResponse.json({ success: true });
    }

    if (action === 'cancel') {
      await prisma.borrowRequest.update({
        where: { id: params.id },
        data: { status: 'CANCELLED' },
      });

      await prisma.item.update({
        where: { id: borrowRequest.itemId },
        data: { available: true },
      });

      return NextResponse.json({ success: true });
    }

    return NextResponse.json({ error: 'Invalid action' }, { status: 400 });
  } catch (error: any) {
    console.error('Update borrow request error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to update borrow request' },
      { status: 500 }
    );
  }
}
