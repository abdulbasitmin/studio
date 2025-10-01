import { PlaceHolderImages } from './placeholder-images';

export interface Photo {
  id: string;
  url: string;
  title: string;
  description: string;
  dateTaken: string;
  resolution: string;
  fileSize: string;
  albumId?: string;
  aiHint: string;
}

export interface Album {
  id: string;
  name: string;
}

const generateRandomDate = (start: Date, end: Date): string => {
  const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

const generateRandomResolution = (): string => {
  const widths = [1920, 2560, 3840, 4096];
  const heights = [1080, 1440, 2160, 2160];
  const index = Math.floor(Math.random() * widths.length);
  return `${widths[index]}x${heights[index]}`;
};

const generateRandomFileSize = (): string => {
  return `${(Math.random() * 10 + 2).toFixed(2)} MB`;
};

const initialPhotos: Photo[] = PlaceHolderImages.map((img) => ({
  id: img.id,
  url: img.imageUrl,
  title: `Photo ${img.id}`,
  description: img.description,
  dateTaken: generateRandomDate(new Date(2022, 0, 1), new Date()),
  resolution: generateRandomResolution(),
  fileSize: generateRandomFileSize(),
  aiHint: img.imageHint,
  albumId: Math.random() > 0.5 ? String(Math.ceil(Math.random() * 3)) : undefined,
}));

const initialAlbums: Album[] = [
  { id: '1', name: 'Landscapes' },
  { id: '2', name: 'City Life' },
  { id: '3', name: 'Nature Close-ups' },
];


// In a real app, this would be a database or a state management store.
// For this demo, we'll just use in-memory arrays.
export let photos: Photo[] = [...initialPhotos];
export let albums: Album[] = [...initialAlbums];

export const getPhotos = () => photos;
export const getPhotoById = (id: string) => photos.find((p) => p.id === id);
export const getAlbums = () => albums;
export const getAlbumByName = (name: string) => albums.find((a) => a.name === name);
export const getPhotosByAlbumId = (albumId: string) => photos.filter((p) => p.albumId === albumId);

export const addAlbum = (name: string): Album => {
  const newAlbum = {
    id: String(Date.now()),
    name,
  };
  albums.push(newAlbum);
  return newAlbum;
};

export const renameAlbum = (id: string, newName: string) => {
  albums = albums.map((album) =>
    album.id === id ? { ...album, name: newName } : album
  );
};

export const deleteAlbum = (id: string) => {
  albums = albums.filter((album) => album.id !== id);
  // Also remove photos from that album
  photos = photos.map(p => p.albumId === id ? {...p, albumId: undefined} : p);
};
