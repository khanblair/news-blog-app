'use client';

import { motion } from 'framer-motion';
import { Shield, Eye, Lock, Users, Globe, Mail } from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function PrivacyPage() {
  const sections = [
    {
      id: 'information-collection',
      title: 'Information We Collect',
      icon: Eye,
      content: [
        {
          subtitle: 'Personal Information',
          text: 'When you register for an account, subscribe to our newsletter, or contact us, we may collect personal information such as your name, email address, phone number, and any other information you choose to provide.'
        },
        {
          subtitle: 'Usage Data',
          text: 'We automatically collect information about how you use our website, including your IP address, browser type, operating system, referring URLs, and pages visited.'
        },
        {
          subtitle: 'Cookies and Tracking',
          text: 'We use cookies and similar technologies to enhance your experience, analyze usage patterns, and provide personalized content.'
        }
      ]
    },
    {
      id: 'information-use',
      title: 'How We Use Your Information',
      icon: Users,
      content: [
        {
          subtitle: 'Service Provision',
          text: 'We use your information to provide, maintain, and improve our news services, including delivering personalized content and recommendations.'
        },
        {
          subtitle: 'Communication',
          text: 'We may use your contact information to send you newsletters, updates about our services, and respond to your inquiries.'
        },
        {
          subtitle: 'Analytics and Improvement',
          text: 'We analyze usage data to understand how our services are used and to improve our website functionality and user experience.'
        }
      ]
    },
    {
      id: 'information-sharing',
      title: 'Information Sharing',
      icon: Globe,
      content: [
        {
          subtitle: 'Third-Party Services',
          text: 'We may share information with trusted third-party service providers who assist us in operating our website and providing services to you.'
        },
        {
          subtitle: 'Legal Requirements',
          text: 'We may disclose your information if required by law, court order, or government regulation, or to protect our rights and safety.'
        },
        {
          subtitle: 'Business Transfers',
          text: 'In the event of a merger, acquisition, or sale of assets, your information may be transferred as part of the business transaction.'
        }
      ]
    },
    {
      id: 'data-security',
      title: 'Data Security',
      icon: Lock,
      content: [
        {
          subtitle: 'Protection Measures',
          text: 'We implement appropriate technical and organizational security measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction.'
        },
        {
          subtitle: 'Data Retention',
          text: 'We retain your personal information only for as long as necessary to fulfill the purposes outlined in this privacy policy or as required by law.'
        },
        {
          subtitle: 'International Transfers',
          text: 'Your information may be processed and stored in countries other than your own. We ensure appropriate safeguards are in place for such transfers.'
        }
      ]
    }
  ];

  const rights = [
    'Access your personal information',
    'Correct inaccurate or incomplete information',
    'Delete your personal information',
    'Restrict processing of your information',
    'Data portability',
    'Object to processing',
    'Withdraw consent at any time'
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
                <Shield className="w-16 h-16 text-white/80" />
              </div>
              <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">
                Privacy Policy
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                Your privacy is important to us. This policy explains how we collect, use, and protect your personal information.
              </p>
              <div className="mt-8 text-sm text-white/70">
                Last updated: {new Date().toLocaleDateString('en-US', { 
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
                Introduction
              </h2>
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                Right Media ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services. Please read this privacy policy carefully. If you do not agree with the terms of this privacy policy, please do not access the site.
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
                  
                  <div className="space-y-6">
                    {section.content.map((item, itemIndex) => (
                      <div key={itemIndex}>
                        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                          {item.subtitle}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-300 leading-relaxed">
                          {item.text}
                        </p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>

            {/* Your Rights */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="bg-gradient-to-br from-navy-blue-50 to-maroon-50 dark:from-navy-blue-900/20 dark:to-maroon-900/20 rounded-2xl p-8 mt-8"
            >
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
                Your Rights
              </h2>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                Depending on your location, you may have the following rights regarding your personal information:
              </p>
              <div className="grid md:grid-cols-2 gap-4">
                {rights.map((right, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 * index }}
                    className="flex items-center space-x-3"
                  >
                    <div className="w-2 h-2 bg-navy-blue-600 dark:bg-navy-blue-400 rounded-full flex-shrink-0" />
                    <span className="text-gray-700 dark:text-gray-300">{right}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg mt-8"
            >
              <div className="flex items-center mb-6">
                <div className="w-12 h-12 bg-gradient-to-br from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 rounded-lg flex items-center justify-center mr-4">
                  <Mail className="w-6 h-6 text-navy-blue-600 dark:text-navy-blue-400" />
                </div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                  Contact Us
                </h2>
              </div>
              
              <p className="text-gray-600 dark:text-gray-300 leading-relaxed mb-4">
                If you have any questions about this Privacy Policy, please contact us:
              </p>
              
              <div className="space-y-2">
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Email:</strong> privacy@rightmedia.com
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Address:</strong> Mountains of the Moon University, Fort Portal, Uganda
                </p>
                <p className="text-gray-700 dark:text-gray-300">
                  <strong>Phone:</strong> +256 (0) 782 123 456
                </p>
              </div>
            </motion.div>

            {/* Changes to Policy */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.7 }}
              className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-2xl p-8 mt-8"
            >
              <h2 className="text-2xl font-bold text-amber-900 dark:text-amber-200 mb-4">
                Changes to This Privacy Policy
              </h2>
              <p className="text-amber-800 dark:text-amber-300 leading-relaxed">
                We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy Policy periodically for any changes. Changes to this Privacy Policy are effective when they are posted on this page.
              </p>
            </motion.div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
