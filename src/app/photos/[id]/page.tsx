import { getPhotoById, getPhotos } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import {
  ArrowLeft,
  Calendar,
  Maximize,
  FileOutput,
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { ShareButton } from '@/components/share-button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';

export default function PhotoDetailPage({ params }: { params: { id: string } }) {
  const photo = getPhotoById(params.id);

  if (!photo) {
    notFound();
  }
  
  const allPhotos = getPhotos();
  const currentIndex = allPhotos.findIndex(p => p.id === photo.id);
  const prevPhoto = currentIndex > 0 ? allPhotos[currentIndex - 1] : null;
  const nextPhoto = currentIndex < allPhotos.length - 1 ? allPhotos[currentIndex + 1] : null;

  return (
    <div className="flex flex-col md:flex-row h-screen bg-background">
      <div className="relative flex-1 flex items-center justify-center p-4 bg-muted/40">
        <Link href="/" passHref>
          <Button variant="ghost" size="icon" className="absolute top-4 left-4 z-10 bg-background/50 hover:bg-background/80">
            <ArrowLeft />
          </Button>
        </Link>
        <div className="relative w-full h-full max-w-4xl max-h-4xl">
           <Image
            src={photo.url}
            alt={photo.title}
            fill
            data-ai-hint={photo.aiHint}
            className="object-contain"
          />
        </div>
        {prevPhoto && <Link href={`/photos/${prevPhoto.id}`} className="absolute left-4 top-1/2 -translate-y-1/2 z-10"><Button variant="outline" size="icon">
            &lt;
        </Button></Link>}
        {nextPhoto && <Link href={`/photos/${nextPhoto.id}`} className="absolute right-4 top-1/2 -translate-y-1/2 z-10"><Button variant="outline" size="icon">
            &gt;
        </Button></Link>}
      </div>

      <aside className="w-full md:w-96 p-6 border-l overflow-y-auto">
        <Card>
          <CardHeader>
            <CardTitle>{photo.title}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <p className="text-muted-foreground">{photo.description}</p>
            
            <Separator />
            
            <div>
              <h3 className="font-semibold mb-4">Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex items-center">
                  <Calendar className="w-4 h-4 mr-3 text-muted-foreground" />
                  <span className="font-medium">Date Taken:</span>
                  <span className="ml-auto text-muted-foreground">{photo.dateTaken}</span>
                </div>
                <div className="flex items-center">
                  <Maximize className="w-4 h-4 mr-3 text-muted-foreground" />
                  <span className="font-medium">Resolution:</span>
                  <span className="ml-auto text-muted-foreground">{photo.resolution}</span>
                </div>
                <div className="flex items-center">
                  <FileOutput className="w-4 h-4 mr-3 text-muted-foreground" />
                  <span className="font-medium">File Size:</span>
                  <span className="ml-auto text-muted-foreground">{photo.fileSize}</span>
                </div>
              </div>
            </div>

            <Separator />

            <div className="flex items-center justify-center pt-2">
              <ShareButton />
            </div>
          </CardContent>
        </Card>
      </aside>
    </div>
  );
}

export async function generateStaticParams() {
    const { getPhotos } = await import('@/lib/data');
    return getPhotos().map(photo => ({
        id: photo.id,
    }));
}
