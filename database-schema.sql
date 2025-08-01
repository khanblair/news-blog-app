-- Enable UUID extension for unique identifiers
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Users table (for Admin, Reporter, User roles, with student/non-student distinction)
CREATE TABLE users (
  id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK (role IN ('admin', 'reporter', 'user')) DEFAULT 'user',
  username TEXT NOT NULL UNIQUE,
  profile_picture TEXT, -- URL to image
  bio TEXT,
  is_student BOOLEAN NOT NULL DEFAULT FALSE,
  course TEXT, -- Required if is_student is TRUE
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Articles table (for news and blog posts)
CREATE TABLE articles (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  content TEXT NOT NULL, -- Markdown or HTML content
  category TEXT NOT NULL CHECK (category IN ('university', 'regional', 'national', 'world', 'sports', 'jokes')),
  author_id UUID NOT NULL REFERENCES users(id) ON DELETE SET NULL,
  status TEXT NOT NULL CHECK (status IN ('draft', 'pending', 'published', 'rejected')) DEFAULT 'draft',
  published_at TIMESTAMP WITH TIME ZONE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  image_url TEXT, -- Featured image
  tags TEXT[] -- Array of tags for filtering
);

-- Comments table (for user comments on articles)
CREATE TABLE comments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  parent_id UUID REFERENCES comments(id) ON DELETE CASCADE, -- For threaded replies
  status TEXT NOT NULL CHECK (status IN ('pending', 'approved', 'rejected')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Likes/Reactions table (for likes and emoji reactions)
CREATE TABLE reactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('like', 'insightful', 'funny', 'support')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (article_id, user_id, reaction_type) -- Prevent duplicate reactions
);

-- Comment Reactions table (for likes and emoji reactions on comments)
CREATE TABLE comment_reactions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  comment_id UUID NOT NULL REFERENCES comments(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  reaction_type TEXT NOT NULL CHECK (reaction_type IN ('like', 'insightful', 'funny', 'support')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (comment_id, user_id, reaction_type) -- Prevent duplicate reactions
);

-- Notifications table (for admins and reporters)
CREATE TABLE notifications (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  type TEXT NOT NULL CHECK (type IN ('article_submission', 'article_approved', 'article_rejected', 'comment_approved', 'comment_rejected', 'suggestion_received', 'comment_reported')),
  message TEXT NOT NULL,
  is_read BOOLEAN DEFAULT FALSE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Chat Messages table (for chat room functionality)
CREATE TABLE chat_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  room_id TEXT NOT NULL, -- e.g., 'mmu_events', 'sports_talk'
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Suggestions table (for suggestion box)
CREATE TABLE suggestions (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID REFERENCES users(id) ON DELETE SET NULL, -- Allow anonymous submissions
  content TEXT NOT NULL,
  status TEXT NOT NULL CHECK (status IN ('pending', 'reviewed', 'implemented', 'rejected')) DEFAULT 'pending',
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Events table (for MMU and local event calendar)
CREATE TABLE events (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  description TEXT,
  event_date TIMESTAMP WITH TIME ZONE NOT NULL,
  location TEXT,
  category TEXT NOT NULL CHECK (category IN ('university', 'regional', 'sports', 'other')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Bookmarks table (for saved articles)
CREATE TABLE bookmarks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  article_id UUID NOT NULL REFERENCES articles(id) ON DELETE CASCADE,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (user_id, article_id) -- Prevent duplicate bookmarks
);

-- Polls table (for interactive polls)
CREATE TABLE polls (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  article_id UUID REFERENCES articles(id) ON DELETE CASCADE,
  question TEXT NOT NULL,
  options JSONB NOT NULL, -- e.g., [{"option": "Option 1", "votes": 0}, ...]
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Poll Votes table (to track user votes)
CREATE TABLE poll_votes (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  poll_id UUID NOT NULL REFERENCES polls(id) ON DELETE CASCADE,
  user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  option_index INTEGER NOT NULL, -- Index of selected option
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  UNIQUE (poll_id, user_id) -- Prevent multiple votes
);

-- Function to enforce student course requirement
CREATE OR REPLACE FUNCTION enforce_student_course()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.is_student = TRUE AND (NEW.course IS NULL OR NEW.course = '') THEN
    RAISE EXCEPTION 'Course is required for student users';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER check_student_course
BEFORE INSERT OR UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION enforce_student_course();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = CURRENT_TIMESTAMP;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER update_users_timestamp
BEFORE UPDATE ON users
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_articles_timestamp
BEFORE UPDATE ON articles
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_comments_timestamp
BEFORE UPDATE ON comments
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

CREATE TRIGGER update_events_timestamp
BEFORE UPDATE ON events
FOR EACH ROW EXECUTE FUNCTION update_timestamp();

-- Function to notify admins on new article submission
CREATE OR REPLACE FUNCTION notify_admin_article_submission()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status = 'pending' THEN
    INSERT INTO notifications (user_id, type, message)
    SELECT id, 'article_submission', 'New article submitted: ' || NEW.title
    FROM users WHERE role = 'admin';
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER article_submission_trigger
AFTER INSERT ON articles
FOR EACH ROW EXECUTE FUNCTION notify_admin_article_submission();

-- Function to notify reporters on article status change
CREATE OR REPLACE FUNCTION notify_reporter_article_status()
RETURNS TRIGGER AS $$
BEGIN
  IF NEW.status IN ('approved', 'rejected') THEN
    INSERT INTO notifications (user_id, type, message)
    VALUES (NEW.author_id, 'article_' || NEW.status, 'Your article "' || NEW.title || '" has been ' || NEW.status);
  END IF;
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

CREATE TRIGGER article_status_trigger
AFTER UPDATE ON articles
FOR EACH ROW EXECUTE FUNCTION notify_reporter_article_status();

-- Row-Level Security (RLS) Policies (Disabled for now)
ALTER TABLE users DISABLE ROW LEVEL SECURITY;
ALTER TABLE articles DISABLE ROW LEVEL SECURITY;
ALTER TABLE comments DISABLE ROW LEVEL SECURITY;
ALTER TABLE reactions DISABLE ROW LEVEL SECURITY;
ALTER TABLE comment_reactions DISABLE ROW LEVEL SECURITY;
ALTER TABLE notifications DISABLE ROW LEVEL SECURITY;
ALTER TABLE chat_messages DISABLE ROW LEVEL SECURITY;
ALTER TABLE suggestions DISABLE ROW LEVEL SECURITY;
ALTER TABLE events DISABLE ROW LEVEL SECURITY;
ALTER TABLE bookmarks DISABLE ROW LEVEL SECURITY;
ALTER TABLE polls DISABLE ROW LEVEL SECURITY;
ALTER TABLE poll_votes DISABLE ROW LEVEL SECURITY;

-- Enable RLS on users table for future use
-- ALTER TABLE users ENABLE ROW LEVEL SECURITY;

-- Users table policies
CREATE POLICY user_select ON users FOR SELECT
USING (auth.uid() = id OR auth.role() = 'admin');

CREATE POLICY user_update ON users FOR UPDATE
USING (auth.uid() = id OR auth.role() = 'admin');

CREATE POLICY admin_manage_users ON users FOR ALL
TO authenticated
USING (auth.role() = 'admin');

-- Articles table policies
CREATE POLICY article_select ON articles FOR SELECT
USING (status = 'published' OR auth.uid() = author_id OR auth.role() = 'admin');

CREATE POLICY article_insert ON articles FOR INSERT
TO authenticated
WITH CHECK (auth.role() IN ('reporter', 'admin'));

CREATE POLICY article_update ON articles FOR UPDATE
TO authenticated
USING (auth.uid() = author_id OR auth.role() = 'admin');

CREATE POLICY admin_manage_articles ON articles FOR ALL
TO authenticated
USING (auth.role() = 'admin');

-- Comments table policies
CREATE POLICY comment_select ON comments FOR SELECT
USING (status = 'approved' OR auth.uid() = user_id OR auth.role() = 'admin');

CREATE POLICY comment_insert ON comments FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY comment_update ON comments FOR UPDATE
TO authenticated
USING (auth.uid() = user_id OR auth.role() = 'admin');

CREATE POLICY admin_manage_comments ON comments FOR ALL
TO authenticated
USING (auth.role() = 'admin');

-- Reactions table policies
CREATE POLICY reaction_insert ON reactions FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY reaction_select ON reactions FOR SELECT
USING (TRUE);

CREATE POLICY reaction_delete ON reactions FOR DELETE
TO authenticated
USING (auth.uid() = user_id OR auth.role() = 'admin');

-- Comment Reactions table policies
CREATE POLICY comment_reaction_insert ON comment_reactions FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY comment_reaction_select ON comment_reactions FOR SELECT
USING (TRUE);

CREATE POLICY comment_reaction_delete ON comment_reactions FOR DELETE
TO authenticated
USING (auth.uid() = user_id OR auth.role() = 'admin');

-- Notifications table policies
CREATE POLICY notification_select ON notifications FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY notification_update ON notifications FOR UPDATE
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY admin_manage_notifications ON notifications FOR ALL
TO authenticated
USING (auth.role() = 'admin');

-- Chat Messages table policies
CREATE POLICY chat_message_select ON chat_messages FOR SELECT
TO authenticated
USING (TRUE);

CREATE POLICY chat_message_insert ON chat_messages FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY admin_manage_chat ON chat_messages FOR ALL
TO authenticated
USING (auth.role() = 'admin');

-- Suggestions table policies
CREATE POLICY suggestion_insert ON suggestions FOR INSERT
WITH CHECK (TRUE); -- Allow anonymous submissions

CREATE POLICY suggestion_select ON suggestions FOR SELECT
TO authenticated
USING (auth.role() = 'admin');

CREATE POLICY admin_manage_suggestions ON suggestions FOR ALL
TO authenticated
USING (auth.role() = 'admin');

-- Events table policies
CREATE POLICY event_select ON events FOR SELECT
USING (TRUE);

CREATE POLICY event_insert ON events FOR INSERT
TO authenticated
WITH CHECK (auth.role() = 'admin');

CREATE POLICY admin_manage_events ON events FOR ALL
TO authenticated
USING (auth.role() = 'admin');

-- Bookmarks table policies
CREATE POLICY bookmark_insert ON bookmarks FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY bookmark_select ON bookmarks FOR SELECT
TO authenticated
USING (auth.uid() = user_id);

CREATE POLICY bookmark_delete ON bookmarks FOR DELETE
TO authenticated
USING (auth.uid() = user_id);

-- Polls table policies
CREATE POLICY poll_select ON polls FOR SELECT
USING (TRUE);

CREATE POLICY poll_insert ON polls FOR INSERT
TO authenticated
WITH CHECK (auth.role() IN ('admin', 'reporter'));

CREATE POLICY admin_manage_polls ON polls FOR ALL
TO authenticated
USING (auth.role() = 'admin');

-- Poll Votes table policies
CREATE POLICY poll_vote_insert ON poll_votes FOR INSERT
TO authenticated
WITH CHECK (auth.uid() = user_id);

CREATE POLICY poll_vote_select ON poll_votes FOR SELECT
TO authenticated
USING (auth.role() = 'admin');

CREATE POLICY admin_manage_poll_votes ON poll_votes FOR ALL
TO authenticated
USING (auth.role() = 'admin');