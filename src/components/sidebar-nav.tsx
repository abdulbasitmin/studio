'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Folder,
  Grid3x3,
  Plus,
  MoreHorizontal,
  Sparkles,
  Pencil,
  Trash2
} from 'lucide-react';
import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarGroup,
  SidebarGroupLabel,
  SidebarGroupContent,
  SidebarSeparator,
} from '@/components/ui/sidebar';
import { Logo } from './logo';
import * as data from '@/lib/data';
import { useState } from 'react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
  DialogDescription
} from './ui/dialog';
import { Input } from './ui/input';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { SmartAlbumDialog } from './smart-album-dialog';

export function SidebarNav() {
  const pathname = usePathname();
  const [albums, setAlbums] = useState<data.Album[]>(data.getAlbums());
  const [photos, setPhotos] = useState<data.Photo[]>(data.getPhotos());

  const [isCreateAlbumOpen, setCreateAlbumOpen] = useState(false);
  const [isRenameAlbumOpen, setRenameAlbumOpen] = useState(false);
  const [isSmartAlbumOpen, setSmartAlbumOpen] = useState(false);
  const [newAlbumName, setNewAlbumName] = useState('');
  const [albumToRename, setAlbumToRename] = useState<data.Album | null>(null);
  const { toast } = useToast();

  const handleCreateAlbum = () => {
    if (newAlbumName.trim()) {
      const newAlbum = data.addAlbum(newAlbumName.trim());
      setAlbums([...data.getAlbums()]);
      setCreateAlbumOpen(false);
      setNewAlbumName('');
      toast({ title: 'Album created', description: `"${newAlbum.name}" has been created.` });
    }
  };

  const handleRenameAlbum = () => {
    if (albumToRename && newAlbumName.trim()) {
        data.renameAlbum(albumToRename.id, newAlbumName.trim());
        setAlbums([...data.getAlbums()]);
        setRenameAlbumOpen(false);
        setNewAlbumName('');
        setAlbumToRename(null);
        toast({ title: 'Album renamed', description: `Album has been renamed to "${newAlbumName.trim()}".` });
    }
  };
  
  const handleDeleteAlbum = (albumId: string) => {
    const album = albums.find(a => a.id === albumId);
    if(album && window.confirm(`Are you sure you want to delete the album "${album.name}"?`)){
        data.deleteAlbum(albumId);
        setAlbums([...data.getAlbums()]);
        toast({ title: 'Album deleted', description: `"${album.name}" has been deleted.` });
    }
  };


  const openRenameDialog = (album: data.Album) => {
    setAlbumToRename(album);
    setNewAlbumName(album.name);
    setRenameAlbumOpen(true);
  };
  
  const handleSmartAlbumCreated = (name: string) => {
    data.addAlbum(name);
    setAlbums([...data.getAlbums()]);
  };

  return (
    <>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            <SidebarMenuItem>
              <Link href="/" passHref>
                <SidebarMenuButton
                  isActive={pathname === '/'}
                  tooltip="All Photos"
                >
                  <Grid3x3 />
                  <span>All Photos</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          </SidebarMenu>

          <SidebarSeparator />

          <SidebarGroup>
            <SidebarGroupLabel>Albums</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {albums.map((album) => (
                  <SidebarMenuItem key={album.id}>
                    <Link href={`/albums/${encodeURIComponent(album.name)}`} passHref>
                      <SidebarMenuButton
                        isActive={pathname === `/albums/${encodeURIComponent(album.name)}`}
                        tooltip={album.name}
                      >
                        <Folder />
                        <span>{album.name}</span>
                      </SidebarMenuButton>
                    </Link>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                         <Button variant="ghost" size="icon" className="absolute right-2 top-1/2 -translate-y-1/2 h-7 w-7 group-data-[collapsible=icon]:hidden">
                            <MoreHorizontal className="h-4 w-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem onClick={() => openRenameDialog(album)}>
                            <Pencil className="mr-2 h-4 w-4" /> Rename
                        </DropdownMenuItem>
                        <DropdownMenuItem onClick={() => handleDeleteAlbum(album.id)} className="text-destructive">
                            <Trash2 className="mr-2 h-4 w-4" /> Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        </SidebarContent>
        <SidebarHeader>
          <Button variant="outline" onClick={() => setSmartAlbumOpen(true)}>
            <Sparkles className="mr-2 h-4 w-4" />
            Suggest Albums
          </Button>
          <Button onClick={() => setCreateAlbumOpen(true)}>
            <Plus className="mr-2 h-4 w-4" />
            Create Album
          </Button>
        </SidebarHeader>
      </Sidebar>

      <Dialog open={isCreateAlbumOpen} onOpenChange={setCreateAlbumOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create New Album</DialogTitle>
          </DialogHeader>
          <Input 
            placeholder="Album name" 
            value={newAlbumName}
            onChange={(e) => setNewAlbumName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleCreateAlbum()}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateAlbumOpen(false)}>Cancel</Button>
            <Button onClick={handleCreateAlbum}>Create</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
      
      <Dialog open={isRenameAlbumOpen} onOpenChange={setRenameAlbumOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Rename Album</DialogTitle>
            <DialogDescription>
              Enter a new name for the album "{albumToRename?.name}".
            </DialogDescription>
          </DialogHeader>
          <Input 
            placeholder="New album name" 
            value={newAlbumName}
            onChange={(e) => setNewAlbumName(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleRenameAlbum()}
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setRenameAlbumOpen(false)}>Cancel</Button>
            <Button onClick={handleRenameAlbum}>Rename</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <SmartAlbumDialog 
        open={isSmartAlbumOpen}
        onOpenChange={setSmartAlbumOpen}
        photos={photos}
        onAlbumCreated={handleSmartAlbumCreated}
      />
    </>
  );
}
