-- Migration to add comment reactions functionality
-- Run this after the main database schema

-- Add comment_reactions table
CREATE TABLE IF NOT EXISTS comment_reactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  comment_id UUID NOT NULL REFERENCES comments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('like', 'insightful', 'funny', 'support')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (comment_id, user_id, reaction_type) -- Prevent duplicate reactions
);

-- Disable RLS for comment_reactions (consistent with other tables)
ALTER TABLE comment_reactions DISABLE ROW LEVEL SECURITY;

-- Add RLS policies for comment_reactions
CREATE POLICY comment_reaction_insert ON comment_reactions FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY comment_reaction_select ON comment_reactions FOR SELECT
USING (TRUE);

CREATE POLICY comment_reaction_delete ON comment_reactions FOR DELETE
TO authenticated
USING (auth.uid() = user_id OR auth.role() = 'admin');

-- Update comments status to 'approved' for existing comments (optional)
-- Uncomment the line below if you want to auto-approve existing comments
-- UPDATE comments SET status = 'approved' WHERE status = 'pending';

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_comment_reactions_comment_id ON comment_reactions(comment_id);
CREATE INDEX IF NOT EXISTS idx_comment_reactions_user_id ON comment_reactions(user_id);
CREATE INDEX IF NOT EXISTS idx_comments_parent_id ON comments(parent_id);
CREATE INDEX IF NOT EXISTS idx_comments_article_id_status ON comments(article_id, status);
