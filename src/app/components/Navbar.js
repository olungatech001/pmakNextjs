'use client';

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Image from "next/image";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSticky, setIsSticky] = useState(false);
  const pathname = usePathname();

  const navLinks = [
    { to: "/", label: "Home" },
    { to: "/about", label: "About" },
    {
      to: "/services",
      label: "Services",
      dropdown: true,
      subLinks: [
        { to: "/services/research", label: "Research" },
        { to: "/services/training", label: "Training" },
        { to: "/services/certification", label: "Certification" },
        { to: "/services/policy-forums", label: "Policy Forums" },
        { to: "/services/consulting", label: "Consulting" },
      ],
    },
    { to: "/resources", label: "Resources" },
    { to: "/contact", label: "Contact Us" },
  ];

  const handleMenuToggle = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 60) {
        setIsSticky(true);
      } else {
        setIsSticky(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Helper to check if a link is active
  const isActive = (path) => pathname === path;

  return (
    <div
      className={`container-fluid border-bottom bg-light ${
        isSticky ? "fixed-top shadow-sm" : ""
      }`}
      style={{ zIndex: 1030 }}
    >
      {/* Top Bar - Contact Info */}
      {!isSticky && (
        <div
          className="container topbar bg-success d-none d-lg-block py-2"
          style={{ borderRadius: "0 40px" }}
        >
          <div className="d-flex justify-content-between">
            <div className="top-info ps-2">
              <small className="me-3">
                <i className="fas fa-map-marker-alt me-2 text-warning"></i>
                <span className="text-white">
                  Ruprani House 4th Floor, Moktar Daddar St. & Vision Plaza
                </span>
              </small>
            </div>
            <div className="top-link pe-2">
              <small className="me-3">
                <i className="fas fa-envelope me-2 text-warning"></i>
                <span className="text-white">info@pmakkenya.co.ke</span>
              </small>
              <small>
                <i className="fas fa-phone me-2 text-warning"></i>
                <span className="text-white">0726346929 / 0722451844</span>
              </small>
            </div>
          </div>
        </div>
      )}

      {/* Main Navigation */}
      <div className="container px-0">
        <nav className="navbar navbar-light navbar-expand-xl py-3">
          <Link href="/" className="navbar-brand">
            <Image
              src="https://res.cloudinary.com/dawcadg7s/image/upload/v1764916651/o6mkugxgvjzfdp3hujyv.png"
              alt="PMAK Kenya Logo"
              width={120}
              height={50} // Adjust based on your actual logo aspect ratio
              className="img-fluid rounded"
              style={{ objectFit: "contain" }}
              priority // Loads image immediately for LCP
            />
          </Link>
          
          <button
            className="navbar-toggler py-2 px-3"
            type="button"
            onClick={handleMenuToggle}
            aria-label="Toggle navigation"
          >
            <span
              className={`fa ${
                isMenuOpen ? "fa-times" : "fa-bars"
              } text-primary`}
            ></span>
          </button>

          <div
            className={`collapse navbar-collapse ${isMenuOpen ? "show" : ""}`}
            id="navbarCollapse"
          >
            <div className="navbar-nav d-flex justify-content-start justify-content-xl-end ms-xl-auto">
              {navLinks.map((link, index) =>
                link.dropdown ? (
                  <div className="nav-item dropdown" key={index}>
                    <Link
                      className={`nav-link dropdown-toggle fw-bold text-uppercase ${
                         // Check if parent or any child is active
                         pathname.startsWith(link.to) ? "active text-primary" : ""
                      }`}
                      href="#"
                      id={`dropdown-${index}`}
                      role="button"
                      data-bs-toggle="dropdown"
                      aria-expanded="false"
                      style={{ fontSize: "1rem" }}
                    >
                      {link.label} <i className="fas fa-angle-down ms-2"></i>
                    </Link>
                    <ul
                      className="dropdown-menu"
                      aria-labelledby={`dropdown-${index}`}
                    >
                      {link.subLinks.map((subLink, subIndex) => (
                        <li key={subIndex}>
                          <Link
                            href={subLink.to}
                            className={`dropdown-item text-capitalize ${
                              isActive(subLink.to) ? "active" : ""
                            }`}
                          >
                            {subLink.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : (
                  <Link
                    key={index}
                    href={link.to}
                    className={`nav-item nav-link me-3 fw-bold text-uppercase ${
                      isActive(link.to) ? "active text-primary" : ""
                    }`}
                    style={{ fontSize: "1rem" }}
                  >
                    {link.label}
                  </Link>
                )
              )}
            </div>
          </div>
        </nav>
      </div>
    </div>
  );
};

export default Navbar;