'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Mail, 
  Send, 
  CheckCircle, 
  Users, 
  MessageSquare,
  Share2,
  Bell,
  Instagram,
  Twitter,
  Facebook,
  Linkedin,
  Youtube,
  MapPin,
  Phone,
  Clock,
  Lightbulb
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const socialLinks = [
  { name: 'Instagram', icon: Instagram, href: '#', color: 'from-maroon-500 to-navy-blue-500', followers: '2.1K' },
  { name: 'Twitter', icon: Twitter, href: '#', color: 'from-navy-blue-400 to-navy-blue-600', followers: '3.4K' },
  { name: 'Facebook', icon: Facebook, href: '#', color: 'from-navy-blue-600 to-navy-blue-800', followers: '4.2K' },
  { name: 'LinkedIn', icon: Linkedin, href: '#', color: 'from-navy-blue-700 to-maroon-600', followers: '1.8K' },
  { name: 'YouTube', icon: Youtube, href: '#', color: 'from-maroon-500 to-maroon-700', followers: '892' }
];

const contactInfo = [
  {
    icon: MapPin,
    title: 'Visit Us',
    info: 'MMU Cyberjaya Campus\nPersiaran Multimedia, 63100 Cyberjaya',
    color: 'from-navy-blue-500 to-navy-blue-600'
  },
  {
    icon: Phone,
    title: 'Call Us',
    info: '+60 3-8312 5688\ninfo@rightmedia.edu.my',
    color: 'from-maroon-500 to-maroon-600'
  },
  {
    icon: Clock,
    title: 'Office Hours',
    info: 'Monday - Friday: 9:00 AM - 5:00 PM\nWeekends: By appointment',
    color: 'from-navy-blue-600 to-maroon-600'
  }
];

const recentSuggestions = [
  {
    id: 1,
    content: 'More coverage on sustainability initiatives across campus',
    category: 'Environment',
    status: 'Under Review',
    upvotes: 23
  },
  {
    id: 2,
    content: 'Weekly sports highlights and upcoming match schedules',
    category: 'Sports',
    status: 'In Progress',
    upvotes: 18
  },
  {
    id: 3,
    content: 'Student entrepreneur spotlights and startup stories',
    category: 'Business',
    status: 'Completed',
    upvotes: 31
  }
];

