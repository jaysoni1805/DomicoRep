import { useRef, useState } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: 'James Whitfield',
    role: 'CEO, Nebula Finance',
    text: "Domicon transformed our brand entirely. The new site has a conversion rate 3x higher than before. Their attention to detail and premium aesthetic is unmatched.",
    rating: 5,
    initial: 'J',
  },
  {
    name: 'Aria Patel',
    role: 'Founder, Aether Studio',
    text: "Working with Domicon was a seamless experience. They understood our vision immediately and executed it flawlessly. The 3D animations they built are simply breathtaking.",
    rating: 5,
    initial: 'A',
  },
  {
    name: 'Marcus Chen',
    role: 'Head of Product, Luminary AI',
    text: "The team at Domicon brings a rare combination of artistic vision and technical mastery. Our app redesign won two design awards. Couldn't be happier.",
    rating: 5,
    initial: 'M',
  },
  {
    name: 'Sofia Reynolds',
    role: 'CMO, Solaris Energy',
    text: "Domicon elevated our digital presence to match our ambition. The new platform feels premium, fast, and intuitive. Exceptional team, exceptional results.",
    rating: 5,
    initial: 'S',
  },
];

export default function Testimonials() {
  const [current, setCurrent] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  const prev = () => setCurrent((p) => (p - 1 + testimonials.length) % testimonials.length);
  const next = () => setCurrent((p) => (p + 1) % testimonials.length);

  return (
    <section id="testimonials" className="relative py-28 px-6 md:px-12">
      <div
        className="absolute inset-x-0 top-0 bottom-0 pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(109,40,217,0.07) 0%, transparent 70%)' }}
      />

      <div className="max-w-4xl mx-auto" ref={ref}>
        {/* Header */}
        <div className="text-center mb-14">
          <motion.p
            className="text-sm md:text-base tracking-[0.4em] uppercase mb-6 font-semibold"
            style={{ color: '#8b5cf6' }}
            initial={{ opacity: 0, y: 20 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
          >
            Client Words
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl font-heading font-bold leading-tight text-white"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            What Our{' '}
            <span className="text-gradient">Clients Say</span>
          </motion.h2>
        </div>

        {/* Testimonial card */}
        <motion.div
          className="relative overflow-hidden rounded-3xl p-12 md:p-16 lg:p-20"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: '1px solid rgba(255,255,255,0.10)',
          }}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25 }}
        >
          {/* Decorative big quote */}
          <div
            className="absolute top-4 left-7 font-heading leading-none select-none pointer-events-none"
            style={{ fontSize: '7rem', color: 'rgba(139,92,246,0.08)' }}
          >
            "
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.35, ease: 'easeInOut' }}
              className="relative z-10"
            >
              {/* Stars */}
              <div className="flex gap-1 mb-7">
                {Array.from({ length: testimonials[current].rating }).map((_, i) => (
                  <Star key={i} size={15} style={{ fill: '#8b5cf6', color: '#8b5cf6' }} />
                ))}
              </div>

              {/* Quote */}
              <p className="text-xl md:text-2xl text-white/75 leading-relaxed mb-12 italic">
                "{testimonials[current].text}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center text-base font-bold text-white shrink-0"
                  style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}
                >
                  {testimonials[current].initial}
                </div>
                <div>
                  <p className="font-semibold text-white text-sm">{testimonials[current].name}</p>
                  <p className="text-xs text-white/40 mt-0.5">{testimonials[current].role}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>

        {/* Controls */}
        <div className="flex items-center justify-between mt-8">
          {/* Dots */}
          <div className="flex gap-2 items-center">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                style={{
                  height: '6px',
                  borderRadius: '9999px',
                  transition: 'all 0.3s',
                  width: i === current ? '24px' : '6px',
                  background: i === current ? '#8b5cf6' : 'rgba(255,255,255,0.25)',
                  border: 'none',
                  cursor: 'pointer',
                }}
              />
            ))}
          </div>

          {/* Arrows */}
          <div className="flex gap-3">
            {[{ action: prev, Icon: ChevronLeft }, { action: next, Icon: ChevronRight }].map(
              ({ action, Icon }, i) => (
                <button
                  key={i}
                  onClick={action}
                  className="w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300"
                  style={{
                    border: '1px solid rgba(255,255,255,0.15)',
                    color: 'rgba(255,255,255,0.5)',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.color = 'white';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.4)';
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.5)';
                    (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)';
                  }}
                >
                  <Icon size={18} />
                </button>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
