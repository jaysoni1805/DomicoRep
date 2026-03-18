import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = ['About', 'Services', 'Work', 'Process', 'Contact'];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    setMenuOpen(false);
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <motion.nav
        className="fixed top-0 left-0 right-0 z-50 px-6 md:px-12 py-5"
        style={{
          backdropFilter: scrolled ? `blur(12px)` : 'none',
        }}
      >
        {scrolled && (
          <motion.div
            className="absolute inset-0 bg-black/40 border-b border-white/5"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
          />
        )}
        <div className="relative flex items-center justify-between max-w-7xl mx-auto">
          <motion.a
            href="#"
            className="text-xl font-heading font-bold tracking-widest uppercase text-white"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
          >
            DOMICON
          </motion.a>

          {/* Desktop Links */}
          <motion.ul
            className="hidden md:flex items-center gap-10"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            {navLinks.map((link) => (
              <li key={link}>
                <button
                  onClick={() => scrollTo(link)}
                  className="text-sm text-white/60 hover:text-white transition-colors tracking-widest uppercase font-light cursor-pointer"
                >
                  {link}
                </button>
              </li>
            ))}
          </motion.ul>

          {/* CTA */}
          <motion.a
            href="#contact"
            className="hidden md:inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/20 text-sm text-white/80 hover:bg-white/10 hover:text-white transition-all duration-300"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            onClick={(e) => { e.preventDefault(); scrollTo('contact'); }}
          >
            Get in Touch
          </motion.a>

          {/* Hamburger */}
          <button
            className="md:hidden text-white z-60"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <motion.div
        className="fixed inset-0 z-40 bg-[#050505] flex flex-col items-center justify-center md:hidden"
        initial={{ opacity: 0, y: '-100%' }}
        animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: '-100%' }}
        transition={{ duration: 0.5, ease: [0.43, 0.13, 0.23, 0.96] }}
      >
        <ul className="flex flex-col items-center gap-10">
          {navLinks.map((link, i) => (
            <motion.li
              key={link}
              initial={{ opacity: 0, y: 30 }}
              animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ delay: 0.1 + i * 0.07 }}
            >
              <button
                onClick={() => scrollTo(link)}
                className="text-3xl font-heading uppercase text-white hover:text-primary transition-colors"
              >
                {link}
              </button>
            </motion.li>
          ))}
        </ul>
      </motion.div>
    </>
  );
}
