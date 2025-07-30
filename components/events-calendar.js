'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar,
  MapPin,
  Clock,
  Users,
  ChevronLeft,
  ChevronRight,
  Plus,
  Filter,
  Grid,
  List,
  ExternalLink,
  Bookmark,
  Share2
} from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { formatRelativeTime } from '@/lib/utils';

const eventCategories = [
  { key: 'all', name: 'All Events', icon: '📅', color: 'from-gray-500 to-gray-600' },
  { key: 'university', name: 'University', icon: '🎓', color: 'from-navy-blue-500 to-navy-blue-600' },
  { key: 'regional', name: 'Regional', icon: '🏘️', color: 'from-maroon-500 to-maroon-600' },
  { key: 'sports', name: 'Sports', icon: '⚽', color: 'from-navy-blue-400 to-maroon-500' },
  { key: 'other', name: 'Community', icon: '🤝', color: 'from-maroon-600 to-navy-blue-600' }
];

// Mock events data - replace with actual API
const mockEvents = [
  {
    id: 1,
    title: 'Annual Tech Summit 2025',
    description: 'Join industry leaders for cutting-edge technology discussions and networking opportunities.',
    event_date: '2025-08-15T09:00:00Z',
    location: 'MMU Cyberjaya Campus, Block A',
    category: 'university',
    attendees: 250,
    featured: true
  },
  {
    id: 2,
    title: 'Regional Football Championship',
    description: 'Exciting football matches between regional universities.',
    event_date: '2025-08-10T15:00:00Z',
    location: 'MMU Sports Complex',
    category: 'sports',
    attendees: 500,
    featured: false
  },
  {
    id: 3,
    title: 'Community Clean-Up Drive',
    description: 'Join us in making our community cleaner and greener.',
    event_date: '2025-08-08T08:00:00Z',
    location: 'Cyberjaya Lake Gardens',
    category: 'other',
    attendees: 100,
    featured: false
  },
  {
    id: 4,
    title: 'Business Innovation Workshop',
    description: 'Learn about startup culture and innovation strategies.',
    event_date: '2025-08-12T14:00:00Z',
    location: 'MMU Innovation Hub',
    category: 'university',
    attendees: 80,
    featured: true
  },
  {
    id: 5,
    title: 'Cultural Heritage Festival',
    description: 'Celebrate diverse cultures with food, music, and performances.',
    event_date: '2025-08-20T18:00:00Z',
    location: 'Cyberjaya Convention Center',
    category: 'regional',
    attendees: 300,
    featured: false
  },
  {
    id: 6,
    title: 'Basketball Tournament',
    description: 'Inter-university basketball competition with exciting prizes.',
    event_date: '2025-08-18T16:00:00Z',
    location: 'MMU Sports Hall',
    category: 'sports',
    attendees: 200,
    featured: false
  }
];

