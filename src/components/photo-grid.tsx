import type { Photo } from '@/lib/data';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent } from './ui/card';
import { cn } from '@/lib/utils';

interface PhotoGridProps {
  photos: Photo[];
  className?: string;
}

export function PhotoGrid({ photos, className }: PhotoGridProps) {
  if (photos.length === 0) {
    return (
        <div className="flex flex-col items-center justify-center h-full text-center p-8">
            <h2 className="text-2xl font-semibold">No Photos Found</h2>
            <p className="text-muted-foreground mt-2">There are no photos in this album yet.</p>
        </div>
    )
  }

  return (
    <div
      className={cn(
        'grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4',
        className
      )}
    >
      {photos.map((photo) => (
        <Link href={`/photos/${photo.id}`} key={photo.id} className="group">
          <Card className="overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-lg group-hover:scale-105">
            <CardContent className="p-0">
              <div className="aspect-w-1 aspect-h-1 w-full overflow-hidden">
                <Image
                  src={photo.url}
                  alt={photo.title}
                  width={400}
                  height={400}
                  data-ai-hint={photo.aiHint}
                  className="object-cover w-full h-full"
                />
              </div>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
}
