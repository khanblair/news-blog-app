'use client';

import { useEffect, useState } from 'react';

export default function PWAInstallChecker() {
  const [installPrompt, setInstallPrompt] = useState(null);
  const [isInstallable, setIsInstallable] = useState(false);
  const [pwaStatus, setPwaStatus] = useState({
    manifest: false,
    serviceWorker: false,
    https: false,
    icons: false,
    standalone: false
  });

  useEffect(() => {
    checkPWAStatus();
    
    // Listen for the beforeinstallprompt event
    const handleBeforeInstallPrompt = (e) => {
      e.preventDefault();
      setInstallPrompt(e);
      setIsInstallable(true);
      console.log('PWA install prompt available');
    };

    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    };
  }, []);

  const checkPWAStatus = async () => {
    const status = {
      manifest: false,
      serviceWorker: false,
      https: false,
      icons: false,
      standalone: false
    };

    // Check HTTPS
    status.https = location.protocol === 'https:' || location.hostname === 'localhost';

    // Check if running in standalone mode (already installed)
    status.standalone = window.matchMedia('(display-mode: standalone)').matches || 
                       window.navigator.standalone === true;

    // Check manifest
    try {
      const manifestResponse = await fetch('/manifest.json');
      if (manifestResponse.ok) {
        const manifest = await manifestResponse.json();
        status.manifest = true;
        
        // Check if required icons exist
        const requiredIcons = manifest.icons?.filter(icon => 
          icon.sizes.includes('192x192') || icon.sizes.includes('512x512')
        );
        status.icons = requiredIcons && requiredIcons.length >= 2;
      }
    } catch (error) {
      console.error('Manifest check failed:', error);
    }

    // Check service worker
    if ('serviceWorker' in navigator) {
      try {
        const registrations = await navigator.serviceWorker.getRegistrations();
        status.serviceWorker = registrations.length > 0;
      } catch (error) {
        console.error('Service worker check failed:', error);
      }
    }

    setPwaStatus(status);
  };

  const handleInstallClick = async () => {
    if (!installPrompt) return;

    const result = await installPrompt.prompt();
    console.log('Install prompt result:', result);
    
    if (result.outcome === 'accepted') {
      setInstallPrompt(null);
      setIsInstallable(false);
    }
  };

  const getStatusIcon = (status) => status ? '✅' : '❌';

  if (process.env.NODE_ENV !== 'development') {
    return null; // Only show in development
  }

  return (
    <div style={{
      position: 'fixed',
      bottom: '20px',
      right: '20px',
      background: 'white',
      border: '2px solid #001F54',
      borderRadius: '10px',
      padding: '15px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      zIndex: 9999,
      fontSize: '12px',
      maxWidth: '300px'
    }}>
      <h4 style={{ margin: '0 0 10px 0', color: '#001F54' }}>PWA Status</h4>
      
      <div style={{ marginBottom: '10px' }}>
        <div>{getStatusIcon(pwaStatus.https)} HTTPS/Localhost</div>
        <div>{getStatusIcon(pwaStatus.manifest)} Manifest</div>
        <div>{getStatusIcon(pwaStatus.serviceWorker)} Service Worker</div>
        <div>{getStatusIcon(pwaStatus.icons)} Required Icons</div>
        <div>{getStatusIcon(pwaStatus.standalone)} Standalone Mode</div>
      </div>

      {isInstallable && (
        <button
          onClick={handleInstallClick}
          style={{
            background: '#800000',
            color: 'white',
            border: 'none',
            padding: '8px 12px',
            borderRadius: '4px',
            cursor: 'pointer',
            fontSize: '12px'
          }}
        >
          Install PWA
        </button>
      )}

      {pwaStatus.standalone && (
        <div style={{ color: 'green', fontWeight: 'bold' }}>
          PWA is installed!
        </div>
      )}

      <div style={{ marginTop: '10px', fontSize: '10px', color: '#666' }}>
        Install prompt: {isInstallable ? 'Available' : 'Not available'}
      </div>
    </div>
  );
}
