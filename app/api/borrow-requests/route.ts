import { NextRequest, NextResponse } from 'next/server';
import { getServerSession } from 'next-auth';
import { authOptions } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { z } from 'zod';

const borrowRequestSchema = z.object({
  itemId: z.string(),
  dueDate: z.string().datetime(),
});

export async function POST(req: NextRequest) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const body = await req.json();
    const { itemId, dueDate } = borrowRequestSchema.parse(body);

    const userId = (session.user as any).id;

    // Check if item exists and is available
    const item = await prisma.item.findUnique({
      where: { id: itemId },
    });

    if (!item) {
      return NextResponse.json({ error: 'Item not found' }, { status: 404 });
    }

    if (!item.available) {
      return NextResponse.json(
        { error: 'Item is not available' },
        { status: 400 }
      );
    }

    if (item.ownerId === userId) {
      return NextResponse.json(
        { error: 'Cannot borrow your own item' },
        { status: 400 }
      );
    }

    // Check for existing pending request
    const existingRequest = await prisma.borrowRequest.findFirst({
      where: {
        itemId,
        borrowerId: userId,
        status: 'PENDING',
      },
    });

    if (existingRequest) {
      return NextResponse.json(
        { error: 'You already have a pending request for this item' },
        { status: 400 }
      );
    }

    // Create borrow request (auto-approve for MVP)
    const borrowRequest = await prisma.borrowRequest.create({
      data: {
        itemId,
        borrowerId: userId,
        ownerId: item.ownerId,
        dueDate: new Date(dueDate),
        status: 'APPROVED',
      },
    });

    // Update item availability
    await prisma.item.update({
      where: { id: itemId },
      data: { available: false },
    });

    return NextResponse.json({ borrowRequest }, { status: 201 });
  } catch (error: any) {
    console.error('Create borrow request error:', error);
    return NextResponse.json(
      { error: error.message || 'Failed to create borrow request' },
      { status: 500 }
    );
  }
}
