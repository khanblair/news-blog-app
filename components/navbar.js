'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { 
  Menu, 
  X, 
  Search, 
  User, 
  Moon, 
  Sun,
  Home,
  Building2,
  MapPin,
  Globe,
  Trophy,
  Smile,
  LogOut,
  Settings,
  BookOpen,
  Shield
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/lib/theme';
import { useAuth } from '@/lib/auth';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'University', href: '/university', icon: Building2 },
  { name: 'Regional', href: '/regional', icon: MapPin },
  { name: 'National', href: '/national', icon: Globe },
  { name: 'World', href: '/world', icon: Globe },
  { name: 'Sports', href: '/sports', icon: Trophy },
  { name: 'Jokes & Fun', href: '/jokes', icon: Smile },
  { name: 'About', href: '/about', icon: User },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const { theme, toggleTheme } = useTheme();
  const { user, userProfile, signOut } = useAuth();

  const handleSignOut = async () => {
    try {
      console.log('Navbar: Starting handleSignOut...');
      const result = await signOut();
      console.log('Navbar: signOut returned:', result);
      
      if (result.error) {
        console.error('Navbar: Sign out returned error:', result.error);
        alert('Failed to sign out. Please try again.');
      } else {
        console.log('Navbar: Sign out successful, navigating...');
        // Force close user menu and navigate
        setShowUserMenu(false);
        router.push('/');
        router.refresh(); // Force a page refresh to clear any cached state
      }
    } catch (err) {
      console.error('Navbar: Unexpected error during sign out:', err);
      alert('An unexpected error occurred. Please try again.');
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setShowUserMenu(false);
  }, [pathname]);

  // Close user menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (showUserMenu && !event.target.closest('.user-menu-container')) {
        setShowUserMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showUserMenu]);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        isScrolled
          ? 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md border-b border-gray-200 dark:border-gray-800 shadow-sm'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <Link href="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-to-br from-navy-blue to-maroon rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">RM</span>
              </div>
              <div className="hidden sm:block">
                <span className="text-xl font-headline font-bold text-navy-blue dark:text-white">
                  Right Media
                </span>
                <div className="text-xs text-gray-600 dark:text-gray-400 -mt-1">
                  MMU News & Beyond
                </div>
              </div>
            </Link>
          </motion.div>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center space-x-1">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link key={item.name} href={item.href}>
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={cn(
                      'px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 flex items-center space-x-1',
                      isActive
                        ? 'bg-navy-blue text-white dark:bg-maroon'
                        : 'text-gray-700 hover:text-navy-blue hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800'
                    )}
                  >
                    <item.icon className="w-4 h-4" />
                    <span>{item.name}</span>
                  </motion.div>
                </Link>
              );
            })}
          </div>

          {/* Right side actions */}
          <div className="flex items-center space-x-2">
            {/* Search */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="p-2 rounded-lg text-gray-600 hover:text-navy-blue hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors duration-200"
            >
              <Search className="w-5 h-5" />
            </motion.button>

            {/* Theme toggle */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={toggleTheme}
              className="p-2 rounded-lg text-gray-600 hover:text-navy-blue hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors duration-200"
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5" />
              ) : (
                <Moon className="w-5 h-5" />
              )}
            </motion.button>

            {/* User menu */}
            {user ? (
              <div className="relative user-menu-container">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setShowUserMenu(!showUserMenu)}
                  className="flex items-center space-x-2 p-2 rounded-lg text-gray-600 hover:text-navy-blue hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors duration-200"
                >
                  <div className="w-8 h-8 bg-gradient-to-br from-navy-blue to-maroon rounded-full flex items-center justify-center overflow-hidden relative">
                    {userProfile?.profile_picture ? (
                      <Image 
                        src={userProfile.profile_picture} 
                        alt="Profile" 
                        width={32}
                        height={32}
                        className="object-cover"
                        onError={(e) => {
                          console.log('Image failed to load:', userProfile.profile_picture);
                          e.target.style.display = 'none';
                          e.target.nextSibling.style.display = 'flex';
                        }}
                      />
                    ) : null}
                    <span 
                      className={cn(
                        "text-white font-semibold text-sm absolute inset-0 flex items-center justify-center",
                        userProfile?.profile_picture ? "hidden" : "flex"
                      )}
                    >
                      {userProfile?.username?.charAt(0)?.toUpperCase() || user.email.charAt(0).toUpperCase()}
                    </span>
                  </div>
                  <div className="hidden sm:block text-left">
                    <div className="text-sm font-medium">
                      {userProfile?.username || 'User'}
                    </div>
                    {userProfile?.is_student && (
                      <div className="text-xs text-gray-500">Student</div>
                    )}
                  </div>
                </motion.button>

                {/* User dropdown menu */}
                {showUserMenu && (
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 py-2 z-50"
                  >
                    <div className="px-4 py-2 border-b border-gray-200 dark:border-gray-700">
                      <div className="text-sm font-medium text-gray-900 dark:text-white">
                        {userProfile?.username || 'User'}
                      </div>
                      <div className="text-xs text-gray-500">{user.email}</div>
                      {userProfile?.is_student && userProfile?.course && (
                        <div className="text-xs text-navy-blue font-medium">
                          {userProfile.course}
                        </div>
                      )}
                    </div>
                    
                    <Link href="/profile">
                      <button 
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <User className="w-4 h-4 mr-3" />
                        Profile
                      </button>
                    </Link>
                    
                    <Link href="/bookmarks">
                      <button 
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <BookOpen className="w-4 h-4 mr-3" />
                        Bookmarks
                      </button>
                    </Link>
                    
                    {/* Admin Panel Access - Only for Admin Users */}
                    {userProfile?.role === 'admin' && (
                      <Link href="/admin">
                        <button 
                          className="flex items-center w-full px-4 py-2 text-sm text-purple-600 dark:text-purple-400 hover:bg-purple-50 dark:hover:bg-purple-900/20 font-medium"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <Shield className="w-4 h-4 mr-3" />
                          Admin Panel
                        </button>
                      </Link>
                    )}
                    
                    {/* Reporter Dashboard Access - Only for Reporter Users */}
                    {userProfile?.role === 'reporter' && (
                      <Link href="/reporter">
                        <button 
                          className="flex items-center w-full px-4 py-2 text-sm text-navy-blue-600 dark:text-navy-blue-400 hover:bg-navy-blue-50 dark:hover:bg-navy-blue-900/20 font-medium"
                          onClick={() => setShowUserMenu(false)}
                        >
                          <BookOpen className="w-4 h-4 mr-3" />
                          Reporter Dashboard
                        </button>
                      </Link>
                    )}
                    
                    <Link href="/settings">
                      <button 
                        className="flex items-center w-full px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                        onClick={() => setShowUserMenu(false)}
                      >
                        <Settings className="w-4 h-4 mr-3" />
                        Settings
                      </button>
                    </Link>
                    
                    <hr className="my-1 border-gray-200 dark:border-gray-700" />
                    
                    <button 
                      onClick={() => {
                        handleSignOut();
                      }}
                      className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20"
                    >
                      <LogOut className="w-4 h-4 mr-3" />
                      Sign Out
                    </button>
                  </motion.div>
                )}
              </div>
            ) : (
              <div className="hidden sm:flex items-center space-x-2">
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 rounded-lg text-gray-600 hover:text-navy-blue hover:bg-gray-100 dark:text-gray-400 dark:hover:text-white dark:hover:bg-gray-800 transition-colors duration-200"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="lg:hidden bg-white dark:bg-gray-900 border-t border-gray-200 dark:border-gray-800"
          >
            <div className="px-4 py-2 space-y-1">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link key={item.name} href={item.href}>
                    <motion.div
                      whileHover={{ x: 4 }}
                      className={cn(
                        'flex items-center space-x-3 px-3 py-3 rounded-lg text-base font-medium transition-colors duration-200',
                        isActive
                          ? 'bg-navy-blue text-white dark:bg-maroon'
                          : 'text-gray-700 hover:text-navy-blue hover:bg-gray-100 dark:text-gray-300 dark:hover:text-white dark:hover:bg-gray-800'
                      )}
                    >
                      <item.icon className="w-5 h-5" />
                      <span>{item.name}</span>
                    </motion.div>
                  </Link>
                );
              })}
              
              {!user && (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-2">
                  <Link href="/auth/login">
                    <Button variant="ghost" className="w-full justify-start">
                      Login
                    </Button>
                  </Link>
                  <Link href="/auth/register">
                    <Button className="w-full justify-start">
                      Sign Up
                    </Button>
                  </Link>
                </div>
              )}

              {user && (
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700 space-y-1">
                  <div className="px-3 py-2">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {userProfile?.username || 'User'}
                    </div>
                    <div className="text-xs text-gray-500">{user.email}</div>
                    {userProfile?.is_student && userProfile?.course && (
                      <div className="text-xs text-navy-blue font-medium">
                        {userProfile.course}
                      </div>
                    )}
                  </div>
                  
                  <Link href="/profile">
                    <Button variant="ghost" className="w-full justify-start">
                      <User className="w-4 h-4 mr-2" />
                      Profile
                    </Button>
                  </Link>
                  
                  <Link href="/bookmarks">
                    <Button variant="ghost" className="w-full justify-start">
                      <BookOpen className="w-4 h-4 mr-2" />
                      Bookmarks
                    </Button>
                  </Link>
                  
                  <Button 
                    variant="ghost" 
                    className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                    onClick={handleSignOut}
                  >
                    <LogOut className="w-4 h-4 mr-2" />
                    Sign Out
                  </Button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
