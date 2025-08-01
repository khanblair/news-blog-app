'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  HelpCircle, 
  ChevronDown, 
  Search, 
  MessageCircle, 
  Mail, 
  Phone,
  BookOpen,
  Users,
  Settings,
  Shield
} from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';
import { Input } from '@/components/ui/input';

export default function HelpPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');
  const [openFAQ, setOpenFAQ] = useState(null);

  const categories = [
    { id: 'all', name: 'All Topics', icon: BookOpen },
    { id: 'account', name: 'Account & Profile', icon: Users },
    { id: 'reading', name: 'Reading & Navigation', icon: BookOpen },
    { id: 'privacy', name: 'Privacy & Security', icon: Shield },
    { id: 'technical', name: 'Technical Issues', icon: Settings }
  ];

  const faqs = [
    {
      id: 1,
      category: 'account',
      question: 'How do I create an account?',
      answer: 'To create an account, click the "Sign Up" button in the top right corner of any page. Fill in your name, email address, and create a secure password. You\'ll receive a confirmation email to verify your account.'
    },
    {
      id: 2,
      category: 'account',
      question: 'I forgot my password. How can I reset it?',
      answer: 'Click on "Forgot Password" on the login page, enter your email address, and we\'ll send you a password reset link. Follow the instructions in the email to create a new password.'
    },
    {
      id: 3,
      category: 'account',
      question: 'How do I update my profile information?',
      answer: 'Go to your Profile page by clicking on your profile picture or name in the navigation bar. From there, you can edit your name, bio, profile picture, and other personal information.'
    },
    {
      id: 4,
      category: 'reading',
      question: 'How do I bookmark articles for later reading?',
      answer: 'When reading an article, click the bookmark icon (usually located near the article title or in the action bar). Bookmarked articles can be found in your Profile under the "Bookmarks" section.'
    },
    {
      id: 5,
      category: 'reading',
      question: 'Can I customize my news feed?',
      answer: 'Yes! You can follow specific categories, set preferences for article types, and customize your feed based on your interests. Visit your Profile settings to personalize your experience.'
    },
    {
      id: 6,
      category: 'reading',
      question: 'How do I comment on articles?',
      answer: 'Scroll to the bottom of any article to find the comments section. You must be logged in to leave comments. Type your comment and click "Post Comment" to share your thoughts.'
    },
    {
      id: 7,
      category: 'privacy',
      question: 'What information do you collect about me?',
      answer: 'We collect minimal information necessary to provide our services: your name, email, reading preferences, and usage data. For complete details, please read our Privacy Policy.'
    },
    {
      id: 8,
      category: 'privacy',
      question: 'How can I delete my account?',
      answer: 'To delete your account, go to Profile Settings and click "Delete Account" at the bottom of the page. This action is permanent and cannot be undone. You can also contact us for assistance.'
    },
    {
      id: 9,
      category: 'technical',
      question: 'The website is loading slowly. What should I do?',
      answer: 'Try refreshing the page, clearing your browser cache, or switching to a different browser. If problems persist, check your internet connection or contact our support team.'
    },
    {
      id: 10,
      category: 'technical',
      question: 'I\'m not receiving email notifications. Why?',
      answer: 'Check your spam/junk folder first. Ensure your email address is correct in your profile settings and that you\'ve enabled email notifications in your preferences.'
    },
    {
      id: 11,
      category: 'reading',
      question: 'How do I subscribe to the newsletter?',
      answer: 'You can subscribe to our newsletter using the subscription form in the footer of any page. Enter your email address and click "Subscribe" to receive our latest news updates.'
    },
    {
      id: 12,
      category: 'account',
      question: 'Can I change my email address?',
      answer: 'Yes, you can update your email address in your Profile settings. You\'ll need to verify the new email address before the change takes effect.'
    }
  ];

  const filteredFAQs = faqs.filter(faq => {
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    const matchesSearch = faq.question.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const contactOptions = [
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Get help via email',
      contact: 'support@rightmedia.com',
      action: 'mailto:support@rightmedia.com'
    },
    {
      icon: Phone,
      title: 'Phone Support',
      description: 'Mon-Fri 8AM-6PM EAT',
      contact: '+256 (0) 782 123 456',
      action: 'tel:+256782123456'
    },
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our team',
      contact: 'Available 24/7',
      action: '#'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      
      <main className="pt-16">
        {/* Hero Section */}
        <section className="bg-gradient-to-br from-navy-blue to-maroon text-white py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center"
            >
              <div className="flex items-center justify-center mb-6">
                <HelpCircle className="w-16 h-16 text-white/80" />
              </div>
              <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">
                Help Center
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto mb-8">
                Find answers to common questions and get the support you need.
              </p>
              
              {/* Search Bar */}
              <div className="max-w-2xl mx-auto">
                <div className="relative">
                  <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                  <Input
                    type="text"
                    placeholder="Search for help topics..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="w-full pl-12 pr-4 py-4 text-lg bg-white/10 backdrop-blur border-white/20 text-white placeholder-white/70 rounded-xl focus:ring-2 focus:ring-white/30"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Category Filters */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <div className="flex flex-wrap gap-4 justify-center">
                {categories.map((category) => (
                  <button
                    key={category.id}
                    onClick={() => setActiveCategory(category.id)}
                    className={`flex items-center space-x-2 px-6 py-3 rounded-xl font-medium transition-all duration-300 ${
                      activeCategory === category.id
                        ? 'bg-navy-blue-600 text-white shadow-lg'
                        : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700'
                    }`}
                  >
                    <category.icon className="w-5 h-5" />
                    <span>{category.name}</span>
                  </button>
                ))}
              </div>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-12">
              
              {/* FAQ Section */}
              <div className="lg:col-span-2">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6 }}
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                    Frequently Asked Questions
                  </h2>
                  
                  <div className="space-y-4">
                    {filteredFAQs.map((faq, index) => (
                      <motion.div
                        key={faq.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: index * 0.1 }}
                        className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden"
                      >
                        <button
                          onClick={() => setOpenFAQ(openFAQ === faq.id ? null : faq.id)}
                          className="w-full flex items-center justify-between p-6 text-left hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
                        >
                          <span className="text-lg font-semibold text-gray-900 dark:text-white">
                            {faq.question}
                          </span>
                          <ChevronDown 
                            className={`w-5 h-5 text-gray-500 transition-transform ${
                              openFAQ === faq.id ? 'rotate-180' : ''
                            }`}
                          />
                        </button>
                        
                        <AnimatePresence>
                          {openFAQ === faq.id && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="px-6 pb-6"
                            >
                              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                                {faq.answer}
                              </p>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </motion.div>
                    ))}
                  </div>

                  {filteredFAQs.length === 0 && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-12"
                    >
                      <HelpCircle className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
                      <p className="text-gray-500 dark:text-gray-400 text-lg">
                        No FAQs found matching your search.
                      </p>
                    </motion.div>
                  )}
                </motion.div>
              </div>

              {/* Contact Support */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.6, delay: 0.2 }}
                  className="sticky top-8"
                >
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                    Need More Help?
                  </h2>
                  
                  <div className="space-y-6">
                    {contactOptions.map((option, index) => (
                      <motion.a
                        key={option.title}
                        href={option.action}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 * index }}
                        className="block p-6 bg-white dark:bg-gray-800 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 group"
                      >
                        <div className="flex items-start space-x-4">
                          <div className="flex-shrink-0">
                            <div className="w-12 h-12 bg-gradient-to-br from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform">
                              <option.icon className="w-6 h-6 text-navy-blue-600 dark:text-navy-blue-400" />
                            </div>
                          </div>
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-1">
                              {option.title}
                            </h3>
                            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">
                              {option.description}
                            </p>
                            <p className="text-navy-blue-600 dark:text-navy-blue-400 font-medium">
                              {option.contact}
                            </p>
                          </div>
                        </div>
                      </motion.a>
                    ))}
                  </div>

                  {/* Quick Tips */}
                  <div className="mt-8 p-6 bg-gradient-to-br from-navy-blue-50 to-maroon-50 dark:from-navy-blue-900/20 dark:to-maroon-900/20 rounded-xl">
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
                      Quick Tips
                    </h3>
                    <ul className="space-y-2 text-sm text-gray-600 dark:text-gray-300">
                      <li>• Try refreshing the page if something isn't working</li>
                      <li>• Clear your browser cache for better performance</li>
                      <li>• Make sure you're logged in for full functionality</li>
                      <li>• Check your email preferences for notifications</li>
                    </ul>
                  </div>
                </motion.div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
