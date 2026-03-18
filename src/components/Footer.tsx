
import { Github, Twitter, Linkedin, Instagram } from 'lucide-react';

const socials = [
  { icon: Twitter, href: '#', label: 'Twitter' },
  { icon: Instagram, href: '#', label: 'Instagram' },
  { icon: Linkedin, href: '#', label: 'LinkedIn' },
  { icon: Github, href: '#', label: 'GitHub' },
];

const footerLinks = [
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-16 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-10 mb-12">
          {/* Logo */}
          <div>
            <h3 className="text-2xl font-heading font-bold tracking-widest uppercase text-white mb-2">
              DOMICON
            </h3>
            <p className="text-white/30 text-sm max-w-xs">
              Premium digital experiences for ambitious brands.
            </p>
          </div>

          {/* Links */}
          <nav className="flex flex-wrap gap-6">
            {footerLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  const id = link.href.slice(1);
                  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="text-sm text-white/40 hover:text-white transition-colors tracking-wider"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Socials */}
          <div className="flex gap-3">
            {socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                aria-label={social.label}
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-white/40 hover:text-white hover:border-white/40 transition-all"
              >
                <social.icon size={16} />
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/5 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-white/25">
            © {new Date().getFullYear()} Domicon Studio. All rights reserved.
          </p>
          <p className="text-sm text-white/25">
            Crafted with{' '}
            <span className="text-primary">♥</span>
            {' '}by the Domicon Team
          </p>
        </div>
      </div>
    </footer>
  );
}
