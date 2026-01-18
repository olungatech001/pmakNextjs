'use client';

import React, { useEffect, useState } from "react";
import "./CookieConsent.css";

const COOKIE_CONSENT_NAME = "pmak_cookie_consent";

const CookieConsent = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Check if cookie exists
    const consent = getCookie(COOKIE_CONSENT_NAME);
    if (!consent) {
      // Small delay for smooth entrance animation
      const timer = setTimeout(() => setIsVisible(true), 1000);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleAccept = () => {
    setCookie(COOKIE_CONSENT_NAME, "accepted", 30);
    setIsVisible(false);
  };

  const handleReject = () => {
    setCookie(COOKIE_CONSENT_NAME, "rejected", 30);
    setIsVisible(false);
  };

  const setCookie = (name, value, days) => {
    const expires = new Date(
      Date.now() + days * 24 * 60 * 60 * 1000
    ).toUTCString();
    document.cookie = `${name}=${value}; expires=${expires}; path=/; SameSite=Lax`;
  };

  const getCookie = (name) => {
    const value = `; ${document.cookie}`;
    const parts = value.split(`; ${name}=`);
    if (parts.length === 2) return parts.pop().split(";").shift();
    return null;
  };

  if (!isVisible) return null;

  return (
    <div className="cookie-consent-container">
      <div className="cookie-content">
        <div className="d-flex align-items-start">
          <div className="cookie-icon me-3">
            <i className="fas fa-cookie-bite fa-2x text-warning"></i>
          </div>
          <div>
            <h6 className="fw-bold mb-1">We value your privacy</h6>
            <p className="small text-muted mb-0">
              We use cookies to enhance your browsing experience and analyze our traffic. 
              By clicking "Accept", you consent to our use of cookies.
            </p>
          </div>
        </div>
        
        <div className="cookie-actions mt-3 d-flex gap-2">
          <button
            className="btn btn-dark btn-sm rounded-pill px-4 flex-grow-1"
            onClick={handleReject}
          >
            Decline
          </button>
          <button
            className="btn btn-success btn-sm rounded-pill px-4 flex-grow-1 fw-bold shadow-sm"
            onClick={handleAccept}
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
};

export default CookieConsent;