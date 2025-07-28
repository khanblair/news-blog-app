# Right Media - MMU News & Regional Coverage

A cutting-edge, responsive newspaper and blog website built for Mountains of the Moon University (MMU) with comprehensive news coverage including regional, national, world, sports, and entertainment content.

![Right Media](https://img.shields.io/badge/Next.js-14-black)
![React](https://img.shields.io/badge/React-18-blue)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.4-blue)
![Supabase](https://img.shields.io/badge/Supabase-2.39-green)

## 🎯 Key Features

- **Modern Tech Stack**: Next.js 14, React 18, Tailwind CSS, Supabase
- **Responsive Design**: Mobile-first approach (320px to 1440px+)
- **Dark/Light Mode**: Seamless theme switching with system preference detection
- **Progressive Web App**: Offline functionality and push notifications
- **Real-time Updates**: Live chat rooms, breaking news ticker, notifications
- **Role-Based Access**: Admin, Reporter, and User roles with specific permissions
- **SEO Optimized**: Dynamic meta tags, sitemap generation, structured data
- **Performance First**: Image optimization, lazy loading, edge caching

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Supabase account
- Google reCAPTCHA v3 keys (optional)

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/khanblair/news-blog-app.git
   cd news-blog-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your Supabase credentials:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
   SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
   ```

4. **Set up the database**
   - Create a new Supabase project
   - Run the SQL from `database-schema.sql` in the Supabase SQL editor
   - Enable Row-Level Security on all tables

5. **Start the development server**
   ```bash
   npm run dev
   ```

6. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📊 Database Schema

The application uses a comprehensive PostgreSQL schema with the following main tables:

- **users**: User accounts with role-based access (admin, reporter, user)
- **articles**: News articles with categories and publishing workflow
- **comments**: Threaded comments with moderation
- **reactions**: User reactions (like, insightful, funny, support)
- **notifications**: System notifications for users
- **chat_messages**: Real-time chat functionality
- **events**: Event calendar for MMU and regional events
- **bookmarks**: User bookmarking system
- **polls**: Interactive polls with voting
- **suggestions**: User feedback and story suggestions

## 🎨 Design System

### Brand Colors
- **Navy Blue**: `#001F54` - Primary brand color for trust and authority
- **Maroon**: `#800000` - Secondary color for emphasis and CTAs
- **Neutral Grays**: Various shades for backgrounds and text

### Typography
- **Headlines**: Lora serif font for editorial authority
- **Body Text**: Inter sans-serif for readability
- **Responsive**: Fluid typography scaling across devices

## 🔐 User Roles & Permissions

### Anonymous Users
- Browse published articles
- View events calendar
- Submit anonymous suggestions

### Registered Users
- All anonymous permissions plus:
- Comment on articles
- Like and react to content
- Bookmark articles
- Participate in chat rooms
- Vote in polls
- Personal profile management

### Reporters
- All user permissions plus:
- Submit articles for review
- Access article analytics
- Receive publication notifications

### Administrators
- All permissions plus:
- Approve/reject articles
- Moderate comments and chat
- Manage user accounts
- View comprehensive analytics
- Manage events and polls

## 📱 Progressive Web App Features

- **Offline Reading**: Cached articles for offline access
- **Push Notifications**: Breaking news and event alerts
- **Installable**: Add to home screen on mobile devices
- **Background Sync**: Queue actions when offline
- **App-like Experience**: Full-screen mode with native feel

## 🚢 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add environment variables in Vercel dashboard
3. Deploy automatically on every push to main branch

### Manual Deployment
```bash
npm run build
npm start
```

## 📝 Development Roadmap

### Phase 1: Foundation ✅
- [x] Project setup and core infrastructure
- [x] Authentication and user management
- [x] Basic UI components and navigation
- [x] Database schema and Supabase integration

### Phase 2: Content Features 🚧
- [ ] Article creation and management system
- [ ] Comment system with threading
- [ ] File upload and media management
- [ ] Search functionality
- [ ] Category and tag management

### Phase 3: Engagement Features 📋
- [ ] Real-time chat rooms
- [ ] Event calendar with RSVP
- [ ] Newsletter subscription system
- [ ] Social sharing integration
- [ ] User bookmarking and favorites

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

Built with ❤️ for the MMU community and beyond.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
