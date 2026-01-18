'use client';

import { useState, useEffect } from 'react';
import Navbar from "./Navbar";
import Footer from "./Footer";
import CookieConsent from "./CookieConsent";
import LoadingScreen from "./LoadingScreen";
import UserWayWidget from "./UserWayWidget";
import BootstrapLoader from './BootstrapLoader';

export default function AppWrapper({ children }) {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading for 2 seconds
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer); // Cleanup
  }, []);

  return (
    <>
      {isLoading && <LoadingScreen />}
      
      <div style={{ visibility: isLoading ? 'hidden' : 'visible' }}>
        <Navbar />
        {children}
        <UserWayWidget />
        <CookieConsent />
        <Footer />
        <BootstrapLoader />
      </div>
    </>
  );
}