'use client';

import { useEffect, useRef } from 'react';

/**
 * ExperienceSection Component
 * 
 * Features:
 * - Timeline layout with Ghibli-inspired vine/leaf styling
 * - Scroll reveal animations
 * - Light animations on scroll
 * - Responsive design with vertical timeline
 */

interface Experience {
  id: number;
  company: string;
  position: string;
  period: string;
  description: string;
  skills: string[];
  icon: string;
}

const experiences: Experience[] = [
  {
    id: 1,
    company: 'Tech Innovations Inc.',
    position: 'Senior Full-Stack Developer',
    period: '2022 - Present',
    description:
      'Leading the development of scalable web applications. Mentored junior developers and improved system performance by 40%.',
    skills: ['React', 'Node.js', 'AWS', 'TypeScript'],
    icon: '🚀',
  },
  {
    id: 2,
    company: 'Creative Web Studio',
    position: 'Full-Stack Developer',
    period: '2020 - 2022',
    description:
      'Built responsive web applications for diverse clients. Implemented CI/CD pipelines and containerized applications.',
    skills: ['Next.js', 'MongoDB', 'Docker', 'DevOps'],
    icon: '🎨',
  },
  {
    id: 3,
    company: 'StartUp Labs',
    position: 'Junior Developer',
    period: '2019 - 2020',
    description:
      'Developed frontend components and fixed bugs. Learned agile methodologies and collaborative development.',
    skills: ['React', 'JavaScript', 'CSS', 'Git'],
    icon: '🌱',
  },
];

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<HTMLDivElement[]>([]);

  useEffect(() => {
    // Intersection Observer for scroll animations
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

    // Observe all experience items
    itemsRef.current.forEach((item) => {
      if (item) observer.observe(item);
    });

    return () => {
      itemsRef.current.forEach((item) => {
        if (item) observer.unobserve(item);
      });
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-28 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-white via-slate-50 to-blue-50 relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-32 right-20 w-96 h-96 bg-indigo-200 rounded-full opacity-8 blur-3xl"></div>
      <div className="absolute bottom-32 left-20 w-80 h-80 bg-blue-200 rounded-full opacity-8 blur-3xl"></div>

      <div className="max-w-5xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-20 scroll-reveal visible">
          <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Career Path</p>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6">
            Professional Journey
          </h2>
          <p className="text-slate-600 text-lg">Growth through experience and continuous learning</p>
          <div className="w-24 h-1 bg-linear-to-r from-green-500 to-indigo-600 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line (on larger screens) */}
          <div className="absolute left-0 lg:left-1/2 top-0 bottom-0 w-1 bg-linear-to-b from-blue-400 via-indigo-400 to-blue-400 opacity-40 lg:transform lg:-translate-x-1/2"></div>

          {/* Timeline items */}
          <div className="space-y-16">
            {experiences.map((exp, index) => (
              <div
                key={exp.id}
                ref={(el) => {
                  if (el && !itemsRef.current.includes(el)) {
                    itemsRef.current.push(el);
                  }
                }}
                className={`scroll-reveal lg:flex lg:items-center ${
                  index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
                }`}
              >
                {/* Content card */}
                <div className={`lg:w-1/2 ${index % 2 === 0 ? 'lg:pr-16' : 'lg:pl-16'}`}>
                  <div className="bg-white bg-opacity-70 backdrop-blur-md rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-blue-200 border-opacity-40 relative">
                    {/* Decorative leaf */}
                    <div className="absolute -top-6 -right-6 text-5xl animate-bounce" style={{ animationDelay: `${index * 0.5}s` }}>🌿</div>

                    {/* Content */}
                    <div>
                      <div className="flex items-start gap-4 mb-3">
                        <span className="text-4xl">{exp.icon}</span>
                        <div>
                          <h3 className="text-2xl font-black text-slate-900">
                            {exp.position}
                          </h3>
                          <p className="text-blue-600 font-bold text-lg mt-1">
                            {exp.company}
                          </p>
                        </div>
                      </div>

                      <p className="text-sm text-slate-500 font-semibold mb-5">📅 {exp.period}</p>

                      <p className="text-slate-700 mb-6 leading-relaxed text-base">
                        {exp.description}
                      </p>

                      {/* Skills tags */}
                      <div className="flex flex-wrap gap-2">
                        {exp.skills.map((skill) => (
                          <span
                            key={skill}
                            className="px-3 py-1 bg-linear-to-r from-blue-100 to-indigo-100 text-blue-700 rounded-lg text-xs font-bold border border-blue-300 border-opacity-30"
                          >
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="lg:w-16 flex justify-center my-8 lg:my-0">
                  <div className="w-5 h-5 bg-linear-to-br from-blue-600 to-indigo-600 rounded-full border-4 border-white shadow-lg relative z-10 lg:sticky lg:top-1/2"></div>
                </div>

                {/* Empty space for alternating layout */}
                <div className="lg:w-1/2"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom decorative element */}
        <div className="text-center mt-16 text-5xl opacity-40">
          🌱
        </div>
      </div>
    </section>
  );
}