export default function EventsCalendar() {
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'list'
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    filterEvents();
  }, [events, selectedCategory]);

  const fetchEvents = async () => {
    try {
      // Simulate API call - replace with actual endpoint
      setTimeout(() => {
        setEvents(mockEvents);
        setLoading(false);
      }, 1000);
    } catch (error) {
      console.error('Failed to fetch events:', error);
      setLoading(false);
    }
  };

  const filterEvents = () => {
    if (selectedCategory === 'all') {
      setFilteredEvents(events);
    } else {
      setFilteredEvents(events.filter(event => event.category === selectedCategory));
    }
  };

  const getEventStatus = (eventDate) => {
    const now = new Date();
    const event = new Date(eventDate);
    const diffMs = event - now;
    const diffDays = Math.ceil(diffMs / (1000 * 60 * 60 * 24));

    if (diffDays < 0) return { status: 'past', text: 'Ended', color: 'text-gray-500' };
    if (diffDays === 0) return { status: 'today', text: 'Today', color: 'text-red-600' };
    if (diffDays === 1) return { status: 'tomorrow', text: 'Tomorrow', color: 'text-orange-600' };
    if (diffDays <= 7) return { status: 'this-week', text: `In ${diffDays} days`, color: 'text-blue-600' };
    return { status: 'upcoming', text: `In ${diffDays} days`, color: 'text-green-600' };
  };

  const getCategoryInfo = (categoryKey) => {
    return eventCategories.find(cat => cat.key === categoryKey) || eventCategories[0];
  };

  return (
    <section className="py-16 bg-gradient-to-br from-navy-blue-50 via-white to-maroon-50 dark:from-navy-blue-900/20 dark:via-gray-900 dark:to-maroon-900/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-20 left-20 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 right-20 w-64 h-64 bg-purple-400/10 rounded-full blur-3xl animate-pulse" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Calendar className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              Upcoming Events
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Events & <span className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 bg-clip-text text-transparent">Calendar</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Discover exciting events happening in and around our campus community
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="flex flex-wrap items-center justify-between gap-4 mb-8"
        >
          {/* Category Filters */}
          <div className="flex flex-wrap items-center gap-2">
            {eventCategories.map((category) => (
              <button
                key={category.key}
                onClick={() => setSelectedCategory(category.key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category.key
                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/25'
                    : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700 border border-gray-200 dark:border-gray-600'
                }`}
              >
                <span className="mr-2">{category.icon}</span>
                {category.name}
              </button>
            ))}
          </div>

          {/* View Toggle */}
          <div className="flex items-center space-x-2">
            <div className="bg-white dark:bg-gray-800 rounded-lg p-1 border border-gray-200 dark:border-gray-600">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'grid' 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                <Grid className="w-4 h-4" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 rounded-md transition-colors ${
                  viewMode === 'list' 
                    ? 'bg-indigo-600 text-white' 
                    : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100'
                }`}
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </motion.div>

        {/* Events Display */}
        <AnimatePresence mode="wait">
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="animate-pulse">
                  <div className="bg-gray-200 dark:bg-gray-700 h-64 rounded-2xl mb-4" />
                  <div className="space-y-2">
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4" />
                    <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4" />
                    <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2" />
                  </div>
                </div>
              ))}
            </div>
          ) : viewMode === 'grid' ? (
            <motion.div
              key="grid"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
            >
              {filteredEvents.map((event, index) => {
                const categoryInfo = getCategoryInfo(event.category);
                const eventStatus = getEventStatus(event.event_date);
                
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className={`bg-white dark:bg-gray-800 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl dark:shadow-gray-900/50 transition-all duration-500 group-hover:-translate-y-2 border ${
                      event.featured ? 'border-indigo-200 dark:border-indigo-700' : 'border-gray-100 dark:border-gray-700'
                    }`}>
                      {/* Header */}
                      <div className={`p-6 bg-gradient-to-r ${categoryInfo.color} text-white relative overflow-hidden`}>
                        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-8 -mt-8" />
                        <div className="relative">
                          <div className="flex items-center justify-between mb-4">
                            <span className="text-2xl">{categoryInfo.icon}</span>
                            {event.featured && (
                              <div className="bg-white/20 backdrop-blur-sm px-2 py-1 rounded-full">
                                <span className="text-xs font-semibold">Featured</span>
                              </div>
                            )}
                          </div>
                          
                          <div className="space-y-2">
                            <div className="flex items-center space-x-2 text-sm">
                              <Calendar className="w-4 h-4" />
                              <span>
                                {new Date(event.event_date).toLocaleDateString('en-US', {
                                  weekday: 'short',
                                  month: 'short',
                                  day: 'numeric'
                                })}
                              </span>
                            </div>
                            
                            <div className="flex items-center space-x-2 text-sm">
                              <Clock className="w-4 h-4" />
                              <span>
                                {new Date(event.event_date).toLocaleTimeString('en-US', {
                                  hour: '2-digit',
                                  minute: '2-digit'
                                })}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Content */}
                      <div className="p-6">
                        <div className="flex items-center justify-between mb-3">
                          <span className={`text-sm font-semibold ${eventStatus.color}`}>
                            {eventStatus.text}
                          </span>
                          <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400">
                            <Users className="w-4 h-4" />
                            <span>{event.attendees}</span>
                          </div>
                        </div>

                        <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3 line-clamp-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                          {event.title}
                        </h3>

                        <p className="text-gray-600 dark:text-gray-300 text-sm line-clamp-3 mb-4">
                          {event.description}
                        </p>

                        <div className="flex items-center space-x-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                          <MapPin className="w-4 h-4 flex-shrink-0" />
                          <span className="line-clamp-1">{event.location}</span>
                        </div>

                        <div className="flex items-center justify-between">
                          <Button
                            size="sm"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white"
                          >
                            Learn More
                            <ExternalLink className="w-4 h-4 ml-2" />
                          </Button>

                          <div className="flex items-center space-x-2">
                            <button className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                              <Bookmark className="w-4 h-4" />
                            </button>
                            <button className="p-2 text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                              <Share2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="space-y-4"
            >
              {filteredEvents.map((event, index) => {
                const categoryInfo = getCategoryInfo(event.category);
                const eventStatus = getEventStatus(event.event_date);
                
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="group"
                  >
                    <div className={`bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 border ${
                      event.featured ? 'border-indigo-200 dark:border-indigo-700' : 'border-gray-100 dark:border-gray-700'
                    }`}>
                      <div className="flex items-start space-x-6">
                        {/* Date Badge */}
                        <div className={`bg-gradient-to-br ${categoryInfo.color} rounded-xl p-4 text-white text-center flex-shrink-0`}>
                          <div className="text-2xl font-bold">
                            {new Date(event.event_date).getDate()}
                          </div>
                          <div className="text-xs uppercase">
                            {new Date(event.event_date).toLocaleDateString('en-US', { month: 'short' })}
                          </div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-3">
                              <span className="text-lg">{categoryInfo.icon}</span>
                              <span className="text-sm font-medium text-gray-500 dark:text-gray-400 uppercase">
                                {event.category}
                              </span>
                              {event.featured && (
                                <span className="bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 px-2 py-1 rounded-full text-xs font-semibold">
                                  Featured
                                </span>
                              )}
                            </div>
                            <span className={`text-sm font-semibold ${eventStatus.color}`}>
                              {eventStatus.text}
                            </span>
                          </div>

                          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                            {event.title}
                          </h3>

                          <p className="text-gray-600 dark:text-gray-300 mb-4 line-clamp-2">
                            {event.description}
                          </p>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-4 text-sm text-gray-500 dark:text-gray-400">
                              <div className="flex items-center space-x-1">
                                <Clock className="w-4 h-4" />
                                <span>
                                  {new Date(event.event_date).toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                  })}
                                </span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <MapPin className="w-4 h-4" />
                                <span className="truncate max-w-48">{event.location}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <Users className="w-4 h-4" />
                                <span>{event.attendees}</span>
                              </div>
                            </div>

                            <Button
                              size="sm"
                              className="bg-indigo-600 hover:bg-indigo-700 text-white"
                            >
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* View More Button */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.5 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Button
            size="lg"
            variant="outline"
            className="border-indigo-200 dark:border-indigo-700 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/50 px-8 py-3 rounded-2xl"
          >
            View All Events
            <Calendar className="w-5 h-5 ml-2" />
          </Button>
        </motion.div>
      </div>
    </section>
  );
}
