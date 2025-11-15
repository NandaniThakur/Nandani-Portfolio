'use client';

// ---- IMPORT REACT ICONS ----
import { FaGithub, FaLinkedin, FaInstagram } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";


/**
 * Footer Component
 * 
 * Simple and elegant footer with Ghibli aesthetic
 */
export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-linear-to-r from-slate-950 via-slate-900 to-slate-950 py-16 px-4 sm:px-6 lg:px-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-12 mb-12">
          {/* Brand section */}
          <div className="text-center sm:text-left">
            <h3 className="text-2xl font-black text-white mb-3">
              ✨ Nandani
            </h3>
            <p className="text-slate-400 font-semibold">
              Full-Stack Developer & DevOps Engineer
            </p>
            <p className="text-slate-500 text-sm mt-2">
              Building beautiful digital experiences
            </p>
          </div>

          {/* Quick links */}
          {/* <div className="text-center">
            <h4 className="font-black text-white mb-4 text-lg uppercase tracking-wider">Quick Links</h4>
            <div className="space-y-3">
              {[
                { label: 'About', href: '#' },
                { label: 'Projects', href: '#projects' },
                { label: 'Contact', href: '#contact' },
              ].map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="block text-slate-400 hover:text-blue-400 transition-colors font-semibold text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div> */}

          {/* Social links */}
          <div className="text-center sm:text-right">
            <h4 className="font-black text-white mb-4 text-lg uppercase tracking-wider">Connect</h4>
            <div className="flex justify-center sm:justify-end gap-4">
              {[
                // { icon: '🐙', label: 'GitHub', link: '#' },
                // { icon: '🔗', label: 'LinkedIn', link: '#' },
                // { icon: '𝕏', label: 'Twitter', link: '#' },
                // { icon: '📸', label: 'Instagram', link: '#' },
                { icon: <FaGithub className="text-white" />, label: "GitHub", link: "#" },
                { icon: <FaLinkedin className="text-blue-600" />, label: "LinkedIn", link: "#" },
                { icon: <FaXTwitter className="text-white" />, label: "Twitter", link: "#" },
                { icon: <FaInstagram className="text-pink-500" />, label: "Instagram", link: "#" },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.link}
                  title={social.label}
                  className="text-2xl hover:scale-125 transition-transform duration-300 opacity-80 hover:opacity-100"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="border-t border-slate-800 pt-4 text-center">
          <p className="text-slate-500 text-sm font-semibold">
            © {currentYear} Nandani. Crafted with <span className="text-pink-500">💚</span> and passion for excellence.
          </p>
          {/*   */}
        </div>
      </div>
    </footer>
  );
}
