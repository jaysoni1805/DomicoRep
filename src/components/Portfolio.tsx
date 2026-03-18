import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const projects = [
  {
    title: 'Nebula Finance',
    category: 'Brand Identity & Web',
    image: '/projects/nebula.png',
    number: '01',
  },
  {
    title: 'Aether Studio',
    category: 'Motion Design & 3D',
    image: '/projects/aether.png',
    number: '02',
  },
  {
    title: 'Prism Health',
    category: 'UX / App Design',
    image: '/projects/prism.png',
    number: '03',
  },
  {
    title: 'Solaris Energy',
    category: 'Web Platform & Brand',
    image: '/projects/solaris.png',
    number: '04',
  },
  {
    title: 'Luminary AI',
    category: 'UI Design & Dev',
    image: '/projects/luminary.png',
    number: '05',
  },
  {
    title: 'Vortex Games',
    category: '3D & Gaming UX',
    image: '/projects/vortex.png',
    number: '06',
  },
];

export default function Portfolio() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="work" className="relative py-28 px-6 md:px-12">
      <div
        className="absolute -bottom-40 left-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'rgba(109,40,217,0.08)', filter: 'blur(120px)' }}
      />
      <div className="max-w-7xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="mb-14 text-center">
          <motion.p
            className="text-sm md:text-base tracking-[0.4em] uppercase mb-6 font-semibold"
            style={{ color: '#8b5cf6' }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Our Work
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-heading font-bold text-white max-w-xl mx-auto leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Selected{' '}
            <span className="text-gradient">Projects</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {projects.map((project, i) => (
            <motion.div
              key={project.title}
              className="group relative rounded-2xl overflow-hidden cursor-pointer"
              style={{ aspectRatio: '4/3' }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, delay: i * 0.08 }}
              whileHover={{ scale: 1.02, transition: { duration: 0.25 } }}
            >
              {/* Background */}
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-700 group-hover:scale-110" 
                style={{ backgroundImage: `url(${project.image})` }} 
              />

              {/* Subtle grid pattern overlay */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.08) 1px, transparent 1px)',
                  backgroundSize: '28px 28px',
                }}
              />

              {/* Big project number — faint watermark */}
              <div
                className="absolute top-4 right-5 font-heading font-bold text-white/10 select-none pointer-events-none leading-none"
                style={{ fontSize: 'clamp(3rem, 6vw, 5rem)' }}
              >
                {project.number}
              </div>

              {/* Hover dark overlay */}
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/60 transition-colors duration-400" />

              {/* Content bar at bottom */}
              <div className="absolute bottom-0 left-0 right-0 p-6 flex flex-col items-center text-center">
                <motion.div className="translate-y-1 group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-xs text-white/60 tracking-widest uppercase mb-1">
                    {project.category}
                  </p>
                  <h3 className="text-xl font-heading font-bold text-white leading-tight">
                    {project.title}
                  </h3>
                </motion.div>

                {/* Overlay button */}
                <div className="mt-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span
                    className="inline-flex items-center gap-2 text-xs text-white px-4 py-2 rounded-full"
                    style={{ background: 'rgba(255,255,255,0.15)', backdropFilter: 'blur(6px)', border: '1px solid rgba(255,255,255,0.2)' }}
                  >
                    View Case Study →
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* See all */}
        <motion.div
          className="text-center mt-16"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
        >
          <a
            href="#"
            className="inline-flex items-center gap-3 text-base md:text-lg px-10 py-5 rounded-full font-medium transition-all duration-300"
            style={{ color: 'white', background: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.2)' }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.1)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.4)';
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)';
              (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.2)';
            }}
          >
            View All Projects <span>→</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
