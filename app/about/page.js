'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import { 
  Users, 
  Target, 
  Heart, 
  Lightbulb,
  Mail,
  MapPin,
  Twitter,
  Facebook,
  Instagram,
  Globe,
  Linkedin,
  Github,
  Youtube,
  MessageCircle,
  Phone,
  Send,
  Music
} from 'lucide-react';
import Navbar from '@/components/navbar';
import Footer from '@/components/footer';

export default function AboutPage() {
  const [aboutData, setAboutData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAboutData = async () => {
      try {
        const response = await fetch('/api/about');
        const data = await response.json();
        setAboutData(data);
      } catch (error) {
        console.error('Error fetching about data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchAboutData();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <Navbar />
        <div className="pt-16 flex items-center justify-center min-h-[60vh]">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-navy-blue"></div>
        </div>
        <Footer />
      </div>
    );
  }

  const valueIcons = {
    "Accuracy": Target,
    "Transparency": Lightbulb,
    "Community": Users,
    "Innovation": Heart
  };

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
              <h1 className="text-4xl md:text-6xl font-headline font-bold mb-6">
                About Right Media
              </h1>
              <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
                Your trusted source for news from MMU and beyond
              </p>
            </motion.div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid md:grid-cols-2 gap-12">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg"
              >
                <h2 className="text-3xl font-headline font-bold text-navy-blue dark:text-white mb-4">
                  Our Mission
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {aboutData?.mission}
                </p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
                className="bg-white dark:bg-gray-800 rounded-xl p-8 shadow-lg"
              >
                <h2 className="text-3xl font-headline font-bold text-maroon dark:text-white mb-4">
                  Our Vision
                </h2>
                <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                  {aboutData?.vision}
                </p>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-headline font-bold text-navy-blue dark:text-white mb-4">
                Our Values
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                The principles that guide everything we do
              </p>
            </motion.div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
              {aboutData?.values?.map((value, index) => {
                const IconComponent = valueIcons[value.title];
                return (
                  <motion.div
                    key={value.title}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: index * 0.1 }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center mx-auto mb-4">
                      <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-xl font-semibold text-navy-blue dark:text-white mb-2">
                      {value.title}
                    </h3>
                    <p className="text-gray-600 dark:text-gray-400">
                      {value.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Team */}
        <section className="py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-headline font-bold text-navy-blue dark:text-white mb-4">
                Our Team
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400">
                Dedicated professionals bringing you the news
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8">
              {aboutData?.team?.map((team, index) => (
                <motion.div
                  key={team.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-lg text-center"
                >
                  <h3 className="text-xl font-semibold text-navy-blue dark:text-white mb-3">
                    {team.name}
                  </h3>
                  <p className="text-gray-600 dark:text-gray-400">
                    {team.description}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* Developer Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-navy-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-navy-blue-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-16"
            >
              <div className="flex items-center justify-center space-x-2 mb-4">
                <div className="w-2 h-2 bg-maroon-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-semibold text-maroon-600 dark:text-maroon-400 uppercase tracking-wider">
                  Meet the Developer
                </span>
                <div className="w-2 h-2 bg-navy-blue-500 rounded-full animate-pulse"></div>
              </div>
              <h2 className="text-4xl md:text-5xl font-headline font-bold text-navy-blue dark:text-white mb-6">
                Behind the <span className="bg-gradient-to-r from-maroon-600 to-navy-blue-600 bg-clip-text text-transparent">Code</span>
              </h2>
              <p className="text-xl text-gray-600 dark:text-gray-400 max-w-3xl mx-auto">
                Meet the passionate developer who brought this platform to life with cutting-edge technology and innovative solutions.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-2 gap-12 items-center">
              {/* Developer Image */}
              <motion.div
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8 }}
                className="relative"
              >
                <div className="relative group">
                  <div className="absolute -inset-4 bg-gradient-to-r from-maroon-500 to-navy-blue-500 rounded-3xl opacity-20 group-hover:opacity-30 transition-opacity blur-2xl"></div>
                  <div className="relative bg-white dark:bg-gray-800 rounded-3xl p-8 shadow-2xl">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-4">
                        <img
                          src="/images/1.jpg"
                          alt="Khan Blair - Developer"
                          className="w-full aspect-square object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform"
                          onError={(e) => {
                            if (!e.target.dataset.errorHandled) {
                              e.target.dataset.errorHandled = 'true';
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-full aspect-square bg-gradient-to-br from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 rounded-2xl flex items-center justify-center"><div class="text-center"><div class="text-2xl mb-2">👨‍💻</div><div class="text-sm text-gray-600 dark:text-gray-400">Developer</div></div></div>';
                            }
                          }}
                        />
                        <img
                          src="/images/3.jpg"
                          alt="Khan Blair - Coding"
                          className="w-full aspect-square object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform"
                          onError={(e) => {
                            if (!e.target.dataset.errorHandled) {
                              e.target.dataset.errorHandled = 'true';
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-full aspect-square bg-gradient-to-br from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 rounded-2xl flex items-center justify-center"><div class="text-center"><div class="text-2xl mb-2">💻</div><div class="text-sm text-gray-600 dark:text-gray-400">Coding</div></div></div>';
                            }
                          }}
                        />
                      </div>
                      <div className="space-y-4 pt-8">
                        <img
                          src="/images/2.jpg"
                          alt="Khan Blair - Workspace"
                          className="w-full aspect-square object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform"
                          onError={(e) => {
                            if (!e.target.dataset.errorHandled) {
                              e.target.dataset.errorHandled = 'true';
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-full aspect-square bg-gradient-to-br from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 rounded-2xl flex items-center justify-center"><div class="text-center"><div class="text-2xl mb-2">🖥️</div><div class="text-sm text-gray-600 dark:text-gray-400">Workspace</div></div></div>';
                            }
                          }}
                        />
                        <img
                          src="/images/4.jpg"
                          alt="Khan Blair - Technology"
                          className="w-full aspect-square object-cover rounded-2xl shadow-lg hover:scale-105 transition-transform"
                          onError={(e) => {
                            if (!e.target.dataset.errorHandled) {
                              e.target.dataset.errorHandled = 'true';
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-full aspect-square bg-gradient-to-br from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 rounded-2xl flex items-center justify-center"><div class="text-center"><div class="text-2xl mb-2">⚡</div><div class="text-sm text-gray-600 dark:text-gray-400">Technology</div></div></div>';
                            }
                          }}
                        />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Developer Info */}
              <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                className="space-y-8"
              >
                <div className="space-y-4">
                  <h3 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
                    Khan Blair
                  </h3>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                    <span className="text-lg text-gray-600 dark:text-gray-400 font-medium">
                      Full-Stack Developer & Tech Enthusiast
                    </span>
                  </div>
                </div>

                <div className="prose prose-lg dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    A passionate developer with an insatiable appetite for coding and programming. Khan specializes in 
                    modern web technologies and cutting-edge frameworks, bringing innovative solutions to life through 
                    clean, efficient code.
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    With expertise in the latest frontend and backend technologies, Khan creates seamless user experiences 
                    while maintaining robust, scalable architectures. From React and Next.js to Node.js and modern databases, 
                    every line of code is crafted with precision and purpose.
                  </p>
                </div>

                {/* Tech Stack */}
                <div className="space-y-4">
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Tech Stack & Expertise
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'React', 'Next.js', 'TypeScript', 'Node.js', 'Python', 'JavaScript',
                      'TailwindCSS', 'Supabase', 'PostgreSQL', 'Git', 'AWS', 'Docker'
                    ].map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-gradient-to-r from-navy-blue-100 to-maroon-100 dark:from-navy-blue-900 dark:to-maroon-900 text-navy-blue-700 dark:text-navy-blue-300 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Contact Links */}
                <div className="space-y-4">
                  <h4 className="text-xl font-semibold text-gray-900 dark:text-white">
                    Connect with Khan
                  </h4>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    <a
                      href="https://khanblair.github.io/portfolio/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 group border border-gray-200 dark:border-gray-600"
                    >
                      <Globe className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Website</span>
                    </a>
                    
                    <a
                      href="https://github.com/khanblair"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 group border border-gray-200 dark:border-gray-600"
                    >
                      <Github className="w-5 h-5 text-gray-800 dark:text-gray-200 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">GitHub</span>
                    </a>

                    <a
                      href="https://www.linkedin.com/in/blue-man-b544b9265"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 group border border-gray-200 dark:border-gray-600"
                    >
                      <Linkedin className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">LinkedIn</span>
                    </a>

                    <a
                      href="https://twitter.com/BlueMan27376937?t=6P0BXPy8Vsn40zVH6sj_LQ&s=09"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 group border border-gray-200 dark:border-gray-600"
                    >
                      <Twitter className="w-5 h-5 text-blue-400 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Twitter</span>
                    </a>

                    <a
                      href="https://instagram.com/manb10291?igshid=NGVhN2U2NjQ0Yg=="
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 group border border-gray-200 dark:border-gray-600"
                    >
                      <Instagram className="w-5 h-5 text-pink-600 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Instagram</span>
                    </a>

                    <a
                      href="https://www.youtube.com/@blueman12345"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-white dark:bg-gray-700 rounded-xl hover:shadow-lg transition-all duration-300 group border border-gray-200 dark:border-gray-600"
                    >
                      <Youtube className="w-5 h-5 text-red-600 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">YouTube</span>
                    </a>
                  </div>

                  {/* Additional Contact Options */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3 mt-4">
                    <a
                      href="mailto:manb10291@gmail.com"
                      className="flex items-center space-x-3 p-4 bg-gradient-to-r from-navy-blue-50 to-maroon-50 dark:from-navy-blue-900/20 dark:to-maroon-900/20 rounded-xl hover:shadow-lg transition-all duration-300 group border border-navy-blue-200 dark:border-navy-blue-700"
                    >
                      <Mail className="w-5 h-5 text-navy-blue-600 group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="text-sm font-medium text-gray-700 dark:text-gray-300">Email</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">manb10291@gmail.com</div>
                      </div>
                    </a>

                    <a
                      href="http://wa.me/256742736501"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 rounded-xl hover:shadow-lg transition-all duration-300 group border border-green-200 dark:border-green-700"
                    >
                      <Phone className="w-5 h-5 text-green-600 group-hover:scale-110 transition-transform" />
                      <div>
                        <div className="text-sm font-medium text-gray-700 dark:text-gray-300">WhatsApp</div>
                        <div className="text-xs text-gray-500 dark:text-gray-400">+256 742 736 501</div>
                      </div>
                    </a>
                  </div>

                  {/* Fun Links */}
                  <div className="grid grid-cols-2 gap-3 mt-4">
                    <a
                      href="https://t.me/hashtagdk"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-blue-50 dark:bg-blue-900/20 rounded-xl hover:shadow-lg transition-all duration-300 group border border-blue-200 dark:border-blue-700"
                    >
                      <Send className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">Telegram</span>
                    </a>

                    <a
                      href="https://tiktok.com/@blueman067"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-2 p-3 bg-pink-50 dark:bg-pink-900/20 rounded-xl hover:shadow-lg transition-all duration-300 group border border-pink-200 dark:border-pink-700"
                    >
                      <Music className="w-5 h-5 text-pink-600 group-hover:scale-110 transition-transform" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">TikTok</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Call to Action */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="text-center mt-16"
            >
              <div className="bg-gradient-to-r from-navy-blue-600 to-maroon-600 rounded-2xl p-8 text-white">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">
                  Have a Project in Mind?
                </h3>
                <p className="text-lg text-white/90 mb-6 max-w-2xl mx-auto">
                  Whether you need a web application, mobile app, or custom software solution, 
                  Khan is always excited to collaborate on innovative projects.
                </p>
                <a
                  href="mailto:manb10291@gmail.com"
                  className="inline-flex items-center space-x-2 bg-white text-navy-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-colors"
                >
                  <Mail className="w-5 h-5" />
                  <span>Let's Work Together</span>
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Contact */}
        <section className="py-16 bg-gradient-to-br from-navy-blue to-maroon text-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="text-center mb-12"
            >
              <h2 className="text-4xl font-headline font-bold mb-4">
                Get In Touch
              </h2>
              <p className="text-xl text-white/90">
                We'd love to hear from you
              </p>
            </motion.div>

            <div className="grid md:grid-cols-3 gap-8 text-center">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Mail className="w-8 h-8 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Email</h3>
                <p className="text-white/90">{aboutData?.contact?.email}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <MapPin className="w-8 h-8 mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-2">Address</h3>
                <p className="text-white/90">{aboutData?.contact?.address}</p>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                <div className="flex justify-center space-x-4 mb-4">
                  <Twitter className="w-8 h-8" />
                  <Facebook className="w-8 h-8" />
                  <Instagram className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">Follow Us</h3>
                <div className="space-y-1 text-white/90">
                  <p>{aboutData?.contact?.social?.twitter}</p>
                  <p>{aboutData?.contact?.social?.facebook}</p>
                  <p>{aboutData?.contact?.social?.instagram}</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
