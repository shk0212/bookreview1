'use client';

import { useEffect } from 'react';
import Image from 'next/image';
import { X, Calendar, BookOpen, Edit2, FileText, Heart } from 'lucide-react';
import { Book } from '@/lib/types';
import { StarRating } from './star-rating';

interface BookDetailPanelProps {
  book: Book | null;
  onClose: () => void;
  onEdit: (book: Book) => void;
}

export function BookDetailPanel({ book, onClose, onEdit }: BookDetailPanelProps) {
  // Close on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (book) document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [book, onClose]);

  // Prevent body scroll
  useEffect(() => {
    if (book) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [book]);

  if (!book) return null;

  const dateStr = new Date(book.finished_at).toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const paragraphs = book.memo.split('\n\n').filter(Boolean);

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center sm:justify-end p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="detail-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Panel */}
      <div className="relative bg-card border-l border-border w-full sm:w-[520px] h-full sm:max-h-[90vh] overflow-y-auto sm:rounded-xl sm:shadow-2xl flex flex-col">
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="닫기"
          className="absolute top-4 right-4 z-10 p-1.5 rounded-full text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Hero: cover + meta */}
        <div className="flex gap-5 p-6 pb-5 border-b border-border">
          {/* Cover */}
          <div className="relative w-24 sm:w-28 flex-shrink-0 rounded overflow-hidden shadow-md aspect-[2/3]">
            <Image
              src={book.cover_url}
              alt={`${book.title} 표지`}
              fill
              className="object-cover"
              sizes="112px"
            />
          </div>

          {/* Meta */}
          <div className="flex flex-col justify-center gap-2 min-w-0 pt-2">
            <div className="flex items-center gap-2">
              {book.genre && (
                <span className="text-[10px] font-medium tracking-widest uppercase text-muted-foreground">
                  {book.genre}
                </span>
              )}
              {book.is_favorite && (
                <Heart className="w-3 h-3 text-destructive fill-current" />
              )}
            </div>
            <h1
              id="detail-title"
              className="font-serif text-xl font-semibold text-foreground leading-snug text-pretty flex items-center gap-2"
            >
              {book.title}
              {book.status !== 'completed' && (
                <span className="text-[10px] font-sans font-bold uppercase px-1.5 py-0.5 rounded bg-secondary text-secondary-foreground">
                  {book.status}
                </span>
              )}
            </h1>
            <p className="text-sm text-muted-foreground">{book.author}</p>
            <StarRating value={book.rating} readonly size="md" />

            {/* Stats row */}
            <div className="flex flex-wrap gap-3 mt-1">
              <span className="flex items-center gap-1 text-xs text-muted-foreground">
                <Calendar className="w-3 h-3" />
                {dateStr}
              </span>
              {book.page_count && (
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <BookOpen className="w-3 h-3" />
                  {book.page_count.toLocaleString()}p
                </span>
              )}
            </div>
          </div>
        </div>

        {/* Memo */}
        <div className="flex-1 px-6 py-5">
          <div className="flex items-center gap-2 mb-4">
            <FileText className="w-3.5 h-3.5 text-muted-foreground" />
            <h2 className="text-xs font-medium tracking-widest uppercase text-muted-foreground">독서 메모</h2>
          </div>

          {book.memo ? (
            <div className="flex flex-col gap-4">
              {paragraphs.map((para, i) => (
                <p
                  key={i}
                  className="text-sm text-foreground leading-relaxed font-sans"
                >
                  {para}
                </p>
              ))}
            </div>
          ) : (
            <p className="text-sm text-muted-foreground italic">
              아직 메모가 없습니다.
            </p>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-border">
          <button
            onClick={() => { onClose(); onEdit(book); }}
            className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-foreground border border-border rounded hover:bg-secondary transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
            메모 수정하기
          </button>
        </div>
      </div>
    </div>
  );
}
