import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const stats = [
  { value: '150+', label: 'Projects Delivered' },
  { value: '8+', label: 'Years Experience' },
  { value: '40+', label: 'Happy Clients' },
  { value: '12', label: 'Design Awards' },
];

export default function About() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="relative py-28 px-6 md:px-12 overflow-hidden">
      {/* Background gradient blob */}
      <div className="absolute -top-40 -left-40 w-96 h-96 rounded-full pointer-events-none"
        style={{ background: 'rgba(109,40,217,0.08)', filter: 'blur(100px)' }} />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 xl:gap-24 items-start">

          {/* ---- LEFT: Text ---- */}
          <div>
            <motion.p
              className="text-sm md:text-base tracking-[0.4em] uppercase mb-6 font-semibold"
              style={{ color: '#8b5cf6' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              About Us
            </motion.p>

            <motion.h2
              className="text-4xl md:text-5xl font-heading font-bold leading-tight text-white mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              We Craft<br />
              <span className="text-gradient">Future-Proof</span>{' '}Brands
            </motion.h2>

            <motion.p
              className="text-white/50 text-base leading-relaxed mb-5"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              We are a team of visionary designers, developers, and strategists
              obsessed with building digital experiences that matter. Every pixel
              has a purpose, every interaction tells a story.
            </motion.p>

            <motion.p
              className="text-white/35 text-sm leading-relaxed mb-10"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.3 }}
            >
              From early-stage startups to global enterprises, we partner with
              ambitious companies to transform their digital presence and unlock
              new growth through striking, thoughtful design.
            </motion.p>

            <motion.a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-4 text-base md:text-lg pb-1 transition-all hover:gap-6"
              style={{ color: '#8b5cf6', borderBottom: '1px solid rgba(139,92,246,0.4)' }}
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
            >
              Our Services <span className="text-2xl">→</span>
            </motion.a>
          </div>

          {/* ---- RIGHT: Philosophy card + Stats ---- */}
          <div className="flex flex-col gap-6">

            {/* Philosophy card */}
            <motion.div
              className="rounded-3xl p-10 md:p-12"
              style={{
                background: 'rgba(255,255,255,0.04)',
                border: '1px solid rgba(139,92,246,0.3)',
              }}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.15 }}
            >
              <p className="text-xs text-white/40 uppercase tracking-widest mb-4">Our Philosophy</p>
              <p className="text-lg md:text-xl font-heading font-bold text-white leading-snug">
                "Design is not just what it looks like — it's how it works."
              </p>
              <p className="text-white/30 text-sm mt-4">— Domicon Studio</p>
            </motion.div>

            {/* Stats grid — 2x2 */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="rounded-2xl p-6 md:p-8 flex flex-col justify-between min-h-[110px]"
                  style={{
                    background: 'rgba(255,255,255,0.04)',
                    border: '1px solid rgba(255,255,255,0.08)',
                  }}
                  initial={{ opacity: 0, y: 25 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + i * 0.08 }}
                  whileHover={{ borderColor: 'rgba(139,92,246,0.4)' }}
                >
                  {/* Number — clamp font size so it never overflows */}
                  <p
                    className="font-heading font-bold leading-none text-gradient"
                    style={{ fontSize: 'clamp(1.8rem, 4vw, 2.5rem)' }}
                  >
                    {stat.value}
                  </p>
                  <p className="text-xs text-white/40 mt-2 leading-snug">{stat.label}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
