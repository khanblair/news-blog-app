Changelog for Right Media Website
All notable changes to the Right Media newspaper and blog website will be documented in this file. The project is built using Next.js, Supabase, Tailwind CSS, React, Vercel, with PWA functionality and reCAPTCHA integration, targeting Mountains of the Moon University (MMU) and broader news audiences.
[Unreleased]
Phase 1: Project Setup and Foundation

Setup Next.js Project
Initialize Next.js 14+ project with TypeScript (npx create-next-app@latest right-media --typescript).
Configure Tailwind CSS for styling with navy blue (#001F54) and maroon (#800000) color scheme.
Set up Framer Motion for animations and micro-interactions.
Add ESLint and Prettier for code consistency.


Configure Supabase
Create Supabase project and initialize PostgreSQL database.
Apply database schema (from schema.sql) for tables: users, articles, comments, reactions, notifications, chat_messages, suggestions, events, bookmarks, polls, poll_votes.
Set up Supabase Auth for user management (email, social login).
Configure Row-Level Security (RLS) policies for role-based access.
Initialize Supabase Storage for article images and videos.


Vercel Setup
Connect project to Vercel for deployment (vercel init).
Set environment variables for Supabase (URL, API key) and reCAPTCHA (site key, secret key).
Enable Vercel Analytics for tracking page views and engagement.


PWA Configuration
Install next-pwa and configure service worker for offline access.
Create manifest.json with app details (name: "Right Media", colors: navy/maroon, icons).
Test PWA installability and offline functionality.


reCAPTCHA Integration
Add Google reCAPTCHA v3 to project dependencies.
Create Supabase Edge Function to verify reCAPTCHA tokens for sign-up and commenting.



Phase 2: Core UI Components and Layout

Typography and Styling
Configure Inter (body) and Lora (headlines) fonts via Tailwind CSS.
Implement dark/light mode toggle using Tailwind’s dark: variant.
Define global styles for buttons, cards, and typography in globals.css.


Top Navbar (Sticky)
Build reusable Navbar component with logo, menu (Home, University, Regional, National, World, Sports, Jokes & Fun, About), search icon, and user/login button.
Implement responsive mobile menu (hamburger toggle).
Add smooth scroll animations for menu navigation using Framer Motion.


Hero Section
Create Hero component with a sliding carousel for top 3 articles (image backgrounds, titles, CTAs).
Fetch featured articles from Supabase (articles table, status = 'published').
Add parallax scrolling effect for image backgrounds.


Footer
Develop Footer component with quick links (About, Contact, Terms, Privacy, Careers), social icons (X), newsletter CTA, and contact email.
Add optional language switcher (English, Runyoro, Swahili).


Reusable Components
Build ArticleCard for article previews (image, title, summary, author, date).
Create ReporterCard for featured reporters (avatar, bio, latest articles).
Develop CommentThread for threaded comments with reply functionality.
Design EventCard for event calendar entries (title, date, location, category).



Phase 3: Content and Engagement Features

Category Grid
Create CategoryGrid component to display latest articles by category (University, Regional, National, World, Sports, Jokes & Fun).
Fetch articles from Supabase with category filters (SELECT * FROM articles WHERE status = 'published').
Implement lazy loading for images using Next.js Image component.


Trending Section
Build TrendingTicker component for horizontally scrollable breaking news.
Use Supabase Realtime to update ticker with new articles or events.


Featured Reporters
Display ReporterCard components for users with role = 'reporter'.
Link to reporter profiles and their articles.


Video Highlights
Create VideoPlayer component for embedded clips stored in Supabase Storage.
Implement lazy loading and responsive video sizing.


Newsletter Signup
Build NewsletterForm component with email input and subscribe button.
Store subscribers in Supabase (users table or separate table).


Social Sharing and Engagement
Add ShareButton and ReactionButton components for liking, reacting (Insightful, Funny, Support), and sharing (X, WhatsApp, email).
Implement quoting functionality in CommentThread for article excerpts.
Store reactions in reactions table and comments in comments table.



Phase 4: Interactive and Community Features

Event Calendar
Develop EventCalendar component to display MMU and local events from events table.
Add functionality to export events to Google Calendar or iCal.
Allow logged-in users to set reminders via push notifications.


Chat Room
Build ChatRoom component with real-time messaging using Supabase Realtime (chat_messages table).
Support multiple rooms (e.g., "MMU Events," "Sports Talk").
Add admin moderation controls (delete messages, ban users).


Suggestion Box
Create SuggestionForm component for anonymous or logged-in submissions.
Store submissions in suggestions table and notify admins via notifications table.


Polls and Surveys
Develop Poll component to display questions and options from polls table.
Store user votes in poll_votes table and update results in real-time.


Bookmarks
Implement BookmarkButton component to save articles to bookmarks table.
Create UserBookmarks page to display saved articles.



Phase 5: User Management and Authentication

User Registration
Build SignUpForm component with fields for email, password, username, is_student (boolean), and course (required if is_student = true).
Integrate reCAPTCHA v3 for bot protection.
Sync user data with Supabase Auth and users table.


User Profiles
Create UserProfile page for viewing/editing username, bio, and profile picture.
Display bookmarked articles and followed reporters/categories.


Role-Based Access
Implement admin dashboard for managing articles (articles table), comments (comments table), and users (users table).
Allow reporters to submit articles via ArticleForm component (save to articles with status = 'pending').
Restrict anonymous users to read-only access (no commenting, liking, or chatting).


Notifications
Build NotificationCenter component for admins and reporters to view notifications (notifications table).
Trigger notifications for article submissions, status changes, and reported comments using Supabase functions.



Phase 6: Admin and CMS Features

Admin Dashboard
Create AdminDashboard component with tabs for:
Article management (approve, reject, edit articles).
Comment moderation (approve, reject, delete comments).
User management (ban, suspend, promote to reporter).
Suggestion review (suggestions table).
Analytics (views, reactions, engagement via Supabase or Vercel Analytics).


Secure with RLS policies (auth.role() = 'admin').


Content Management
Implement ArticleEditor component for admins/reporters to create/edit articles with rich text and multimedia support.
Support draft saving and preview functionality.


Advertisement Management
Create AdSlot component for banner/sidebar ads.
Store ad metadata in Supabase (e.g., separate ads table) for dynamic placement.



Phase 7: Performance and SEO Optimization

Performance
Optimize images with Next.js Image component and Supabase Storage.
Implement lazy loading for articles, videos, and comments.
Use Vercel edge caching for static pages (e.g., category pages with getStaticProps).


SEO
Add dynamic meta tags (title, description, keywords) for articles using Next.js Head.
Generate sitemap.xml and robots.txt for search engine crawling.
Use server-side rendering (getServerSideProps) for article pages.


Accessibility
Ensure semantic HTML (e.g., <article>, <nav>, <section>).
Add ARIA labels for screen readers.
Support keyboard navigation and high-contrast modes.



Phase 8: Testing and Deployment

Testing
Write unit tests for components (Navbar, ArticleCard, etc.) using Jest and React Testing Library.
Test Supabase queries and RLS policies with Postman or Supabase CLI.
Verify PWA functionality (offline mode, push notifications) on mobile and desktop.
Test reCAPTCHA integration for sign-up and commenting.


Deployment
Deploy to Vercel with vercel --prod.
Set up preview deployments for testing new features (vercel).
Monitor performance and errors with Vercel Analytics and Supabase logs.


Multi-Language Support
Implement language switcher for English, Runyoro, and Swahili.
Store translated article content in Supabase (e.g., JSONB column or separate table).



Phase 9: Post-Launch Enhancements

Analytics Dashboard
Enhance admin dashboard with detailed analytics (e.g., most-read articles, user engagement).
Use Supabase pg_stat_statements or Vercel Analytics for data.


User Feedback
Add rating system for articles (1-5 stars) stored in Supabase.
Collect user feedback via suggestion box and display responses.


Push Notifications
Enable opt-in push notifications for breaking news and events via PWA.
Use Supabase Realtime to trigger notifications on new articles/events.


Integration with MMU Systems
Sync event calendar with MMU’s academic schedule (manual import or API if available).
Add campus alerts section for urgent updates.



[0.1.0] - YYYY-MM-DD (Planned Initial Release)

Added:
Full project setup (Next.js, Supabase, Tailwind, Vercel).
Core UI components (Navbar, Hero, Footer, ArticleCard, etc.).
Authentication with Supabase Auth and reCAPTCHA.
Article browsing, commenting, liking, and sharing.
Admin dashboard for content and user management.
PWA functionality for offline access and push notifications.


Fixed:
N/A (initial release).


Changed:
N/A (initial release).



Notes

Follow semantic versioning (MAJOR.MINOR.PATCH).
Update this changelog with each release or major feature addition.
Use Vercel’s preview deployments to test features before merging.
Regularly back up Supabase database and monitor RLS policies for security.
