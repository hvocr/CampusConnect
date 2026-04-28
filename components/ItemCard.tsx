import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent, CardFooter } from './ui/card';
import { Badge } from './ui/badge';
import { Star } from 'lucide-react';

interface ItemCardProps {
  item: {
    id: string;
    title: string;
    description: string;
    category: string;
    imageUrl?: string | null;
    available: boolean;
    averageRating?: number | null;
    totalReviews: number;
    owner: {
      name: string | null;
    };
  };
}

export default function ItemCard({ item }: ItemCardProps) {
  return (
    <Link href={`/items/${item.id}`}>
      <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
        <div className="aspect-video relative bg-gray-100">
          {item.imageUrl ? (
            <Image
              src={item.imageUrl}
              alt={item.title}
              fill
              className="object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400">
              No image
            </div>
          )}
          <div className="absolute top-2 right-2">
            <Badge variant={item.available ? "default" : "secondary"}>
              {item.available ? 'Available' : 'Borrowed'}
            </Badge>
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-semibold text-lg line-clamp-1">{item.title}</h3>
          <p className="text-sm text-gray-600 line-clamp-2 mt-1">
            {item.description}
          </p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs text-gray-500">{item.category}</span>
            {item.averageRating && item.totalReviews > 0 && (
              <div className="flex items-center text-sm">
                <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />
                <span className="ml-1">{item.averageRating.toFixed(1)}</span>
                <span className="ml-1 text-gray-500">({item.totalReviews})</span>
              </div>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-4 pt-0 text-xs text-gray-500">
          Owner: {item.owner.name || 'Anonymous'}
        </CardFooter>
      </Card>
    </Link>
  );
}
