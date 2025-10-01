import { PhotoGrid } from '@/components/photo-grid';
import { getPhotos } from '@/lib/data';

export default function AllPhotosPage() {
  const photos = getPhotos();

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold">All Photos</h1>
        <p className="text-muted-foreground">{photos.length} items</p>
      </header>
      <main className="flex-1 overflow-y-auto p-4">
        <PhotoGrid photos={photos} />
      </main>
    </div>
  );
}
