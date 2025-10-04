import { HandHeart } from 'lucide-react';

export function AppLogo() {
  return (
    <div className="flex items-center gap-2 font-headline text-xl font-semibold">
      <HandHeart className="size-6 text-primary" />
      <span className="text-foreground">Generations Connect</span>
    </div>
  );
}
