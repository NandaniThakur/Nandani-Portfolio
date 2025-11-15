'use client';

import { useEffect, useRef } from 'react';

/**
 * AboutSection Component
 * 
 * Features:
 * - Scroll reveal animation
 * - Soft card layout with Ghibli-inspired styling
 * - Two-column layout with illustration placeholder and bio
 * - Responsive design
 */
export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Intersection Observer for scroll-reveal animation
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1 }
    );

    // Observe all cards
    cardsRef.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      cardsRef.current.forEach((card) => {
        if (card) observer.unobserve(card);
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-white via-slate-50 to-blue-50 relative overflow-hidden"
      id="about"
    >
      {/* Decorative floating elements */}
      <div className="absolute top-32 right-20 w-96 h-96 bg-blue-200 rounded-full opacity-8 blur-3xl"></div>
      <div className="absolute bottom-32 left-20 w-80 h-80 bg-indigo-200 rounded-full opacity-8 blur-3xl"></div>

      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-20 scroll-reveal visible">
          <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">About Me</p>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6">
            Crafting Digital Excellence
          </h2>
          <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        {/* Content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Illustration placeholder card */}
          <div
            ref={(el) => {
              if (el && !cardsRef.current.includes(el)) {
                cardsRef.current.push(el);
              }
            }}
            className="scroll-reveal"
          >
            <div className="relative group">
              {/* Enhanced illustrated placeholder */}
              <div className="bg-linear-to-br from-blue-100 via-slate-100 to-indigo-100 rounded-3xl p-12 aspect-square flex items-center justify-center relative overflow-hidden border border-blue-200 border-opacity-40 shadow-xl">
                {/* Decorative elements */}
                <div className="absolute top-8 right-8 text-5xl animate-bounce" style={{ animationDelay: '0s' }}>🍃</div>
                <div className="absolute bottom-8 left-8 text-5xl animate-bounce" style={{ animationDelay: '1s' }}>🌸</div>
                <div className="absolute top-1/2 -right-10 text-7xl opacity-15">✨</div>

                {/* Placeholder content */}
                <div className="text-center z-10">
                  <p className="text-6xl mb-2">👩🏻💻</p>
                  <p className="text-slate-600 font-semibold text-lg">
                    Building the future
                  </p>
                </div>
              </div>

              {/* Hover glow effect */}
              <div className="absolute inset-0 bg-linear-to-br from-blue-400 to-indigo-400 rounded-3xl opacity-0 group-hover:opacity-15 blur-2xl transition-opacity duration-300"></div>
            </div>
          </div>

          {/* Bio and details card */}
          <div
            ref={(el) => {
              if (el && !cardsRef.current.includes(el)) {
                cardsRef.current.push(el);
              }
            }}
            className="scroll-reveal"
          >
            <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-3xl p-10 shadow-xl hover:shadow-2xl transition-all duration-300 border border-blue-200 border-opacity-30">
              <h3 className="text-3xl font-black text-slate-900 mb-8">
                Hey there! 👋
              </h3>

              <p className="text-slate-700 mb-6 leading-relaxed text-lg">
                I'm a passionate full-stack developer with expertise in building modern, scalable web applications. 
                With deep knowledge of DevOps and cloud infrastructure, I bridge beautiful design with robust engineering.
              </p>

              <p className="text-slate-700 mb-8 leading-relaxed text-lg">
                I'm driven by solving complex problems elegantly and creating experiences that delight users. 
                When not coding, you'll find me exploring new technologies or learning from the creative world around me.
              </p>

              {/* Skills list */}
              <div className="mb-8">
                <h4 className="font-black text-slate-900 mb-4 text-lg">Core Expertise:</h4>
                <div className="grid grid-cols-3 gap-3">
                  {[
                    '⚛️ React & Next.js',
                    '🔷 TypeScript',
                    '🎨 Tailwind CSS',
                    '🟢 Node.js',
                    '🐳 Docker & K8s',
                    '☁️ AWS & Cloud',
                    '⚙️ CI/CD Pipelines',
                    '🛠️ DevOps Practices',
                    '🗄️ Databases (SQL & NoSQL)' ,
                  ].map((skill, idx) => (
                    <div
                      key={idx}
                      className="px-4 py-3 bg-linear-to-r from-blue-100 to-indigo-100 text-slate-700 rounded-xl text-sm font-bold hover:from-blue-200 hover:to-indigo-200 transition-all duration-300 transform hover:scale-105 cursor-default border border-blue-300 border-opacity-30"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>

              {/* CTA link */}
              <a
                href="https://drive.google.com/file/d/1hbsvGNkoE-RhZIL-TX902zmdJMTvjLY3/view?usp=sharing"
                className="inline-block px-8 py-4 text-blue-600 font-black text-lg hover:text-indigo-600 transition-colors duration-300 group"
              >
                Explore my resume <span className="group-hover:translate-x-2 inline-block transition-transform duration-300">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
