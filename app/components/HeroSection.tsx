'use client';

import { useEffect, useRef } from 'react';
import Link from 'next/link';

/**
 * HeroSection Component
 * 
 * Features:
 * - Ghibli-inspired soft background with gradient
 * - Floating animation on text elements
 * - Smooth fade-in animation on load
 * - Call-to-action buttons (Hire Me & Projects)
 * - Responsive design
 */
export default function HeroSection() {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Add fade-in animation to hero section on mount
    if (heroRef.current) {
      heroRef.current.classList.add('fade-in');
    }
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-linear-to-br from-slate-50 via-blue-50 to-slate-100"
     >
      {/* Animated background elements - enhanced */}
      <div className="absolute top-10 left-10 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse"></div>
      <div className="absolute top-1/3 right-20 w-96 h-96 bg-indigo-300 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '2s' }}></div>
      <div className="absolute -bottom-32 left-1/3 w-96 h-96 bg-cyan-300 rounded-full mix-blend-multiply filter blur-3xl opacity-15 animate-pulse" style={{ animationDelay: '4s' }}></div>

      {/* Main content */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-4xl">
        {/* Floating greeting text */}
        {/* <div className="float mb-8">
          <p className="text-base sm:text-lg text-blue-600 font-semibold tracking-widest uppercase">
            ✨ Welcome to my digital space
          </p>
        </div> */}

        {/* Main heading with fade-in */}
        <h1 className="p-20 text-6xl sm:text-7xl lg:text-8xl font-black text-slate-900 mb-6 leading-tight tracking-tight">
          Hi, I'm
          <br />
          <span className="bg-linear-to-r from-blue-600 via-indigo-600 to-blue-700 text-transparent bg-clip-text inline-block relative">
            Nandani
            <span className="absolute -bottom-4 left-0 w-full h-1 bg-linear-to-r from-blue-600 to-indigo-600 rounded-full opacity-50"></span>
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-2xl sm:text-3xl font-bold text-slate-700 mb-6">
          Full-Stack Developer & DevOps Engineer
        </p>

        {/* Description */}
        <p className="text-lg sm:text-xl text-slate-600 mb-12 max-w-3xl mx-auto leading-relaxed">
          I create beautiful, scalable web experiences that solve real problems. 
          Specializing in modern web technologies, cloud infrastructure, and elegant design systems.
        </p>

        {/* Call-to-action buttons */}
        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mb-16">
          {/* Hire Me button with enhanced effect */}
          <a
            href="#contact"
            className="group relative px-10 py-4 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-full font-bold text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              ✉️ Let's Connect
            </span>
            <div className="absolute inset-0 bg-linear-to-r from-indigo-600 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
          </a>

          {/* Projects button */}
          <a
            href="#projects"
            className="group px-10 py-4 bg-white border-2 border-slate-300 text-slate-700 rounded-full font-bold text-lg hover:border-blue-600 hover:text-blue-600 transition-all duration-300 transform hover:scale-105 hover:shadow-lg"
          >
            📁 View My Work
          </a>
        </div>

        {/* Tech stack preview */}
        {/* <div className="flex justify-center gap-3 flex-wrap max-w-2xl mx-auto px-4">
          {['React', 'Next.js', 'TypeScript', 'Docker', 'AWS'].map((tech) => (
            <span key={tech} className="px-4 py-2 bg-white bg-opacity-60 backdrop-blur-sm text-slate-700 rounded-full text-sm font-medium border border-slate-200 hover:border-blue-300 transition-all">
              {tech}
            </span>
          ))}
        </div> */}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
        <svg
          className="w-6 h-6 text-slate-500"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </div>
    </section>
  );
}
