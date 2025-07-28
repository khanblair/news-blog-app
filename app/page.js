import Navbar from '@/components/navbar';
import Hero from '@/components/hero';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Temporary content to show the layout is working */}
      <section className="py-16 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-headline font-bold text-gray-900 dark:text-white mb-4">
              Welcome to Right Media
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
              Your trusted source for Mountains of the Moon University news, regional coverage, 
              sports updates, and community stories. Stay informed with authoritative journalism 
              and cutting-edge digital experiences.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
