import { PhotoGrid } from '@/components/photo-grid';
import { getAlbumByName, getPhotosByAlbumId } from '@/lib/data';
import { notFound } from 'next/navigation';

export default function AlbumPage({
  params,
}: {
  params: { albumName: string };
}) {
  const albumName = decodeURIComponent(params.albumName);
  const album = getAlbumByName(albumName);

  if (!album) {
    notFound();
  }

  const photosInAlbum = getPhotosByAlbumId(album.id);

  return (
    <div className="flex flex-col h-full">
      <header className="p-4 border-b">
        <h1 className="text-2xl font-bold">{album.name}</h1>
        <p className="text-muted-foreground">{photosInAlbum.length} items</p>
      </header>
      <main className="flex-1 overflow-y-auto p-4">
        <PhotoGrid photos={photosInAlbum} />
      </main>
    </div>
  );
}

export async function generateStaticParams() {
    const albums = getAlbumByName(''); // dummy call to get albums
    const { getAlbums } = await import('@/lib/data');
    return getAlbums().map(album => ({
        albumName: encodeURIComponent(album.name),
    }));
}
