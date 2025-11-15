'use client';

import { useState, useRef, useEffect } from 'react';

/**
 * ContactSection Component
 * 
 * Features:
 * - Clean contact form with validation
 * - Ghibli-style icons
 * - Glow effect on submit button
 * - Smooth animations
 * - Responsive design
 * - Contact info cards with social links
 */

interface ContactForm {
  name: string;
  email: string;
  message: string;
}

// ---- IMPORT REACT ICONS ----
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";

// // ---- SOCIAL ICONS ARRAY ----
// const socials = [
//   { icon: <FaGithub />, label: "GitHub", link: "#" },
//   { icon: <FaLinkedin />, label: "LinkedIn", link: "#" },
//   { icon: <FaXTwitter />, label: "Twitter", link: "#" },
//   { icon: <FaInstagram />, label: "Instagram", link: "#" },
// ];

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactForm>({
    name: '',
    email: '',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Scroll reveal for contact section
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

    if (formRef.current) observer.observe(formRef.current);

    return () => {
      if (formRef.current) observer.unobserve(formRef.current);
    };
  }, []);

  // Handle form input changes
  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Handle form submission
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsLoading(true);

    // Simulate form submission
    setTimeout(() => {
      setIsSubmitted(true);
      setIsLoading(false);
      setFormData({ name: '', email: '', message: '' });

      // Hide success message after 3 seconds
      setTimeout(() => {
        setIsSubmitted(false);
      }, 3000);
    }, 1000);
  };

  return (
    <section
      ref={sectionRef}
      className="py-28 px-4 sm:px-6 lg:px-8 bg-linear-to-b from-blue-50 via-white to-slate-50 relative overflow-hidden"
      id="contact"
    >
      {/* Decorative background */}
      <div className="absolute top-40 right-20 w-96 h-96 bg-indigo-300 rounded-full opacity-8 blur-3xl"></div>
      <div className="absolute bottom-40 left-20 w-80 h-80 bg-blue-300 rounded-full opacity-8 blur-3xl"></div>

      <div className="max-w-7xl mx-auto">
        {/* Section heading */}
        <div className="text-center mb-20 scroll-reveal visible">
          <p className="text-blue-600 font-bold uppercase tracking-widest text-sm mb-4">Let's Connect</p>
          <h2 className="text-5xl sm:text-6xl font-black text-slate-900 mb-6">
            Ready to Build Something Great?
          </h2>
          <p className="text-slate-600 text-lg max-w-2xl mx-auto">
            Get in touch and let's discuss how we can create amazing digital experiences together
          </p>
          <div className="w-24 h-1 bg-linear-to-r from-purple-600 to-pink-600 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Contact content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
          {/* Contact information cards */}
          <div className="space-y-6 scroll-reveal visible">
            <h3 className="text-3xl font-black text-slate-900 mb-12">
              Get In Touch 👋
            </h3>

            {/* Email contact card */}
            <a
              href="mailto:nandani@example.com"
              className="flex items-start gap-5 p-6 bg-white bg-opacity-70 backdrop-blur-md rounded-2xl border border-slate-200 border-opacity-50 hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
            >
              <div className="text-4xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300"></div>
              <div className="flex-1">
                <h4 className="font-black text-slate-900 mb-2 text-lg">Email</h4>
                <p className="text-slate-600 hover:text-blue-600 transition-colors font-semibold">
                  techfixbyte.tfb@gmail.com
                </p>
              </div>
            </a>

            {/* Phone contact card */}
            <a
              href="tel:+1234567890"
              className="flex items-start gap-5 p-6 bg-white bg-opacity-70 backdrop-blur-md rounded-2xl border border-slate-200 border-opacity-50 hover:shadow-xl transition-all duration-300 transform hover:scale-105 group"
            >
              <div className="text-4xl group-hover:scale-125 group-hover:rotate-12 transition-transform duration-300">📱</div>
              <div className="flex-1">
                <h4 className="font-black text-slate-900 mb-2 text-lg">Phone</h4>
                <p className="text-slate-600 hover:text-pink-600 transition-colors font-semibold">
                  +91 8169543651
                </p>
              </div>
            </a>

            {/* Location card */}
            <div className="flex items-start gap-5 p-6 bg-white bg-opacity-70 backdrop-blur-md rounded-2xl border border-slate-200 border-opacity-50 hover:shadow-xl transition-all duration-300">
              <div className="text-4xl">📍</div>
              <div className="flex-1">
                <h4 className="font-black text-slate-900 mb-2 text-lg">Location</h4>
                <p className="text-slate-600 font-semibold">Mumbai, India </p>
              </div>
            </div>

            {/* Social links */}
            <div className="pt-4">
              <h4 className="font-black text-slate-900 mb-5 text-lg">Follow Me</h4>
              <div className="flex gap-4">
                {[
                  { icon: <FaGithub className="text-black" />, label: "GitHub", link: "#" },
                  { icon: <FaLinkedin className="text-blue-600" />, label: "LinkedIn", link: "#" },
                  { icon: <FaXTwitter className="text-black" />, label: "Twitter", link: "#" },
                  { icon: <FaInstagram className="text-pink-500" />, label: "Instagram", link: "#" },
                  // { icon: <FaGithub />, label: 'GitHub', link: '#' },
                  // { icon: <FaLinkedin />, label: 'LinkedIn', link: '#' },
                  // { icon: <FaXTwitter />, label: 'Twitter', link: '#' },
                  // { icon: <FaInstagram />, label: 'Instagram', link: '#' },
                  // { icon: '🐙', label: 'GitHub', link: '#' },
                  // { icon: '🔗', label: 'LinkedIn', link: '#' },
                  // { icon: '𝕏', label: 'Twitter', link: '#' },
                  // { icon: '📸', label: 'Instagram', link: '#' },
                ].map((social) => (
                  <a
                    key={social.label}
                    href={social.link}
                    // className="w-14 h-14 flex items-center justify-center bg-linear-to-br from-blue-100 to-indigo-100 rounded-full text-2xl hover:shadow-lg transition-all duration-300 transform hover:scale-125 hover:-rotate-12 border border-blue-300 border-opacity-30"
                    className="w-14 h-14 flex items-center justify-center 
           bg-linear-to-br from-blue-100 to-indigo-100 
           rounded-full text-3xl text-slate-700
           hover:text-slate-900
           hover:shadow-lg transition-all duration-300 
           transform hover:scale-125 hover:-rotate-12 
           border border-blue-300 border-opacity-30"
                    title={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div
            ref={formRef}
            className="scroll-reveal"
          >
            <form
              onSubmit={handleSubmit}
              className="bg-white bg-opacity-80 backdrop-blur-md rounded-3xl p-10 shadow-2xl border border-blue-200 border-opacity-30"
            >
              <h3 className="text-2xl font-black text-slate-900 mb-8">Send me a message</h3>

              {/* Name input */}
              <div className="mb-7">
                <label
                  htmlFor="name"
                  className="block text-sm font-black text-slate-900 mb-3 uppercase tracking-wider"
                >
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-blue-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 font-semibold text-slate-900"
                />
              </div>

              {/* Email input */}
              <div className="mb-7">
                <label
                  htmlFor="email"
                  className="block text-sm font-black text-slate-900 mb-3 uppercase tracking-wider"
                >
                  Your Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-blue-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 font-semibold text-slate-900"
                />
              </div>

              {/* Message textarea */}
              <div className="mb-8">
                <label
                  htmlFor="message"
                  className="block text-sm font-black text-slate-900 mb-3 uppercase tracking-wider"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={4}
                  required
                  className="w-full px-5 py-4 bg-slate-50 border-2 border-blue-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 resize-none font-semibold text-slate-900"
                ></textarea>
              </div>

              {/* Submit button with glow effect */}
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-5 rounded-full font-black text-white text-lg transition-all duration-300 transform hover:scale-105 uppercase tracking-wider ${
                  isLoading
                    ? 'bg-slate-400 cursor-not-allowed'
                    : 'glow-button bg-linear-to-r from-purple-600 via-pink-600 to-purple-600 hover:shadow-2xl'
                }`}
              >
                {isLoading ? (
                  <span className="flex items-center justify-center gap-3">
                    <span className="animate-spin">⏳</span> Sending...
                  </span>
                ) : (
                  <span>✨ Send Message ✨</span>
                )}
              </button>

              {/* Success message */}
              {isSubmitted && (
                <div className="mt-6 p-5 bg-linear-to-r from-green-100 to-emerald-100 border-2 border-green-400 rounded-xl text-green-900 font-black text-center animate-bounce">
                  🎉 Message sent successfully! I'll get back to you soon.
                </div>
              )}
            </form>
          </div>
          
        </div>
      </div>
    </section>
  );
}