export default function NewsletterEngagement() {
  const [email, setEmail] = useState('');
  const [isStudent, setIsStudent] = useState(true);
  const [course, setCourse] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [suggestion, setSuggestion] = useState('');
  const [suggestionSubmitted, setSuggestionSubmitted] = useState(false);

  const handleNewsletterSubmit = (e) => {
    e.preventDefault();
    if (!email) return;

    // Simulate API call
    setTimeout(() => {
      setIsSubscribed(true);
      setEmail('');
      setCourse('');
    }, 1000);
  };

  const handleSuggestionSubmit = (e) => {
    e.preventDefault();
    if (!suggestion.trim()) return;

    // Simulate API call
    setTimeout(() => {
      setSuggestionSubmitted(true);
      setSuggestion('');
    }, 1000);
  };

  return (
    <section className="py-16 bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-blue-900/20 dark:to-indigo-900/20 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-100/20 via-transparent to-indigo-100/20 dark:from-blue-800/10 dark:via-transparent dark:to-indigo-800/10 opacity-30" />
        <div className="absolute top-20 right-20 w-72 h-72 bg-blue-400/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-20 left-20 w-72 h-72 bg-indigo-400/10 rounded-full blur-3xl animate-pulse" />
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
            <Bell className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            <span className="text-sm font-semibold text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
              Stay Connected
            </span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Never Miss an <span className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 bg-clip-text text-transparent">Update</span>
          </h2>
          
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-3xl mx-auto">
            Subscribe to our newsletter and be part of our growing community
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Newsletter Signup */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-navy-blue-500/10 to-maroon-500/10 rounded-full -mr-8 -mt-8" />
              
              <div className="relative">
                <div className="flex items-center space-x-3 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-navy-blue-500 to-maroon-600 rounded-xl flex items-center justify-center">
                    <Mail className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white">Newsletter Signup</h3>
                    <p className="text-sm text-gray-500 dark:text-gray-400">Get the latest news delivered to your inbox</p>
                  </div>
                </div>

                {isSubscribed ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-8"
                  >
                    <div className="w-16 h-16 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle className="w-8 h-8 text-green-600 dark:text-green-400" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                      Welcome aboard! 🎉
                    </h4>
                    <p className="text-gray-600 dark:text-gray-300">
                      You'll receive our next newsletter soon.
                    </p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleNewsletterSubmit} className="space-y-4">
                    <div>
                      <Input
                        type="email"
                        placeholder="Enter your email address"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                        className="w-full"
                      />
                    </div>

                    {/* Student/Non-student toggle */}
                    <div className="flex items-center space-x-4">
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="userType"
                          checked={isStudent}
                          onChange={() => setIsStudent(true)}
                          className="text-indigo-600"
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Student</span>
                      </label>
                      <label className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="radio"
                          name="userType"
                          checked={!isStudent}
                          onChange={() => setIsStudent(false)}
                          className="text-indigo-600"
                        />
                        <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Non-student</span>
                      </label>
                    </div>

                    {/* Course field for students */}
                    {isStudent && (
                      <div>
                        <Input
                          type="text"
                          placeholder="Enter your course (e.g., Computer Science)"
                          value={course}
                          onChange={(e) => setCourse(e.target.value)}
                          required={isStudent}
                          className="w-full"
                        />
                      </div>
                    )}

                    <Button
                      type="submit"
                      className="w-full bg-gradient-to-r from-navy-blue-600 to-maroon-600 hover:from-navy-blue-700 hover:to-maroon-700 text-white py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                    >
                      Subscribe to Newsletter
                      <Send className="w-4 h-4 ml-2" />
                    </Button>
                  </form>
                )}

                {/* Newsletter stats */}
                <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-600">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">2.1K+</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Subscribers</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-purple-600 dark:text-purple-400">Weekly</div>
                      <div className="text-sm text-gray-500 dark:text-gray-400">Updates</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Social Media & Contact */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            {/* Social Media */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <Share2 className="w-5 h-5 text-blue-500" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Follow Us</h3>
              </div>

              <div className="space-y-3">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors group"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-10 h-10 bg-gradient-to-br ${social.color} rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform`}>
                        <social.icon className="w-5 h-5 text-white" />
                      </div>
                      <span className="font-medium text-gray-900 dark:text-white">{social.name}</span>
                    </div>
                    <span className="text-sm text-gray-500 dark:text-gray-400">{social.followers}</span>
                  </a>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-2 mb-6">
                <MessageSquare className="w-5 h-5 text-green-500" />
                <h3 className="text-lg font-bold text-gray-900 dark:text-white">Get in Touch</h3>
              </div>

              <div className="space-y-4">
                {contactInfo.map((contact, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <div className={`w-10 h-10 bg-gradient-to-br ${contact.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                      <contact.icon className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 dark:text-white mb-1">{contact.title}</div>
                      <div className="text-sm text-gray-600 dark:text-gray-300 whitespace-pre-line">
                        {contact.info}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Suggestion Box */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-8"
        >
          {/* Suggestion Form */}
          <div className="lg:col-span-2">
            <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-100 dark:border-gray-700">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-maroon-500 to-navy-blue-600 rounded-xl flex items-center justify-center">
                  <Lightbulb className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-gray-900 dark:text-white">Suggestion Box</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Help us improve by sharing your ideas</p>
                </div>
              </div>

              {suggestionSubmitted ? (
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="text-center py-8"
                >
                  <div className="w-16 h-16 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center mx-auto mb-4">
                    <CheckCircle className="w-8 h-8 text-yellow-600 dark:text-yellow-400" />
                  </div>
                  <h4 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                    Thank you for your suggestion! 💡
                  </h4>
                  <p className="text-gray-600 dark:text-gray-300">
                    We'll review it and get back to you soon.
                  </p>
                </motion.div>
              ) : (
                <form onSubmit={handleSuggestionSubmit} className="space-y-4">
                  <textarea
                    placeholder="Share your ideas, feedback, or suggestions for improving our news coverage..."
                    value={suggestion}
                    onChange={(e) => setSuggestion(e.target.value)}
                    required
                    rows={4}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-xl bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-500 dark:placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
                  />
                  
                  <Button
                    type="submit"
                    className="w-full bg-gradient-to-r from-maroon-500 to-navy-blue-600 hover:from-maroon-600 hover:to-navy-blue-700 text-white py-3 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300"
                  >
                    Submit Suggestion
                    <Send className="w-4 h-4 ml-2" />
                  </Button>
                </form>
              )}
            </div>
          </div>

          {/* Recent Suggestions */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl p-6 shadow-xl border border-gray-100 dark:border-gray-700">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-6">Recent Suggestions</h3>
            
            <div className="space-y-4">
              {recentSuggestions.map((item) => (
                <div key={item.id} className="p-4 bg-gray-50 dark:bg-gray-700 rounded-xl">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase">
                      {item.category}
                    </span>
                    <div className="flex items-center space-x-2">
                      <span className="text-xs text-gray-500 dark:text-gray-400">↑ {item.upvotes}</span>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        item.status === 'Completed' 
                          ? 'bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300'
                          : item.status === 'In Progress'
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-300'
                          : 'bg-yellow-100 dark:bg-yellow-900 text-yellow-700 dark:text-yellow-300'
                      }`}>
                        {item.status}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-gray-700 dark:text-gray-300 line-clamp-3">
                    {item.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
