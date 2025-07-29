'use client';

import { useEffect, useState } from 'react';

export default function PWARegister() {
  const [swStatus, setSwStatus] = useState('checking...');
  const [installPrompt, setInstallPrompt] = useState(null);

  useEffect(() => {
    // Register service worker manually
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js')
        .then((registration) => {
          console.log('SW registered: ', registration);
          setSwStatus('✅ Service Worker Registered');
        })
        .catch((registrationError) => {
          console.log('SW registration failed: ', registrationError);
          setSwStatus('❌ Service Worker Failed: ' + registrationError.message);
        });
    } else {
      setSwStatus('❌ Service Worker Not Supported');
    }

    // Listen for install prompt
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
      console.log('Install prompt triggered');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const handleInstall = async () => {
    if (!installPrompt) return;
    
    const result = await installPrompt.prompt();
    console.log('Install result:', result);
    setInstallPrompt(null);
  };

  return (
    <div className="fixed bottom-4 left-4 z-50 bg-white dark:bg-gray-800 p-4 rounded-lg shadow-lg border max-w-sm">
      <h3 className="font-bold text-sm mb-2">PWA Debug Info</h3>
      <div className="text-xs space-y-1">
        <div>SW: {swStatus}</div>
        <div>Install: {installPrompt ? '✅ Available' : '❌ Not Available'}</div>
        {installPrompt && (
          <button 
            onClick={handleInstall}
            className="bg-navy-blue text-white px-3 py-1 rounded text-xs mt-2"
          >
            Install App
          </button>
        )}
      </div>
    </div>
  );
}
