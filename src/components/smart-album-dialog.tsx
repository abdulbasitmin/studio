'use client';

import { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2, Check } from 'lucide-react';
import { suggestAlbums } from '@/ai/flows/smart-album-suggestion';
import type { Photo } from '@/lib/data';
import { useToast } from '@/hooks/use-toast';
import { Badge } from './ui/badge';

interface SmartAlbumDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  photos: Photo[];
  onAlbumCreated: (name: string) => void;
}

export function SmartAlbumDialog({
  open,
  onOpenChange,
  photos,
  onAlbumCreated,
}: SmartAlbumDialogProps) {
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const { toast } = useToast();

  const handleSuggest = async () => {
    setIsLoading(true);
    setSuggestions([]);
    try {
      const imageDescriptions = photos
        .slice(0, 10) // Use a subset of photos for the demo
        .map((p) => p.description);

      const result = await suggestAlbums({ imageDescriptions });
      if (result.suggestedAlbums && result.suggestedAlbums.length > 0) {
        setSuggestions(result.suggestedAlbums);
      } else {
        toast({ title: 'No suggestions found.', description: 'Try with a different set of photos.' });
      }
    } catch (error) {
      console.error('AI suggestion failed:', error);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: 'Could not get AI suggestions. Please try again later.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateAlbum = (name: string) => {
    onAlbumCreated(name);
    setSuggestions(suggestions.filter(s => s !== name));
    toast({
      title: 'Album Created',
      description: `"${name}" has been created.`,
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="text-primary h-5 w-5" />
            Smart Album Suggestions
          </DialogTitle>
          <DialogDescription>
            Let AI suggest new albums based on your photos. Click the button to
            get started.
          </DialogDescription>
        </DialogHeader>

        <div className="py-4">
          {suggestions.length > 0 && (
            <div className="space-y-2">
                <h3 className="text-sm font-medium text-muted-foreground">Suggested Albums:</h3>
                <div className="flex flex-wrap gap-2">
                {suggestions.map((name) => (
                    <div key={name} className="flex items-center gap-1 rounded-full border bg-secondary pl-3">
                        <span className="text-sm">{name}</span>
                        <Button size="icon" variant="ghost" className="h-7 w-7 rounded-full" onClick={() => handleCreateAlbum(name)}>
                            <Check className="h-4 w-4 text-green-600" />
                        </Button>
                    </div>
                ))}
                </div>
            </div>
          )}
        </div>

        <DialogFooter>
          <Button
            onClick={handleSuggest}
            disabled={isLoading}
            className="w-full sm:w-auto"
          >
            {isLoading ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              <Sparkles className="mr-2 h-4 w-4" />
            )}
            {suggestions.length > 0 ? 'Suggest More' : 'Suggest Albums'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
