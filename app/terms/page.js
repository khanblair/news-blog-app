'use client';

import { motion } from 'framer-motion';
import { Scale, FileText, AlertTriangle, Users, Shield, Gavel } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function TermsPage() {
  const sections = [
    {
      id: 'acceptance',
      title: 'Acceptance of Terms',
      icon: FileText,
      content: 'By accessing and using Right Media\'s website and services, you accept and agree to be bound by the terms and provision of this agreement. These Terms of Service constitute a legally binding agreement made between you, whether personally or on behalf of an entity, and Right Media.'
    },
    {
      id: 'description',
      title: 'Description of Service',
      icon: Users,
      content: 'Right Media provides a digital news platform offering news articles, commentary, multimedia content, and community features. Our services include but are not limited to news reporting, opinion pieces, breaking news alerts, newsletter subscriptions, and user interaction features such as comments and article reactions.'
    },
    {
      id: 'user-accounts',
      title: 'User Accounts',
      icon: Shield,
      content: 'To access certain features of our service, you may be required to create an account. You are responsible for maintaining the confidentiality of your account credentials and for all activities that occur under your account. You must immediately notify us of any unauthorized use of your account.'
    },
    {
      id: 'acceptable-use',
      title: 'Acceptable Use Policy',
      icon: Scale,
      content: 'You agree not to use our service for any unlawful purpose or in any way that could damage, disable, overburden, or impair our service. Prohibited activities include but are not limited to: posting offensive, defamatory, or illegal content; attempting to gain unauthorized access to our systems; distributing malware or spam; and interfering with other users\' experience.'
    },
    {
      id: 'content-policy',
      title: 'Content and Intellectual Property',
      icon: Gavel,
      content: 'All content published on Right Media, including articles, images, videos, and graphics, is owned by Right Media or our content partners and is protected by copyright and other intellectual property laws. You may not reproduce, distribute, or create derivative works from our content without explicit permission.'
    },
    {
      id: 'disclaimers',
      title: 'Disclaimers and Limitations',
      icon: AlertTriangle,
      content: 'Right Media strives to provide accurate and timely news, but we make no warranties regarding the completeness, accuracy, or reliability of any information. Our service is provided "as is" without warranties of any kind. We shall not be liable for any damages arising from your use of our service.'
    }
  ];

  const userResponsibilities = [
    'Provide accurate and truthful information when creating an account',
    'Keep your login credentials secure and confidential',
    'Respect the rights and opinions of other users',
    'Report any suspected violations of these terms',
    'Use our services in compliance with applicable laws',
    'Respect intellectual property rights',
    'Maintain appropriate conduct in comments and interactions'
  ];

  const prohibitedActivities = [
    'Posting false, misleading, or defamatory content',
    'Harassment, bullying, or threatening other users',
    'Sharing personal information of others without consent',
    'Attempting to hack or compromise our systems',
    'Creating multiple accounts to circumvent restrictions',
    'Commercial use without authorization',
    'Distributing spam or unsolicited communications'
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
                <Scale className="w-16 h-16 text-white/80" />
              </div>
              <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">
                Terms of Service
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                These terms govern your use of Right Media's services. Please read them carefully.
              </p>
              <div className="mt-8 text-sm text-white/70">
                Effective Date: {new Date().toLocaleDateString('en-US', { 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </motion.div>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            
            {/* Introduction */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg mb-12"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Agreement Overview
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                Welcome to Right Media. These Terms of Service ("Terms") govern your use of our website, mobile applications, and related services (collectively, the "Service") operated by Right Media.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                By accessing or using our Service, you agree to be bound by these Terms. If you disagree with any part of these terms, then you may not access the Service.
              </p>
            </motion.div>

            {/* Main Sections */}
            <div className="space-y-8">
              {sections.map((section, index) => (
                <motion.div
                  key={section.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg"
                >
                  <div className="flex items-center mb-6">
                    <div className="w-12 h-12 bg-gradient-to-br from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 rounded-lg flex items-center justify-center mr-4">
                      <section.icon className="w-6 h-6 text-navy-blue-600 dark:text-navy-blue-400" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {section.title}
                    </h2>
                  </div>
                  
                  <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                    {section.content}
                  </p>
                </motion.div>
              ))}
            </div>

            {/* User Responsibilities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-2xl p-8 mt-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Your Responsibilities
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                As a user of Right Media, you agree to:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {userResponsibilities.map((responsibility, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-2 h-2 bg-green-600 dark:bg-green-400 rounded-full flex-shrink-0 mt-2" />
                    <span className="text-gray-700 dark:text-gray-300">{responsibility}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Prohibited Activities */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="bg-gradient-to-br from-red-50 to-orange-50 dark:from-red-900/20 dark:to-orange-900/20 rounded-2xl p-8 mt-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Prohibited Activities
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                The following activities are strictly prohibited on our platform:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {prohibitedActivities.map((activity, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className="flex items-start space-x-3"
                  >
                    <div className="w-2 h-2 bg-red-600 dark:bg-red-400 rounded-full flex-shrink-0 mt-2" />
                    <span className="text-gray-700 dark:text-gray-300">{activity}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Termination */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.9 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg mt-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Termination
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                We may terminate or suspend your account and bar access to the Service immediately, without prior notice or liability, under our sole discretion, for any reason whatsoever and without limitation, including but not limited to a breach of the Terms.
              </p>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                If you wish to terminate your account, you may simply discontinue using the Service or contact us for account deletion.
              </p>
            </motion.div>

            {/* Governing Law */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.0 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg mt-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Governing Law
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                These Terms shall be interpreted and governed by the laws of Uganda, without regard to its conflict of law provisions. Our failure to enforce any right or provision of these Terms will not be considered a waiver of those rights.
              </p>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.1 }}
              className="bg-gradient-to-br from-navy-blue-50 to-maroon-50 dark:from-navy-blue-900/20 dark:to-maroon-900/20 rounded-2xl p-8 mt-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                Questions About These Terms?
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                If you have any questions about these Terms of Service, please contact us:
              </p>
              <div className="space-y-2">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Email:</strong> legal@rightmedia.com
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Address:</strong> Mountains of the Moon University, Fort Portal, Uganda
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Phone:</strong> +256 (0) 782 123 456
                </p>
              </div>
            </motion.div>

            {/* Updates Notice */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 1.2 }}
              className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-8 mt-8"
            >
              <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-200 mb-4">
                Changes to Terms
              </h2>
              <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                We reserve the right to modify or replace these Terms at any time. If a revision is material, we will provide at least 30 days notice prior to any new terms taking effect. What constitutes a material change will be determined at our sole discretion. By continuing to access or use our Service after any revisions become effective, you agree to be bound by the revised terms.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
