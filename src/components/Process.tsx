import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

const steps = [
  {
    number: '01',
    title: 'Discovery',
    description: 'We deep-dive into your brand, audience, competitors, and goals to build a clear strategic foundation.',
  },
  {
    number: '02',
    title: 'Strategy',
    description: 'Our team maps out a creative and technical roadmap tailored to your vision and timelines.',
  },
  {
    number: '03',
    title: 'Design',
    description: 'High-fidelity prototypes and visual systems that express your brand with precision and beauty.',
  },
  {
    number: '04',
    title: 'Develop',
    description: 'Rock-solid, performant code built with modern technologies and best practices.',
  },
  {
    number: '05',
    title: 'Launch',
    description: 'Smooth deployment with QA, analytics, performance checks, and post-launch support.',
  },
];

function Step({ step, index }: { step: (typeof steps)[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-70px' });

  return (
    <motion.div
      ref={ref}
      className="relative flex gap-7 items-start group"
      initial={{ opacity: 0, x: -30 }}
      animate={isInView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1 }}
    >
      {/* Circle + connector line */}
      <div className="flex flex-col items-center shrink-0">
        <div
          className="w-10 h-10 rounded-full flex items-center justify-center text-xs font-bold font-heading transition-all duration-300 shrink-0"
          style={{
            border: '2px solid #8b5cf6',
            color: '#8b5cf6',
            background: 'transparent',
          }}
          onMouseEnter={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = '#8b5cf6';
            el.style.color = '#fff';
          }}
          onMouseLeave={(e) => {
            const el = e.currentTarget as HTMLElement;
            el.style.background = 'transparent';
            el.style.color = '#8b5cf6';
          }}
        >
          {step.number}
        </div>
        {index < steps.length - 1 && (
          <motion.div
            style={{
              width: '1px',
              background: 'linear-gradient(to bottom, #8b5cf6, transparent)',
              marginTop: '8px',
            }}
            initial={{ height: 0 }}
            animate={isInView ? { height: 72 } : {}}
            transition={{ duration: 0.7, delay: index * 0.12 + 0.3 }}
          />
        )}
      </div>

      {/* Text content */}
      <div className="pb-14">
        <h3 className="text-xl font-heading font-bold text-white mb-2 leading-tight">{step.title}</h3>
        <p className="text-sm text-white/45 leading-relaxed max-w-sm">{step.description}</p>
      </div>
    </motion.div>
  );
}

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="process" className="relative py-28 px-6 md:px-12">
      <div
        className="absolute top-1/2 right-0 w-96 h-96 rounded-full pointer-events-none -translate-y-1/2"
        style={{ background: 'rgba(109,40,217,0.08)', filter: 'blur(120px)' }}
      />

      <div className="max-w-4xl mx-auto flex flex-col items-center">
        {/* Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.p
            className="text-sm md:text-base tracking-[0.4em] uppercase mb-6 font-semibold"
            style={{ color: '#8b5cf6' }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            How We Work
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            A Process Built for <span className="text-gradient">Excellence</span>
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="w-full max-w-2xl mx-auto">
          {steps.map((step, i) => (
            <Step key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
