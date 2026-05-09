// Book types — structured for future Supabase integration
// Each field maps directly to a Supabase table column

export type SortOption = 'latest' | 'rating-desc' | 'rating-asc' | 'title';
export type BookStatus = 'reading' | 'completed' | 'wishlist';

export interface Book {
  id: string;                  // uuid — will be supabase row id
  title: string;               // book title
  author: string;              // author name
  rating: number;              // 1–5 integer
  memo: string;                // user's reading notes / review
  cover_url: string;           // image path or supabase storage url
  genre?: string;              // optional genre tag
  finished_at: string;         // ISO date string — date finished reading
  created_at: string;          // ISO date string — record created
  updated_at: string;          // ISO date string — last updated
  page_count?: number;         // optional page count
  is_favorite: boolean;        // favorite toggle
  status: BookStatus;          // reading status
}

// Form state — mirrors Book but without auto-generated fields
export interface BookFormState {
  title: string;
  author: string;
  rating: number;
  memo: string;
  cover_url: string;
  genre: string;
  finished_at: string;
  page_count: string;
  is_favorite: boolean;
  status: BookStatus;
}

export const defaultFormState: BookFormState = {
  title: '',
  author: '',
  rating: 0,
  memo: '',
  cover_url: '',
  genre: '',
  finished_at: new Date().toISOString().split('T')[0],
  page_count: '',
  is_favorite: false,
  status: 'completed',
};
