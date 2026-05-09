-- Update the 'books' table to add more features
ALTER TABLE public.books 
ADD COLUMN is_favorite BOOLEAN DEFAULT FALSE,
ADD COLUMN status TEXT DEFAULT 'completed' CHECK (status IN ('reading', 'completed', 'wishlist'));

-- Add an index on user_id and status for better query performance
CREATE INDEX IF NOT EXISTS idx_books_user_status ON public.books(user_id, status);
CREATE INDEX IF NOT EXISTS idx_books_is_favorite ON public.books(is_favorite) WHERE is_favorite = TRUE;
