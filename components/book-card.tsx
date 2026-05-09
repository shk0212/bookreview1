'use client';

import Image from 'next/image';
import { Edit2, Trash2, BookOpen, Heart } from 'lucide-react';
import { Book } from '@/lib/types';
import { StarRating } from './star-rating';
import { cn } from '@/lib/utils';

interface BookCardProps {
  book: Book;
  onEdit: (book: Book) => void;
  onDelete: (id: string) => void;
  onView: (book: Book) => void;
  onToggleFavorite?: (id: string, isFavorite: boolean) => void;
}

const GENRE_COLORS: Record<string, string> = {
  소설: 'bg-[oklch(0.94_0.04_50)] text-[oklch(0.38_0.06_50)]',
  에세이: 'bg-[oklch(0.93_0.04_140)] text-[oklch(0.38_0.06_140)]',
  단편소설: 'bg-[oklch(0.93_0.04_250)] text-[oklch(0.38_0.06_250)]',
  시집: 'bg-[oklch(0.93_0.04_330)] text-[oklch(0.38_0.06_330)]',
  비소설: 'bg-[oklch(0.93_0.04_200)] text-[oklch(0.38_0.06_200)]',
};

export function BookCard({ book, onEdit, onDelete, onView, onToggleFavorite }: BookCardProps) {
  const genreClass = book.genre
    ? GENRE_COLORS[book.genre] ?? 'bg-secondary text-secondary-foreground'
    : '';

  const dateStr = new Date(book.finished_at).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <article className="group relative bg-card border border-border rounded-lg overflow-hidden hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 flex flex-col">
      {/* Favorite badge */}
      <button
        onClick={(e) => {
          e.stopPropagation();
          onToggleFavorite?.(book.id, !book.is_favorite);
        }}
        className={cn(
          'absolute top-2 right-2 z-10 p-1.5 rounded-full backdrop-blur-md transition-all duration-300',
          book.is_favorite
            ? 'bg-destructive/10 text-destructive'
            : 'bg-black/20 text-white opacity-0 group-hover:opacity-100'
        )}
      >
        <Heart className={cn('w-3.5 h-3.5', book.is_favorite && 'fill-current')} />
      </button>

      {/* Status indicator */}
      {book.status !== 'completed' && (
        <div className="absolute top-2 left-2 z-10">
          <span className={cn(
            'px-2 py-0.5 text-[9px] font-bold uppercase rounded backdrop-blur-md',
            book.status === 'reading' ? 'bg-primary/20 text-primary' : 'bg-secondary/40 text-secondary-foreground'
          )}>
            {book.status === 'reading' ? 'Reading' : 'Wishlist'}
          </span>
        </div>
      )}

      {/* Cover image */}
      <button
        onClick={() => onView(book)}
        className="relative aspect-[2/3] w-full overflow-hidden bg-muted cursor-pointer"
        aria-label={`${book.title} 상세 보기`}
      >
        <Image
          src={book.cover_url}
          alt={`${book.title} 표지`}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 25vw"
        />
        {/* Overlay on hover */}
        <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/10 transition-colors duration-300 flex items-center justify-center">
          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-card/90 rounded-full p-2.5">
            <BookOpen className="w-4 h-4 text-foreground" />
          </div>
        </div>
      </button>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 gap-2">
        {/* Genre tag */}
        {book.genre && (
          <span className={cn('text-[10px] font-medium tracking-widest uppercase px-1.5 py-0.5 rounded self-start', genreClass)}>
            {book.genre}
          </span>
        )}

        {/* Title & Author */}
        <div>
          <h2
            className="font-serif text-base font-semibold text-foreground leading-snug line-clamp-2 cursor-pointer hover:text-accent transition-colors"
            onClick={() => onView(book)}
          >
            {book.title}
          </h2>
          <p className="text-muted-foreground text-sm mt-0.5">{book.author}</p>
        </div>

        {/* Rating */}
        <StarRating value={book.rating} readonly size="sm" />

        {/* Footer */}
        <div className="flex items-center justify-between mt-auto pt-3 border-t border-border">
          <time className="text-[11px] text-muted-foreground" dateTime={book.finished_at}>
            {dateStr}
          </time>
          <div className="flex items-center gap-1">
            <button
              onClick={() => onEdit(book)}
              aria-label="수정"
              className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <Edit2 className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => onDelete(book.id)}
              aria-label="삭제"
              className="p-1.5 rounded text-muted-foreground hover:text-destructive hover:bg-destructive/10 transition-colors"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
