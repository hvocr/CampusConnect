"use client"

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatDate, daysUntil } from '@/lib/utils';
import Link from 'next/link';
import { Calendar, User, Star } from 'lucide-react';

export default function LentItemsPage() {
  const [lentItems, setLentItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchLentItems();
  }, []);

  const fetchLentItems = async () => {
    try {
      const response = await fetch('/api/user/lent');
      const data = await response.json();
      setLentItems(data.lentItems || []);
    } catch (error) {
      console.error('Failed to fetch lent items:', error);
    } finally {
      setLoading(false);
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
        <h1 className="text-3xl font-bold text-gray-900">Lent Items</h1>
        <p className="text-gray-600 mt-2">
          Items you have lent to others
        </p>
      </div>

      {lentItems.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-gray-500">No items lent yet</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {lentItems.map((request) => {
            const daysLeft = daysUntil(request.dueDate);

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
                        Lent to {request.borrower.name}
                      </CardDescription>
                    </div>
                    <Badge
                      variant={
                        request.status === 'RETURNED'
                          ? 'secondary'
                          : 'default'
                      }
                    >
                      {request.status}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm">
                    <div className="flex items-center text-gray-600">
                      <User className="h-4 w-4 mr-2" />
                      <span>{request.borrower.email}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Calendar className="h-4 w-4 mr-2" />
                      <span>
                        Due: {formatDate(request.dueDate)}
                        {request.status === 'APPROVED' && (
                          <span className={daysLeft < 0 ? 'text-red-600 ml-2' : 'ml-2'}>
                            ({daysLeft >= 0 ? `${daysLeft} days left` : `${Math.abs(daysLeft)} days overdue`})
                          </span>
                        )}
                      </span>
                    </div>
                    {request.status === 'RETURNED' && request.review && (
                      <div className="flex items-center text-gray-600 pt-2 border-t">
                        <Star className="h-4 w-4 text-yellow-400 fill-yellow-400 mr-2" />
                        <span>
                          Rated {request.review.rating}/5
                          {request.review.comment && `: "${request.review.comment}"`}
                        </span>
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
