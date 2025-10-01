'use client';

import { Share2 } from 'lucide-react';
import { Button } from './ui/button';
import { useToast } from '@/hooks/use-toast';
import { useEffect, useState } from 'react';

export function ShareButton() {
  const { toast } = useToast();
  const [currentUrl, setCurrentUrl] = useState('');

  useEffect(() => {
    setCurrentUrl(window.location.href);
  }, []);

  const handleShare = () => {
    navigator.clipboard.writeText(currentUrl).then(
      () => {
        toast({
          title: 'Link Copied!',
          description: 'The photo URL has been copied to your clipboard.',
        });
      },
      (err) => {
        toast({
          variant: 'destructive',
          title: 'Failed to Copy',
          description: 'Could not copy the link. Please try again.',
        });
      }
    );
  };

  return (
    <Button variant="outline" onClick={handleShare}>
      <Share2 className="mr-2 h-4 w-4" />
      Share
    </Button>
  );
}
