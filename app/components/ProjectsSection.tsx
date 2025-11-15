'use client';

import { useEffect, useRef } from 'react';

/**
 * ProjectsSection Component
 * 
 * Features:
 * - Responsive grid layout
 * - Hover animations with scale and shadow effects
 * - Ghibli-inspired color palette
 * - Scroll reveal animations
 * - Project cards with descriptions and tags
 */

interface Project {
  id: number;
  title: string;
  description: string;
  technologies: string[];
  color: string;
  icon: string;
  link?: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: 'E-Commerce Platform',
    description:
      'A full-stack e-commerce solution with real-time inventory, payment integration, and admin dashboard.',
    technologies: ['Next.js', 'Node.js', 'MongoDB', 'Stripe'],
    color: 'from-blue-100 to-cyan-100',
    icon: '🛍️',
  },
  {
    id: 2,
    title: 'Task Management App',
    description:
      'Collaborative task management with real-time updates, team collaboration features, and beautiful UI.',
    technologies: ['React', 'Firebase', 'Tailwind CSS'],
    color: 'from-green-100 to-emerald-100',
    icon: '✅',
  },
  {
    id: 3,
    title: 'Weather Dashboard',
    description:
      'Beautiful weather app with location-based forecasts, interactive maps, and smooth animations.',
    technologies: ['React', 'OpenWeather API', 'D3.js'],
    color: 'from-purple-100 to-pink-100',
    icon: '🌤️',
  },
  {
    id: 4,
    title: 'DevOps Automation',
    description:
      'Cloud infrastructure automation with Docker, Kubernetes, and CI/CD pipelines for seamless deployment.',
    technologies: ['Docker', 'Kubernetes', 'AWS', 'GitHub Actions'],
    color: 'from-amber-100 to-orange-100',
    icon: '⚙️',
  },
];

export default function ProjectsSection() {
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

    // Observe all project cards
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
      className="py-28 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50 via-white to-slate-50 relative overflow-hidden"
      id="projects"
    >
      {/* Decorative background elements */}
      <div className="absolute top-40 left-0 w-96 h-96 bg-indigo-200 rounded-full opacity-8 blur-3xl"></div>
      <div className="absolute bottom-40 right-0 w-80 h-80 bg-blue-200 rounded-full opacity-8 blur-3xl"></div>

      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-20 scroll-reveal visible">
          <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Featured Work</p>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6">
            Projects I'm Proud Of
          </h2>
          <p className="text-slate-600 mb-8 text-lg max-w-2xl mx-auto">
            A selection of recent projects showcasing my expertise in full-stack development and modern architecture
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-blue-600 to-indigo-600 mx-auto rounded-full"></div>
        </div>

        {/* Projects grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-16">
          {projects.map((project) => (
            <div
              key={project.id}
              ref={(el) => {
                if (el && !cardsRef.current.includes(el)) {
                  cardsRef.current.push(el);
                }
              }}
              className="scroll-reveal group h-full"
            >
              {/* Project card */}
              <div
                className={`bg-linear-to-br ${project.color} rounded-3xl p-8 h-full border border-slate-200 border-opacity-50 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-3 cursor-pointer relative overflow-hidden group/card`}
              >
                {/* Animated background glow on hover */}
                <div className="absolute inset-0 bg-white opacity-0 group-hover/card:opacity-20 transition-opacity duration-300"></div>

                {/* Content */}
                <div className="relative z-10">
                  {/* Icon and title */}
                  <div className="flex items-start gap-4 mb-6">
                    <span className="text-5xl group-hover/card:scale-125 transition-transform duration-300">{project.icon}</span>
                    <h3 className="text-2xl font-black text-slate-900 leading-tight">
                      {project.title}
                    </h3>
                  </div>

                  {/* Description */}
                  <p className="text-slate-700 mb-8 leading-relaxed text-base">
                    {project.description}
                  </p>

                  {/* Technology tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-2 bg-white bg-opacity-50 text-slate-700 rounded-lg text-xs font-bold hover:bg-opacity-80 transition-all duration-300 border border-white border-opacity-50"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* View project link */}
                  <a
                    href={project.link || '#'}
                    className="inline-flex items-center text-blue-600 font-black hover:text-indigo-600 transition-all duration-300 group/link"
                  >
                    Explore Project
                    <svg
                      className="w-5 h-5 ml-3 group-hover/link:translate-x-2 transition-transform duration-300"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={3}
                        d="M9 5l7 7m0 0l-7 7m7-7H5"
                      />
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View all projects button */}
        <div className="text-center scroll-reveal">
          <a
            href="#"
            className="inline-block px-10 py-5 bg-linear-to-r from-blue-600 to-indigo-600 text-white rounded-full font-black text-lg hover:shadow-2xl transition-all duration-300 transform hover:scale-105 border border-blue-700 border-opacity-50"
          >
            See All Projects →
          </a>
        </div>
      </div>
    </section>
  );
}
