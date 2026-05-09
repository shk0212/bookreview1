'use client';

import { useEffect, useState } from 'react';
import { X, BookPlus, Heart } from 'lucide-react';
import { Book, BookFormState, defaultFormState, BookStatus } from '@/lib/types';
import { StarRating } from './star-rating';
import { cn } from '@/lib/utils';

interface BookFormModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: BookFormState, id?: string) => void;
  editBook?: Book | null;
}

const GENRES = ['소설', '단편소설', '에세이', '시집', '비소설', '자기계발', '과학', '역사', '기타'];

const STATUSES: { value: BookStatus; label: string }[] = [
  { value: 'completed', label: '완독' },
  { value: 'reading', label: '읽는 중' },
  { value: 'wishlist', label: '읽고 싶은 책' },
];

const inputClass =
  'w-full border border-input bg-background rounded px-3 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-1 focus:ring-ring transition-colors';

const labelClass = 'block text-xs font-medium text-muted-foreground mb-1 tracking-wide uppercase';

export function BookFormModal({ isOpen, onClose, onSave, editBook }: BookFormModalProps) {
  const [form, setForm] = useState<BookFormState>(defaultFormState);

  // Populate form when editing
  useEffect(() => {
    if (editBook) {
      setForm({
        title: editBook.title,
        author: editBook.author,
        rating: editBook.rating,
        memo: editBook.memo,
        cover_url: editBook.cover_url,
        genre: editBook.genre ?? '',
        finished_at: editBook.finished_at,
        page_count: editBook.page_count?.toString() ?? '',
        is_favorite: editBook.is_favorite ?? false,
        status: editBook.status ?? 'completed',
      });
    } else {
      setForm(defaultFormState);
    }
  }, [editBook, isOpen]);

  // Close on Escape
  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) document.addEventListener('keydown', handleEsc);
    return () => document.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  // Prevent body scroll
  useEffect(() => {
    if (isOpen) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = '';
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleChange = (field: keyof BookFormState, value: string | number | boolean) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.title.trim() || !form.author.trim()) return;
    onSave(form, editBook?.id);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      {/* Backdrop */}
      <div
        className="absolute inset-0 bg-foreground/20 backdrop-blur-sm"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Modal */}
      <div className="relative bg-card border border-border rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-border sticky top-0 bg-card z-10">
          <div className="flex items-center gap-2.5">
            <BookPlus className="w-4 h-4 text-muted-foreground" />
            <h2 id="modal-title" className="font-serif text-base font-semibold text-foreground">
              {editBook ? '독서 기록 수정' : '새 책 추가'}
            </h2>
          </div>
          <button
            onClick={onClose}
            aria-label="닫기"
            className="p-1.5 rounded text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="px-6 py-5 flex flex-col gap-5">
          {/* Status & Favorite */}
          <div className="flex items-center justify-between gap-4 p-3 bg-secondary/30 rounded-lg">
            <div className="flex gap-2">
              {STATUSES.map((s) => (
                <button
                  key={s.value}
                  type="button"
                  onClick={() => handleChange('status', s.value)}
                  className={cn(
                    'px-3 py-1.5 text-xs font-medium rounded-full transition-all',
                    form.status === s.value
                      ? 'bg-primary text-primary-foreground'
                      : 'bg-background border border-border text-muted-foreground hover:border-primary/50'
                  )}
                >
                  {s.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={() => handleChange('is_favorite', !form.is_favorite)}
              className={cn(
                'flex items-center gap-1.5 px-3 py-1.5 rounded-full border transition-all',
                form.is_favorite
                  ? 'bg-destructive/10 border-destructive/30 text-destructive'
                  : 'bg-background border-border text-muted-foreground hover:border-destructive/30'
              )}
            >
              <Heart className={cn('w-3.5 h-3.5', form.is_favorite && 'fill-current')} />
              <span className="text-xs font-medium">즐겨찾기</span>
            </button>
          </div>

          {/* Title */}
          <div>
            <label htmlFor="title" className={labelClass}>
              책 제목 <span className="text-destructive">*</span>
            </label>
            <input
              id="title"
              type="text"
              required
              placeholder="예: 채식주의자"
              value={form.title}
              onChange={(e) => handleChange('title', e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Author */}
          <div>
            <label htmlFor="author" className={labelClass}>
              저자 <span className="text-destructive">*</span>
            </label>
            <input
              id="author"
              type="text"
              required
              placeholder="예: 한강"
              value={form.author}
              onChange={(e) => handleChange('author', e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Rating */}
          <div>
            <label className={labelClass}>별점</label>
            <div className="flex items-center gap-3">
              <StarRating
                value={form.rating}
                onChange={(r) => handleChange('rating', r)}
                size="lg"
              />
              <span className="text-sm text-muted-foreground">
                {form.rating > 0 ? `${form.rating}점` : '아직 미평가'}
              </span>
            </div>
          </div>

          {/* Genre + Finished At */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="genre" className={labelClass}>장르</label>
              <select
                id="genre"
                value={form.genre}
                onChange={(e) => handleChange('genre', e.target.value)}
                className={cn(inputClass, 'cursor-pointer')}
              >
                <option value="">선택 안 함</option>
                {GENRES.map((g) => (
                  <option key={g} value={g}>{g}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="page_count" className={labelClass}>페이지 수</label>
              <input
                id="page_count"
                type="number"
                min="1"
                placeholder="예: 320"
                value={form.page_count}
                onChange={(e) => handleChange('page_count', e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {/* Finished At */}
          <div>
            <label htmlFor="finished_at" className={labelClass}>읽은 날짜</label>
            <input
              id="finished_at"
              type="date"
              value={form.finished_at}
              onChange={(e) => handleChange('finished_at', e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Cover URL */}
          <div>
            <label htmlFor="cover_url" className={labelClass}>표지 이미지 URL</label>
            <input
              id="cover_url"
              type="text"
              placeholder="https://... 또는 /books/..."
              value={form.cover_url}
              onChange={(e) => handleChange('cover_url', e.target.value)}
              className={inputClass}
            />
          </div>

          {/* Memo */}
          <div>
            <label htmlFor="memo" className={labelClass}>독서 메모</label>
            <textarea
              id="memo"
              rows={6}
              placeholder="이 책을 읽으면서 느낀 점, 인상 깊은 구절, 기억하고 싶은 것들을 자유롭게 적어보세요."
              value={form.memo}
              onChange={(e) => handleChange('memo', e.target.value)}
              className={cn(inputClass, 'resize-none leading-relaxed')}
            />
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-3 pt-1 border-t border-border">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-secondary rounded transition-colors"
            >
              취소
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-sm font-medium bg-primary text-primary-foreground rounded hover:bg-primary/90 transition-colors"
            >
              {editBook ? '저장하기' : '추가하기'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
