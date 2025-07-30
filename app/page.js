import Navbar from '@/components/navbar';
import BreakingNewsMarquee from '@/components/breaking-news-marquee';
import EnhancedHero from '@/components/enhanced-hero';
import LatestNewsSlider from '@/components/latest-news-slider';
import InteractiveDashboard from '@/components/interactive-dashboard';
import EventsCalendar from '@/components/events-calendar';
import CommunitySection from '@/components/community-section';
import NewsletterEngagement from '@/components/newsletter-engagement';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <BreakingNewsMarquee />
      <EnhancedHero />
      <LatestNewsSlider />
      <InteractiveDashboard />
      <EventsCalendar />
      <CommunitySection />
      <NewsletterEngagement />
      <Footer />
    </main>
  );
}
