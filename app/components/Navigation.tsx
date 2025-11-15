'use client';

import { useEffect, useState } from 'react';

/**
 * Navigation Component
 * 
 * Sticky navigation with smooth scroll behavior
 * Responsive mobile menu
 */
export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  // Handle scroll event for sticky navbar styling
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu when clicking on a link
  const handleNavClick = () => {
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white bg-opacity-90 backdrop-blur-md shadow-md border-b border-slate-100'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            className="text-2xl font-black bg-linear-to-r from-blue-600 to-indigo-600 text-transparent bg-clip-text hover:from-indigo-600 hover:to-blue-600 transition-all duration-300"
          >
            ✨ Nandani
          </a>

          {/* Desktop menu */}
          <div className="hidden md:flex items-center gap-2">
            
            <a
              href="#projects"
              className="px-4 py-2 text-slate-700 hover:text-blue-600 transition-colors font-bold text-sm"
            >
              Projects
            </a>
            <a
              href="#about"
              className="px-4 py-2 text-slate-700 hover:text-blue-600 transition-colors font-bold text-sm"
            >
              About
            </a>
            <a
              href="#contact"
              className="px-6 py-2 ml-4 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-full font-bold text-sm hover:shadow-lg transition-all duration-300 transform hover:scale-105"
            >
              Contact
            </a>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors"
          >
            <svg
              className="w-6 h-6 text-slate-700"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={
                  isOpen
                    ? 'M6 18L18 6M6 6l12 12'
                    : 'M4 6h16M4 12h16M4 18h16'
                }
              />
            </svg>
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden pb-6 space-y-2 animate-slideInUp bg-white bg-opacity-90 backdrop-blur-md rounded-b-2xl">
            <a
              href="#"
              onClick={handleNavClick}
              className="block px-4 py-3 text-slate-700 hover:text-blue-600 transition-colors font-semibold"
            >
              About
            </a>
            <a
              href="#projects"
              onClick={handleNavClick}
              className="block px-4 py-3 text-slate-700 hover:text-blue-600 transition-colors font-semibold"
            >
              Projects
            </a>
            <a
              href="#contact"
              onClick={handleNavClick}
              className="block mx-4 px-6 py-3 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-full font-bold hover:shadow-lg transition-all duration-300 text-center"
            >
              Contact
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
