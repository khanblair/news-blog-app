-- Additional tables for Right Media functionality
-- Run these commands in your Supabase SQL editor

-- Newsletter subscriptions table
CREATE TABLE IF NOT EXISTS newsletter_subscriptions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    subscribed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    is_active BOOLEAN DEFAULT true,
    unsubscribed_at TIMESTAMP WITH TIME ZONE NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Contact messages table
CREATE TABLE IF NOT EXISTS contact_messages (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    email VARCHAR(255) NOT NULL,
    subject VARCHAR(500) NOT NULL,
    message TEXT NOT NULL,
    status VARCHAR(50) DEFAULT 'unread' CHECK (status IN ('unread', 'read', 'responded', 'archived')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Add indexes for better performance
CREATE INDEX IF NOT EXISTS idx_newsletter_email ON newsletter_subscriptions(email);
CREATE INDEX IF NOT EXISTS idx_newsletter_active ON newsletter_subscriptions(is_active);
CREATE INDEX IF NOT EXISTS idx_newsletter_created ON newsletter_subscriptions(created_at);

CREATE INDEX IF NOT EXISTS idx_contact_status ON contact_messages(status);
CREATE INDEX IF NOT EXISTS idx_contact_created ON contact_messages(created_at);
CREATE INDEX IF NOT EXISTS idx_contact_email ON contact_messages(email);

-- Enable Row Level Security
ALTER TABLE newsletter_subscriptions DISABLE ROW LEVEL SECURITY;
ALTER TABLE contact_messages DISABLE ROW LEVEL SECURITY;

-- RLS Policies for newsletter_subscriptions
-- Allow anyone to insert (subscribe)
CREATE POLICY "Anyone can subscribe to newsletter"
    ON newsletter_subscriptions FOR INSERT
    WITH CHECK (true);

-- Allow users to view their own subscription
CREATE POLICY "Users can view their own subscription"
    ON newsletter_subscriptions FOR SELECT
    USING (auth.email() = email);

-- Allow users to update their own subscription (unsubscribe)
CREATE POLICY "Users can update their own subscription"
    ON newsletter_subscriptions FOR UPDATE
    USING (auth.email() = email);

-- RLS Policies for contact_messages
-- Allow anyone to insert (send messages)
CREATE POLICY "Anyone can send contact messages"
    ON contact_messages FOR INSERT
    WITH CHECK (true);

-- Only admins can view contact messages
CREATE POLICY "Only admins can view contact messages"
    ON contact_messages FOR SELECT
    USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() 
            AND users.role = 'admin'
        )
    );

-- Only admins can update contact messages
CREATE POLICY "Only admins can update contact messages"
    ON contact_messages FOR UPDATE
    USING (
        EXISTS (
            SELECT 1 FROM users 
            WHERE users.id = auth.uid() 
            AND users.role = 'admin'
        )
    );

-- Create function to automatically update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add triggers for updated_at
CREATE TRIGGER update_newsletter_subscriptions_updated_at
    BEFORE UPDATE ON newsletter_subscriptions
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

CREATE TRIGGER update_contact_messages_updated_at
    BEFORE UPDATE ON contact_messages
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- Optional: Add some useful views for admin dashboard

-- Active newsletter subscribers view
CREATE OR REPLACE VIEW active_newsletter_subscribers AS
SELECT 
    id,
    email,
    subscribed_at,
    created_at
FROM newsletter_subscriptions 
WHERE is_active = true
ORDER BY created_at DESC;

-- Contact messages summary view
CREATE OR REPLACE VIEW contact_messages_summary AS
SELECT 
    id,
    name,
    email,
    subject,
    LEFT(message, 100) || CASE 
        WHEN LENGTH(message) > 100 THEN '...' 
        ELSE '' 
    END as message_preview,
    status,
    created_at
FROM contact_messages 
ORDER BY 
    CASE status 
        WHEN 'unread' THEN 1 
        WHEN 'read' THEN 2 
        WHEN 'responded' THEN 3 
        WHEN 'archived' THEN 4 
    END,
    created_at DESC;

-- Newsletter subscription stats
CREATE OR REPLACE VIEW newsletter_stats AS
SELECT 
    COUNT(*) as total_subscriptions,
    COUNT(CASE WHEN is_active = true THEN 1 END) as active_subscriptions,
    COUNT(CASE WHEN is_active = false THEN 1 END) as unsubscribed,
    COUNT(CASE WHEN created_at > NOW() - INTERVAL '30 days' THEN 1 END) as new_this_month,
    COUNT(CASE WHEN created_at > NOW() - INTERVAL '7 days' THEN 1 END) as new_this_week
FROM newsletter_subscriptions;
