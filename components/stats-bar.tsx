import { Book } from '@/lib/types';
import { BookOpen, Star, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

interface StatsBarProps {
  books: Book[];
}

export function StatsBar({ books }: StatsBarProps) {
  const totalBooks = books.length;
  const completedBooks = books.filter((b) => b.status === 'completed').length;
  const readingBooks = books.filter((b) => b.status === 'reading').length;
  const favoriteBooks = books.filter((b) => b.is_favorite).length;

  const stats = [
    { icon: BookOpen, label: '읽은 책', value: `${completedBooks}권` },
    { icon: BookOpen, label: '읽는 중', value: `${readingBooks}권`, color: 'text-primary' },
    { icon: Heart, label: '즐겨찾기', value: `${favoriteBooks}권`, color: 'text-destructive' },
  ];

  return (
    <div className="grid grid-cols-3 gap-3">
      {stats.map(({ icon: Icon, label, value, color }) => (
        <div
          key={label}
          className="bg-card border border-border rounded-lg px-4 py-3 flex flex-col gap-1"
        >
          <div className="flex items-center gap-1.5">
            <Icon className={cn('w-3 h-3 text-muted-foreground', color)} />
            <span className="text-[11px] text-muted-foreground uppercase tracking-wide font-medium">
              {label}
            </span>
          </div>
          <p className="font-serif text-xl font-semibold text-foreground">{value}</p>
        </div>
      ))}
    </div>
  );
}
