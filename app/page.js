import Navbar from '@/components/navbar';
import Hero from '@/components/hero';
import FeaturedArticles from '@/components/featured-articles';
import Footer from '@/components/footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedArticles />
      <Footer />
    </main>
  );
}
