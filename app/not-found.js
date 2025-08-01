'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Home, Search } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="pt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center"
          >
            {/* 404 Illustration */}
            <div className="text-8xl mb-8">📰</div>
            
            <h1 className="text-6xl md:text-8xl font-headline font-bold text-navy-blue dark:text-white mb-4">
              404
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-semibold text-gray-900 dark:text-white mb-6">
              Article Not Found
            </h2>
            
            <p className="text-lg text-gray-600 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
              The article you're looking for might have been moved, deleted, or you entered the wrong URL.
            </p>
            
            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12">
              <Link href="/">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="flex items-center gap-2 px-6 py-3 bg-navy-blue text-white rounded-lg hover:bg-navy-blue/90 transition-colors"
                >
                  <Home className="w-5 h-5" />
                  Back to Home
                </motion.button>
              </Link>
              
              <button
                onClick={() => window.history.back()}
                className="flex items-center gap-2 px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
                Go Back
              </button>
            </div>
            
            {/* Search Suggestion */}
            <div className="bg-white dark:bg-gray-800 rounded-xl p-8 max-w-md mx-auto border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-3 mb-4">
                <Search className="w-6 h-6 text-navy-blue" />
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                  Search for Articles
                </h3>
              </div>
              <p className="text-gray-600 dark:text-gray-400 mb-4">
                Try searching for what you were looking for
              </p>
              <Link href="/#search">
                <button className="w-full px-4 py-2 bg-navy-blue/10 text-navy-blue rounded-lg hover:bg-navy-blue/20 transition-colors">
                  Search Articles
                </button>
              </Link>
            </div>
            
            {/* Popular Categories */}
            <div className="mt-12">
              <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-6">
                Browse by Category
              </h3>
              <div className="flex flex-wrap justify-center gap-3">
                {[
                  { name: 'University', href: '/university', icon: '🎓' },
                  { name: 'Regional', href: '/regional', icon: '🏘️' },
                  { name: 'National', href: '/national', icon: '🏛️' },
                  { name: 'World', href: '/world', icon: '🌍' },
                  { name: 'Sports', href: '/sports', icon: '⚽' },
                  { name: 'Jokes & Fun', href: '/jokes', icon: '😄' }
                ].map((category) => (
                  <Link key={category.name} href={category.href}>
                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                      className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg hover:shadow-md transition-all duration-200"
                    >
                      <span className="text-lg">{category.icon}</span>
                      <span className="text-gray-700 dark:text-gray-300">{category.name}</span>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </main>
      
      <Footer />
    </div>
  );
}
