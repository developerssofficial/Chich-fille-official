import { useState, useEffect } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Gift, X } from 'lucide-react';
import { Link } from 'react-router-dom';

export function ExitIntentModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseOut = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsOpen(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseOut);
    return () => document.removeEventListener('mouseleave', handleMouseOut);
  }, [hasShown]);

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogContent className="sm:max-w-md rounded-[2.5rem] border-none p-0 overflow-hidden shadow-2xl">
        <div className="bg-primary p-12 text-center text-white space-y-6 relative">
          <button 
            onClick={() => setIsOpen(false)}
            className="absolute top-4 right-4 text-white/50 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="w-20 s-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center mx-auto border border-white/30">
            <Gift className="w-10 h-10 text-accent-gold" />
          </div>
          <DialogHeader>
            <DialogTitle className="text-3xl font-serif font-bold text-center text-white">Wait! Don't go hungry.</DialogTitle>
            <DialogDescription className="text-white/80 text-lg">
              Join Chick-fil-A One® today and get a <span className="font-bold text-white">FREE ORIGINAL CHICKEN SANDWICH</span> with your first order.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <Link to="/rewards" onClick={() => setIsOpen(false)}>
              <Button size="lg" className="w-full bg-white text-primary hover:bg-cream rounded-full font-bold text-lg h-16 shadow-xl">
                Claim My Free Sandwich
              </Button>
            </Link>
            <button 
              onClick={() => setIsOpen(false)}
              className="text-white/60 hover:text-white text-sm font-medium transition-colors"
            >
              No thanks, I'm not hungry right now
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
