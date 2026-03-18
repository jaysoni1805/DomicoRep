import { useRef, lazy, Suspense } from 'react';
import { motion, type Variants } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const HeroScene = lazy(() => import('./HeroScene'));

const wordVariants: Variants = {
  hidden: { y: 100, opacity: 0 },
  visible: (i: number) => ({
    y: 0,
    opacity: 1,
    transition: { delay: i * 0.1 + 0.3, duration: 0.9, ease: 'easeOut' },
  }),
};

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  const words1 = ['WE', 'BUILD'];
  const words2 = ['DIGITAL', 'LEGENDS'];

  return (
    <section
      id="hero"
      ref={containerRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      {/* Radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(109,40,217,0.15)_0%,transparent_70%)]" />

      {/* 3D Canvas */}
      <div className="absolute inset-0 opacity-80 pointer-events-none">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
        {/* Eyebrow */}
        <motion.p
          className="text-xs tracking-[0.4em] uppercase text-primary mb-8 font-medium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          Creative Digital Agency
        </motion.p>

        {/* Heading line 1 */}
        <div className="overflow-hidden mb-1">
          <div className="flex justify-center gap-5 flex-wrap">
            {words1.map((word, i) => (
              <motion.h1
                key={word}
                custom={i}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
                className="text-[clamp(4rem,12vw,9rem)] font-heading font-bold leading-none tracking-tight text-white"
              >
                {word}
              </motion.h1>
            ))}
          </div>
        </div>

        {/* Heading line 2 */}
        <div className="overflow-hidden mb-8">
          <div className="flex justify-center gap-5 flex-wrap">
            {words2.map((word, i) => (
              <motion.h1
                key={word}
                custom={i + 2}
                initial="hidden"
                animate="visible"
                variants={wordVariants}
                className={`text-[clamp(4rem,12vw,9rem)] font-heading font-bold leading-none tracking-tight ${
                  i === 1 ? 'text-transparent bg-clip-text bg-gradient-to-r from-violet-400 to-purple-600' : 'text-white'
                }`}
              >
                {word}
              </motion.h1>
            ))}
          </div>
        </div>

        {/* Subtitle */}
        <motion.p
          className="text-base md:text-lg text-white/40 max-w-none mx-auto mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          We craft immersive digital experiences that captivate audiences and drive real results.
        </motion.p>

        {/* CTAs */}
        <motion.div
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.95 }}
        >
          <a
            href="#work"
            onClick={(e) => { e.preventDefault(); document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="group relative flex items-center justify-center w-[80vw] sm:w-auto min-w-[220px] px-8 py-5 bg-[#8b5cf6] rounded-full font-medium text-white text-base md:text-lg overflow-hidden transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
          >
            <span className="relative z-10">View Our Work</span>
            <div className="absolute inset-0 bg-gradient-to-r from-violet-600 to-purple-700 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#about"
            onClick={(e) => { e.preventDefault(); document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' }); }}
            className="flex items-center justify-center w-[80vw] sm:w-auto min-w-[220px] px-8 py-5 border border-white/20 rounded-full font-medium text-white/70 text-base md:text-lg hover:text-white hover:border-white/40 transition-all duration-300"
          >
            Learn More
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/30"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="text-xs tracking-[0.3em] uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ArrowDown size={16} />
        </motion.div>
      </motion.div>
    </section>
  );
}
