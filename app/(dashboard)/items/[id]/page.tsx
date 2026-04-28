"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { useToast } from '@/components/ui/use-toast';
import { ArrowLeft, Calendar, Star, User } from 'lucide-react';
import { formatDate } from '@/lib/utils';

export default function ItemDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { data: session } = useSession();
  const { toast } = useToast();
  const [item, setItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [borrowing, setBorrowing] = useState(false);

  useEffect(() => {
    fetchItem();
  }, [params.id]);

  const fetchItem = async () => {
    try {
      const response = await fetch(`/api/items/${params.id}`);
      if (!response.ok) throw new Error('Item not found');
      const data = await response.json();
      setItem(data.item);
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to load item',
        variant: 'destructive',
      });
      router.push('/items');
    } finally {
      setLoading(false);
    }
  };

  const handleBorrowRequest = async () => {
    setBorrowing(true);

    try {
      const dueDate = new Date();
      dueDate.setDate(dueDate.getDate() + 14); // 14 days from now

      const response = await fetch('/api/borrow-requests', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          itemId: params.id,
          dueDate: dueDate.toISOString(),
        }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to create request');
      }

      toast({
        title: 'Request Sent',
        description: 'Your borrow request has been sent to the owner',
      });

      router.push('/dashboard/borrowed');
    } catch (error: any) {
      toast({
        title: 'Error',
        description: error.message,
        variant: 'destructive',
      });
    } finally {
      setBorrowing(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-center text-gray-500">Loading...</p>
      </div>
    );
  }

  if (!item) return null;

  const isOwner = session?.user && (session.user as any).id === item.ownerId;

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/items" className="inline-flex items-center text-sm text-gray-600 hover:text-gray-900 mb-6">
        <ArrowLeft className="h-4 w-4 mr-2" />
        Back to Items
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Image Section */}
        <div>
          <div className="aspect-square relative bg-gray-100 rounded-lg overflow-hidden">
            {item.imageUrl ? (
              <Image
                src={item.imageUrl}
                alt={item.title}
                fill
                className="object-cover"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-gray-400">
                No image available
              </div>
            )}
          </div>
        </div>

        {/* Details Section */}
        <div className="space-y-6">
          <div>
            <div className="flex items-start justify-between mb-2">
              <h1 className="text-3xl font-bold text-gray-900">{item.title}</h1>
              <Badge variant={item.available ? 'default' : 'secondary'}>
                {item.available ? 'Available' : 'Borrowed'}
              </Badge>
            </div>
            <p className="text-sm text-gray-500">{item.category}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-2">Description</h3>
            <p className="text-gray-700 whitespace-pre-wrap">{item.description}</p>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Owner Information</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex items-center text-sm">
                <User className="h-4 w-4 mr-2 text-gray-500" />
                <span>{item.owner.name || 'Anonymous'}</span>
              </div>
              <div className="flex items-center text-sm">
                <Calendar className="h-4 w-4 mr-2 text-gray-500" />
                <span>Listed on {formatDate(item.createdAt)}</span>
              </div>
              {item.averageRating && (
                <div className="flex items-center text-sm">
                  <Star className="h-4 w-4 mr-2 text-yellow-400 fill-yellow-400" />
                  <span>{item.averageRating.toFixed(1)} ({item.totalReviews} reviews)</span>
                </div>
              )}
            </CardContent>
          </Card>

          {!isOwner && item.available && (
            <Button
              onClick={handleBorrowRequest}
              disabled={borrowing}
              className="w-full"
              size="lg"
            >
              {borrowing ? 'Requesting...' : 'Request to Borrow'}
            </Button>
          )}

          {isOwner && (
            <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
              <p className="text-sm text-blue-800">
                This is your item. Manage it from your dashboard.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
