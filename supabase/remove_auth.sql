-- 1. Make user_id optional in the 'books' table
ALTER TABLE public.books ALTER COLUMN user_id DROP NOT NULL;

-- 2. Drop the foreign key constraint to auth.users if needed
-- (Optional, but useful if you want to store books without any user)
-- First, find the constraint name. Usually it's 'books_user_id_fkey'
ALTER TABLE public.books DROP CONSTRAINT IF EXISTS books_user_id_fkey;

-- 3. Update RLS policies to allow public access
-- Drop existing restricted policies
DROP POLICY IF EXISTS "Users can view their own books" ON public.books;
DROP POLICY IF EXISTS "Users can insert their own books" ON public.books;
DROP POLICY IF EXISTS "Users can update their own books" ON public.books;
DROP POLICY IF EXISTS "Users can delete their own books" ON public.books;

-- Create new public policies
CREATE POLICY "Allow public select" ON public.books FOR SELECT USING (true);
CREATE POLICY "Allow public insert" ON public.books FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow public update" ON public.books FOR UPDATE USING (true);
CREATE POLICY "Allow public delete" ON public.books FOR DELETE USING (true);
