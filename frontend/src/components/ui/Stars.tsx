import { Star } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Stars({ rating, className }: { rating: number; className?: string }) {
  return (
    <div role="img" className={cn('flex items-center gap-0.5', className)} aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={cn('h-4 w-4', i <= rating ? 'fill-accent-400 text-accent-400' : 'fill-ink-200 text-ink-200')} />
      ))}
    </div>
  );
}
