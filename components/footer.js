'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import {
  Facebook,
  Twitter,
  Instagram,
  Youtube,
  Mail,
  Phone,
  MapPin,
  ArrowUp,
  BookOpen,
  Users,
  Calendar,
  TrendingUp,
  Heart,
  Send
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useTheme } from '@/lib/theme';

export default function Footer() {
  const [email, setEmail] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');
  const { theme } = useTheme();

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/newsletter', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      });

      const data = await response.json();

      if (data.success) {
        setIsSubscribed(true);
        setMessage('Thank you for subscribing!');
        setEmail('');
        setTimeout(() => {
          setIsSubscribed(false);
          setMessage('');
        }, 5000);
      } else {
        setMessage(data.error || 'Failed to subscribe');
        setTimeout(() => setMessage(''), 3000);
      }
    } catch (error) {
      setMessage('Failed to subscribe. Please try again.');
      setTimeout(() => setMessage(''), 3000);
    } finally {
      setIsLoading(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const footerSections = [
    {
      title: 'Navigation',
      links: [
        { name: 'Home', href: '/' },
        { name: 'Latest News', href: '/articles' },
        { name: 'University', href: '/university' },
        { name: 'Regional', href: '/regional' },
        { name: 'Sports', href: '/sports' },
        { name: 'About Us', href: '/about' }
      ]
    },
    {
      title: 'Categories',
      links: [
        { name: 'University News', href: '/university' },
        { name: 'Regional News', href: '/regional' },
        { name: 'National News', href: '/national' },
        { name: 'World News', href: '/world' },
        { name: 'Sports', href: '/sports' },
        { name: 'Entertainment', href: '/jokes' }
      ]
    },
    {
      title: 'Community',
      links: [
        { name: 'Student Portal', href: '/auth/register' },
        { name: 'Reporter Dashboard', href: '/reporter' },
        { name: 'Admin Panel', href: '/admin' },
        { name: 'User Profile', href: '/profile' },
        { name: 'About Us', href: '/about' },
        { name: 'Contact', href: '/contact' }
      ]
    },
    {
      title: 'Resources',
      links: [
        { name: 'Privacy Policy', href: '/privacy' },
        { name: 'Terms of Service', href: '/terms' },
        { name: 'Editorial Guidelines', href: '/guidelines' },
        { name: 'Help Center', href: '/help' },
        { name: 'Site Map', href: '/sitemap' },
        { name: 'RSS Feed', href: '/api/rss' }
      ]
    }
  ];

  const socialLinks = [
    { icon: Facebook, href: 'https://facebook.com/rightmedia', name: 'Facebook', color: 'hover:text-navy-blue-600 dark:hover:text-navy-blue-300' },
    { icon: Twitter, href: 'https://twitter.com/rightmedia', name: 'Twitter', color: 'hover:text-sky-500' },
    { icon: Instagram, href: 'https://instagram.com/rightmedia', name: 'Instagram', color: 'hover:text-pink-500' },
    { icon: Youtube, href: 'https://youtube.com/@rightmedia', name: 'YouTube', color: 'hover:text-red-500' }
  ];

  const stats = [
    { icon: Users, label: 'Active Users', value: '10K+' },
    { icon: BookOpen, label: 'Articles Published', value: '500+' },
    { icon: Calendar, label: 'Events Covered', value: '150+' },
    { icon: TrendingUp, label: 'Monthly Views', value: '25K+' }
  ];

  return (
    <footer className="relative bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800 text-gray-900 dark:text-white overflow-hidden transition-colors duration-300">
      {/* Background Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(0,31,84,0.05),transparent_50%)] dark:bg-[radial-gradient(circle_at_50%_50%,rgba(0,31,84,0.2),transparent_50%)]" />
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-navy-blue/30 dark:via-navy-blue/50 to-transparent" />
      
      {/* Main Footer Content */}
      <div className="relative z-10">
        {/* Newsletter Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="border-b border-gray-200 dark:border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold mb-4 bg-gradient-to-r from-gray-900 to-navy-blue dark:from-white dark:to-navy-blue-200 bg-clip-text text-transparent">
                  Stay Updated with Right Media
                </h3>
                <p className="text-gray-600 dark:text-gray-300 text-lg">
                  Get the latest news from MMU and Fort Portal region delivered to your inbox.
                </p>
              </div>
              
              <div className="space-y-4">
                <form onSubmit={handleSubscribe} className="flex flex-col sm:flex-row gap-3">
                  <div className="relative flex-1">
                    <Input
                      type="email"
                      placeholder="Enter your email address..."
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="bg-white/60 dark:bg-white/10 backdrop-blur-md border-gray-300 dark:border-white/20 text-gray-900 dark:text-white placeholder:text-gray-500 dark:placeholder:text-gray-300 focus:border-navy-blue-400 focus:ring-navy-blue-400/20 h-12"
                      required
                    />
                    <Mail className="absolute right-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500 dark:text-gray-400" />
                  </div>
                  <Button
                    type="submit"
                    disabled={isLoading}
                    className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 hover:from-navy-blue-700 hover:to-maroon-700 text-white font-semibold h-12 px-6 transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                  >
                    {isLoading ? (
                      <>
                        <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Subscribing...
                      </>
                    ) : isSubscribed ? (
                      <>
                        <Heart className="w-4 h-4 mr-2 text-red-400" />
                        Subscribed!
                      </>
                    ) : (
                      <>
                        <Send className="w-4 h-4 mr-2" />
                        Subscribe
                      </>
                    )}
                  </Button>
                </form>
                
                {/* Message Display */}
                {message && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    className={`text-sm p-3 rounded-lg ${
                      isSubscribed 
                        ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-200 border border-green-200 dark:border-green-800' 
                        : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
                    }`}
                  >
                    {message}
                  </motion.div>
                )}
                
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  Join 2,500+ readers. No spam, unsubscribe anytime.
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Stats Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="border-b border-gray-200 dark:border-white/10"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="text-center group"
                >
                  <div className="relative inline-flex items-center justify-center w-16 h-16 mb-3 mx-auto">
                    <div className="absolute inset-0 bg-gradient-to-r from-navy-blue-500/20 to-maroon-500/20 rounded-full blur-xl group-hover:blur-2xl transition-all duration-300" />
                    <div className="relative bg-gray-100/80 dark:bg-white/10 backdrop-blur-sm rounded-full p-3 border border-gray-200 dark:border-white/20 group-hover:border-gray-300 dark:group-hover:border-white/40 transition-all duration-300">
                      <stat.icon className="w-8 h-8 text-navy-blue-600 dark:text-navy-blue-400 group-hover:text-navy-blue-700 dark:group-hover:text-navy-blue-300 transition-colors duration-300" />
                    </div>
                  </div>
                  <div className="text-2xl font-bold text-gray-900 dark:text-white mb-1">{stat.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Links Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
            {/* Brand Section */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              viewport={{ once: true }}
              className="lg:col-span-1"
            >
              <Link href="/" className="inline-block mb-6">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-navy-blue-500 to-maroon-600 rounded-lg blur-lg opacity-50" />
                    <div className="relative bg-gradient-to-r from-navy-blue-600 to-maroon-600 p-2 rounded-lg">
                      <BookOpen className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div>
                    <div className="text-xl font-bold bg-gradient-to-r from-gray-900 to-navy-blue dark:from-white dark:to-navy-blue-200 bg-clip-text text-transparent">
                      Right Media
                    </div>
                    <div className="text-xs text-gray-500 dark:text-gray-400">MMU News Hub</div>
                  </div>
                </div>
              </Link>
              
              <p className="text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
                Your trusted source for campus news, regional updates, and community stories from Mountains of the Moon University and Fort Portal.
              </p>
              
              <div className="space-y-2 text-sm text-gray-500 dark:text-gray-400">
                <div className="flex items-center space-x-2">
                  <MapPin className="w-4 h-4 text-navy-blue-600 dark:text-navy-blue-400" />
                  <span>Fort Portal, Uganda</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Mail className="w-4 h-4 text-navy-blue-600 dark:text-navy-blue-400" />
                  <span>news@rightmedia.co.ug</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Phone className="w-4 h-4 text-navy-blue-600 dark:text-navy-blue-400" />
                  <span>+256 700 123 456</span>
                </div>
              </div>
            </motion.div>

            {/* Footer Links */}
            {footerSections.map((section, sectionIndex) => (
              <motion.div
                key={section.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: (sectionIndex + 1) * 0.1 }}
                viewport={{ once: true }}
                className="lg:col-span-1"
              >
                <h4 className="text-lg font-semibold mb-4 text-gray-900 dark:text-white">{section.title}</h4>
                <ul className="space-y-3">
                  {section.links.map((link) => (
                    <li key={link.name}>
                      <Link
                        href={link.href}
                        className="text-gray-600 dark:text-gray-400 hover:text-navy-blue dark:hover:text-white transition-colors duration-200 text-sm hover:translate-x-1 transform inline-block"
                      >
                        {link.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-200 dark:border-white/10">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                © 2025 Right Media. All rights reserved. | Mountains of the Moon University
              </div>
              
              <div className="flex items-center space-x-6">
                {socialLinks.map((social) => (
                  <motion.a
                    key={social.name}
                    href={social.href}
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`text-gray-500 dark:text-gray-400 ${social.color} transition-all duration-200 p-2 rounded-full bg-gray-100 dark:bg-white/5 backdrop-blur-sm hover:bg-gray-200 dark:hover:bg-white/10`}
                    aria-label={social.name}
                  >
                    <social.icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll to Top Button */}
      <motion.button
        onClick={scrollToTop}
        initial={{ opacity: 0, scale: 0 }}
        whileInView={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1, y: -2 }}
        whileTap={{ scale: 0.9 }}
        viewport={{ once: true }}
        className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-navy-blue-600 to-maroon-600 text-white p-3 rounded-full shadow-lg backdrop-blur-sm border border-white/20 hover:shadow-xl transition-all duration-300"
        aria-label="Scroll to top"
      >
        <ArrowUp className="w-5 h-5" />
      </motion.button>
    </footer>
  );
}
