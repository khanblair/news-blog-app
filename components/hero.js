'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { ChevronLeft, ChevronRight, Clock, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { formatRelativeTime, getCategoryColor } from '@/lib/utils';

// Mock data - replace with actual Supabase data
const featuredArticles = [
  {
    id: 1,
    title: 'MMU Launches New Engineering Faculty with State-of-the-Art Facilities',
    excerpt: 'Mountains of the Moon University unveils its cutting-edge engineering faculty building, equipped with modern laboratories and research centers.',
    image_url: 'https://images.unsplash.com/photo-1562774053-701939374585?w=1200&h=800&fit=crop',
    category: 'university',
    author: {
      name: 'Sarah Mbabazi',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    published_at: '2025-01-28T10:00:00Z',
    slug: 'mmu-launches-new-engineering-faculty'
  },
  {
    id: 2,
    title: 'Regional Development Summit Brings Together East African Universities',
    excerpt: 'Fort Portal hosts a groundbreaking summit focusing on sustainable development and cross-border academic collaboration.',
    image_url: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=1200&h=800&fit=crop',
    category: 'regional',
    author: {
      name: 'David Tumwesigye',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face'
    },
    published_at: '2025-01-27T14:30:00Z',
    slug: 'regional-development-summit-east-african-universities'
  },
  {
    id: 3,
    title: 'MMU Students Win National Innovation Challenge with Water Purification System',
    excerpt: 'Computer science and engineering students develop innovative solar-powered water purification technology.',
    image_url: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=1200&h=800&fit=crop',
    category: 'university',
    author: {
      name: 'Grace Atuhaire',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face'
    },
    published_at: '2025-01-26T09:15:00Z',
    slug: 'mmu-students-win-national-innovation-challenge'
  }
];

export default function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  useEffect(() => {
    if (!isAutoPlaying) return;

    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % featuredArticles.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % featuredArticles.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + featuredArticles.length) % featuredArticles.length);
  };

  const currentArticle = featuredArticles[currentSlide];

  return (
    <section className="relative h-[80vh] min-h-[600px] overflow-hidden bg-gray-900">
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.7 }}
          className="absolute inset-0"
        >
          {/* Background Image */}
          <div className="absolute inset-0">
            <Image
              src={currentArticle.image_url}
              alt={currentArticle.title}
              fill
              className="object-cover"
              priority
              onError={(e) => {
                e.target.src = '/placeholder-article.jpg';
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative h-full flex items-center">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
              <div className="max-w-3xl">
                <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.6 }}
                >
                  {/* Category Badge */}
                  <div className="mb-4">
                    <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${getCategoryColor(currentArticle.category)}`}>
                      {currentArticle.category.charAt(0).toUpperCase() + currentArticle.category.slice(1)}
                    </span>
                  </div>

                  {/* Title */}
                  <h1 className="text-4xl md:text-5xl lg:text-6xl font-headline font-bold text-white mb-6 leading-tight">
                    {currentArticle.title}
                  </h1>

                  {/* Excerpt */}
                  <p className="text-lg md:text-xl text-gray-200 mb-8 leading-relaxed">
                    {currentArticle.excerpt}
                  </p>

                  {/* Meta Info */}
                  <div className="flex items-center space-x-2 mb-4">
                    <div className="w-8 h-8 rounded-full bg-gray-600 overflow-hidden">
                      <Image
                        src={currentArticle.author.avatar}
                        alt={currentArticle.author.name}
                        width={32}
                        height={32}
                        className="object-cover"
                        onError={(e) => {
                          e.target.style.display = 'none';
                          e.target.parentElement.innerHTML = `<span class="w-8 h-8 rounded-full bg-gray-600 flex items-center justify-center text-white text-sm font-semibold">${currentArticle.author.name?.charAt(0)?.toUpperCase() || 'A'}</span>`;
                        }}
                      />
                    </div>
                    <span className="text-sm font-medium text-white">{currentArticle.author.name}</span>
                    <div className="flex items-center space-x-1 text-gray-300">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm">{formatRelativeTime(currentArticle.published_at)}</span>
                    </div>
                  </div>

                  {/* CTA Button */}
                  <Link href={`/article/${currentArticle.slug}`}>
                    <Button 
                      size="lg" 
                      className="bg-white text-navy-blue hover:bg-gray-100 font-semibold"
                    >
                      Read Full Story
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </Link>
                </motion.div>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex items-center space-x-4">
        {/* Slide Indicators */}
        <div className="flex space-x-2">
          {featuredArticles.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-200 ${
                index === currentSlide
                  ? 'bg-white scale-125'
                  : 'bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Arrow Controls */}
      <button
        onClick={prevSlide}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className="absolute left-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all duration-200 backdrop-blur-sm"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={nextSlide}
        onMouseEnter={() => setIsAutoPlaying(false)}
        onMouseLeave={() => setIsAutoPlaying(true)}
        className="absolute right-4 top-1/2 transform -translate-y-1/2 p-2 rounded-full bg-white/20 hover:bg-white/30 text-white transition-all duration-200 backdrop-blur-sm"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Auto-play indicator */}
      <div className="absolute top-4 right-4">
        <button
          onClick={() => setIsAutoPlaying(!isAutoPlaying)}
          className={`px-3 py-1 rounded-full text-xs font-medium transition-all duration-200 ${
            isAutoPlaying
              ? 'bg-green-500/20 text-green-300 border border-green-400/30'
              : 'bg-gray-500/20 text-gray-300 border border-gray-400/30'
          }`}
        >
          {isAutoPlaying ? '⏸️ Auto' : '▶️ Manual'}
        </button>
      </div>
    </section>
  );
}
