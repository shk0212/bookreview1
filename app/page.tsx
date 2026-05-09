'use client';

import { useState, useMemo, useCallback, useEffect } from 'react';
import { Plus, BookMarked, Loader2 } from 'lucide-react';
import { Book, BookFormState, SortOption } from '@/lib/types';
import { supabase } from '@/lib/supabase';
import { BookCard } from '@/components/book-card';
import { BookFormModal } from '@/components/book-form-modal';
import { BookDetailPanel } from '@/components/book-detail-panel';
import { SearchFilter } from '@/components/search-filter';
import { StatsBar } from '@/components/stats-bar';
import { toast } from 'sonner';

export default function BookshelfPage() {
  // ── Core state ────────────────────────────────────────────
  const [books, setBooks] = useState<Book[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  // ── UI state ──────────────────────────────────────────────
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editBook, setEditBook] = useState<Book | null>(null);
  const [detailBook, setDetailBook] = useState<Book | null>(null);
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState<SortOption>('latest');

  // ── Data Fetching ──────────────────────────────────
  const fetchBooks = useCallback(async () => {
    try {
      setIsLoading(true);
      const { data, error } = await supabase
        .from('books')
        .select('*')
        .order('finished_at', { ascending: false });

      if (error) throw error;
      setBooks(data || []);
    } catch (error: any) {
      toast.error('책 목록을 가져오는데 실패했습니다: ' + error.message);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchBooks();
  }, [fetchBooks]);

  // ── Filtered & sorted books ───────────────────────────────
  const filteredBooks = useMemo(() => {
    let result = [...books];

    // Search filter
    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(
        (b) =>
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q),
      );
    }

    // Sort (Supabase orders 'latest' by default in query, but local sort for others)
    switch (sort) {
      case 'latest':
        result.sort(
          (a, b) =>
            new Date(b.finished_at).getTime() - new Date(a.finished_at).getTime(),
        );
        break;
      case 'rating-desc':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'rating-asc':
        result.sort((a, b) => a.rating - b.rating);
        break;
      case 'title':
        result.sort((a, b) => a.title.localeCompare(b.title, 'ko'));
        break;
    }

    return result;
  }, [books, search, sort]);

  // ── Handlers ──────────────────────────────────────────────
  const handleOpenAdd = useCallback(() => {
    setEditBook(null);
    setIsModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback((book: Book) => {
    setEditBook(book);
    setDetailBook(null);
    setIsModalOpen(true);
  }, []);

  const handleSave = useCallback(
    async (data: BookFormState, id?: string) => {
      try {
        const bookData = {
          title: data.title,
          author: data.author,
          rating: data.rating,
          memo: data.memo,
          cover_url: data.cover_url,
          genre: data.genre || null,
          finished_at: data.finished_at,
          page_count: data.page_count ? parseInt(data.page_count) : null,
          is_favorite: data.is_favorite,
          status: data.status,
        };

        if (id) {
          const { error } = await supabase
            .from('books')
            .update(bookData)
            .eq('id', id);

          if (error) throw error;
          toast.success('수정되었습니다.');
        } else {
          const { error } = await supabase
            .from('books')
            .insert(bookData);

          if (error) throw error;
          toast.success('추가되었습니다.');
        }
        fetchBooks();
      } catch (error: any) {
        toast.error('저장 실패: ' + error.message);
      }
    },
    [fetchBooks],
  );

  const handleToggleFavorite = useCallback(async (id: string, is_favorite: boolean) => {
    try {
      // Optimistic update
      setBooks(prev => prev.map(b => b.id === id ? { ...b, is_favorite } : b));
      
      const { error } = await supabase
        .from('books')
        .update({ is_favorite })
        .eq('id', id);

      if (error) throw error;
    } catch (error: any) {
      toast.error('즐겨찾기 실패: ' + error.message);
      // Revert if failed (simple refetch)
      fetchBooks();
    }
  }, [fetchBooks]);

  const handleDelete = useCallback(async (id: string) => {
    try {
      const { error } = await supabase.from('books').delete().eq('id', id);
      if (error) throw error;
      
      setBooks((prev) => prev.filter((b) => b.id !== id));
      setDetailBook((prev) => (prev?.id === id ? null : prev));
      toast.success('삭제되었습니다.');
    } catch (error: any) {
      toast.error('삭제 실패: ' + error.message);
    }
  }, []);

  // ── Render ────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-30 bg-background/80 backdrop-blur-sm border-b border-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <BookMarked className="w-5 h-5 text-foreground" />
            <span className="font-serif text-lg font-semibold text-foreground tracking-tight">
              Bookshelf
            </span>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={handleOpenAdd}
              className="flex items-center gap-2 px-4 py-2 bg-primary text-primary-foreground text-sm font-medium rounded hover:bg-primary/90 transition-colors"
            >
              <Plus className="w-4 h-4" />
              <span className="hidden sm:inline">책 추가</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 flex flex-col gap-8">
        {/* Intro */}
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-foreground text-pretty">
            나의 독서 기록
          </h1>
          <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
            읽은 책을 기록하고, 나만의 독서 노트를 관리하세요.
          </p>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center py-20 gap-4">
            <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
            <p className="text-sm text-muted-foreground">목록을 불러오는 중...</p>
          </div>
        ) : (
          <>
            {/* Stats */}
            <StatsBar books={books} />

            {/* Search & Filter */}
            <SearchFilter
              search={search}
              onSearchChange={setSearch}
              sort={sort}
              onSortChange={setSort}
              totalCount={books.length}
              filteredCount={filteredBooks.length}
            />

            {/* Divider */}
            <div className="h-px bg-border -mt-4" />

            {/* Book grid */}
            {filteredBooks.length > 0 ? (
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                {filteredBooks.map((book) => (
                  <BookCard
                    key={book.id}
                    book={book}
                    onEdit={handleOpenEdit}
                    onDelete={handleDelete}
                    onView={setDetailBook}
                    onToggleFavorite={handleToggleFavorite}
                  />
                ))}
              </div>
            ) : (
              <div className="flex flex-col items-center justify-center py-20 gap-4 text-center">
                <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center">
                  <BookMarked className="w-6 h-6 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium text-foreground">
                    {search ? '검색 결과가 없습니다' : '아직 기록된 책이 없습니다'}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {search
                      ? '다른 검색어를 입력해보세요.'
                      : '첫 번째 책을 추가해보세요.'}
                  </p>
                </div>
                {!search && (
                  <button
                    onClick={handleOpenAdd}
                    className="mt-2 px-4 py-2 text-sm font-medium text-primary border border-primary/30 rounded hover:bg-primary/5 transition-colors"
                  >
                    첫 책 추가하기
                  </button>
                )}
              </div>
            )}
          </>
        )}
      </main>

      {/* Footer */}
      <footer className="max-w-6xl mx-auto px-4 sm:px-6 py-8 border-t border-border mt-8">
        <p className="text-xs text-muted-foreground text-center">
          Bookshelf — 나만의 독서 아카이브
        </p>
      </footer>

      {/* Modals & panels */}
      <BookFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSave}
        editBook={editBook}
      />

      <BookDetailPanel
        book={detailBook}
        onClose={() => setDetailBook(null)}
        onEdit={handleOpenEdit}
      />
    </div>
  );
}
