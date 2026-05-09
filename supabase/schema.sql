-- 1. Create the 'books' table
CREATE TABLE public.books (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  user_id UUID REFERENCES auth.users(id) ON DELETE CASCADE NOT NULL,
  title TEXT NOT NULL,
  author TEXT NOT NULL,
  rating INTEGER CHECK (rating >= 0 AND rating <= 5) DEFAULT 0,
  memo TEXT,
  cover_url TEXT,
  genre TEXT,
  finished_at DATE NOT NULL DEFAULT CURRENT_DATE,
  page_count INTEGER,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- 2. Enable Row Level Security (RLS)
ALTER TABLE public.books ENABLE ROW LEVEL SECURITY;

-- 3. Create RLS Policies

-- Allow users to view only their own books
CREATE POLICY "Users can view their own books" 
ON public.books FOR SELECT 
USING (auth.uid() = user_id);

-- Allow users to insert their own books
CREATE POLICY "Users can insert their own books" 
ON public.books FOR INSERT 
WITH CHECK (auth.uid() = user_id);

-- Allow users to update their own books
CREATE POLICY "Users can update their own books" 
ON public.books FOR UPDATE 
USING (auth.uid() = user_id);

-- Allow users to delete their own books
CREATE POLICY "Users can delete their own books" 
ON public.books FOR DELETE 
USING (auth.uid() = user_id);

-- 4. Create a function to handle updated_at
CREATE OR REPLACE FUNCTION handle_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- 5. Create a trigger for updated_at
CREATE TRIGGER set_updated_at
BEFORE UPDATE ON public.books
FOR EACH ROW
EXECUTE FUNCTION handle_updated_at();
