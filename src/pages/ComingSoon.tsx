import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Construction } from 'lucide-react';

export function ComingSoon({ title }: { title: string }) {
  return (
    <div className="container py-32 flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-500">
      <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center">
        <Construction className="w-12 h-12 text-primary" />
      </div>
      <div className="space-y-4">
        <h1 className="text-5xl font-serif font-bold">{title}</h1>
        <p className="text-xl text-muted-foreground max-w-md mx-auto">
          We're hand-crafting this page to perfection. It will be served hot and fresh very soon!
        </p>
      </div>
      <Link to="/">
        <Button size="lg" className="rounded-full px-10 h-16 font-bold text-lg">
          <ArrowLeft className="mr-2 w-5 h-5" /> Back to Home
        </Button>
      </Link>
    </div>
  );
}
