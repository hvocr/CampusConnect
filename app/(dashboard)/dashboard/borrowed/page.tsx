"use client"

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useToast } from '@/components/ui/use-toast';
import { formatDate, daysUntil } from '@/lib/utils';
import Link from 'next/link';
import { Star, Calendar, AlertCircle } from 'lucide-react';

export default function BorrowedItemsPage() {
  const { data: session } = useSession();
  const { toast } = useToast();
  const router = useRouter();
  const [borrowRequests, setBorrowRequests] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [returningId, setReturningId] = useState<string | null>(null);
  const [rating, setRating] = useState<number>(5);
  const [comment, setComment] = useState('');

  useEffect(() => {
    fetchBorrowedItems();
  }, []);

  const fetchBorrowedItems = async () => {
    try {
      const response = await fetch('/api/user/borrowed');
      const data = await response.json();
      setBorrowRequests(data.borrowRequests || []);
    } catch (error) {
      console.error('Failed to fetch borrowed items:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleReturn = async (requestId: string) => {
    if (rating < 1 || rating > 5) {
      toast({
        title: 'Invalid Rating',
        description: 'Please select a rating between 1 and 5',
        variant: 'destructive',
      });
      return;
    }

    try {
      const response = await fetch(`/api/borrow-requests/${requestId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          action: 'return',
          rating,
          comment,
        }),
      });

      if (!response.ok) throw new Error('Failed to return item');

      toast({
        title: 'Item Returned',
        description: 'Thank you for your feedback!',
      });

      setReturningId(null);
      setRating(5);
      setComment('');
      fetchBorrowedItems();
    } catch (error) {
      toast({
        title: 'Error',
        description: 'Failed to return item',
        variant: 'destructive',
      });
    }
  };

  if (loading) {
    return (
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <p className="text-center text-gray-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900">Borrowed Items</h1>
        <p className="text-gray-600 mt-2">
          Items you have borrowed from others
        </p>
      </div>

      {borrowRequests.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500 mb-4">You haven't borrowed any items yet</p>
            <Link href="/items">
              <Button>Browse Items</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {borrowRequests.map((request) => {
            const daysLeft = daysUntil(request.dueDate);
            const isOverdue = daysLeft < 0;
            const isDueSoon = daysLeft >= 0 && daysLeft <= 3;

            return (
              <Card key={request.id}>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle>
                        <Link
                          href={`/items/${request.item.id}`}
                          className="hover:text-primary"
                        >
                          {request.item.title}
                        </Link>
                      </CardTitle>
                      <CardDescription className="mt-1">
                        Borrowed from {request.owner.name}
                      </CardDescription>
                    </div>
                    <Badge
                      variant={
                        request.status === 'RETURNED'
                          ? 'secondary'
                          : request.status === 'APPROVED'
                          ? 'default'
                          : 'outline'
                      }
                    >
                      {request.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div className="flex items-center text-sm text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>
                        Due: {formatDate(request.dueDate)}
                        {request.status === 'APPROVED' && (
                          <span className={isOverdue ? 'text-red-600 ml-2' : isDueSoon ? 'text-yellow-600 ml-2' : 'ml-2'}>
                            ({daysLeft >= 0 ? `${daysLeft} days left` : `${Math.abs(daysLeft)} days overdue`})
                          </span>
                        )}
                      </span>
                    </div>

                    {(isOverdue || isDueSoon) && request.status === 'APPROVED' && (
                      <div className="flex items-start gap-2 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                        <AlertCircle className="h-4 w-4 text-yellow-600 mt-0.5" />
                        <p className="text-sm text-yellow-800">
                          {isOverdue
                            ? 'This item is overdue. Please return it as soon as possible.'
                            : 'This item is due soon. Please return it on time.'}
                        </p>
                      </div>
                    )}

                    {request.status === 'APPROVED' && returningId !== request.id && (
                      <Button
                        onClick={() => setReturningId(request.id)}
                        variant="outline"
                      >
                        Return Item
                      </Button>
                    )}

                    {returningId === request.id && (
                      <Card className="bg-gray-50">
                        <CardHeader>
                          <CardTitle className="text-lg">Return & Rate</CardTitle>
                          <CardDescription>
                            Please rate your experience with this item
                          </CardDescription>
                        </CardHeader>
                        <CardContent className="space-y-4">
                          <div className="space-y-2">
                            <Label>Rating *</Label>
                            <div className="flex gap-2">
                              {[1, 2, 3, 4, 5].map((value) => (
                                <button
                                  key={value}
                                  type="button"
                                  onClick={() => setRating(value)}
                                  className="focus:outline-none"
                                  aria-label={`Rate ${value} stars`}
                                >
                                  <Star
                                    className={`h-8 w-8 ${
                                      value <= rating
                                        ? 'text-yellow-400 fill-yellow-400'
                                        : 'text-gray-300'
                                    }`}
                                  />
                                </button>
                              ))}
                            </div>
                          </div>

                          <div className="space-y-2">
                            <Label htmlFor="comment">Comment (optional)</Label>
                            <Input
                              id="comment"
                              placeholder="Share your experience..."
                              value={comment}
                              onChange={(e) => setComment(e.target.value)}
                              maxLength={500}
                            />
                          </div>

                          <div className="flex gap-2">
                            <Button onClick={() => handleReturn(request.id)}>
                              Submit & Return
                            </Button>
                            <Button
                              variant="outline"
                              onClick={() => {
                                setReturningId(null);
                                setRating(5);
                                setComment('');
                              }}
                            >
                              Cancel
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    )}

                    {request.status === 'RETURNED' && request.review && (
                      <div className="text-sm text-gray-600">
                        <p className="flex items-center">
                          <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-1" />
                          Your rating: {request.review.rating}/5
                        </p>
                        {request.review.comment && (
                          <p className="mt-1 text-gray-500">
                            "{request.review.comment}"
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
