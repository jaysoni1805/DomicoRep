import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Layers, Globe, Smartphone, PenTool, BarChart2, Zap } from 'lucide-react';

const services = [
  {
    icon: PenTool,
    title: 'Brand Identity',
    description:
      'We craft identities that resonate — making your brand unforgettable across every touchpoint.',
    tag: '01',
  },
  {
    icon: Globe,
    title: 'Web Design',
    description:
      'Premium websites designed to convert visitors into loyal customers through elegant UX.',
    tag: '02',
  },
  {
    icon: Layers,
    title: '3D & Motion',
    description:
      'Immersive 3D experiences and micro-animations that make your product stand apart.',
    tag: '03',
  },
  {
    icon: Smartphone,
    title: 'Mobile Apps',
    description:
      'Native and cross-platform apps built with performance and beauty in equal measure.',
    tag: '04',
  },
  {
    icon: BarChart2,
    title: 'Digital Strategy',
    description:
      'Data-driven strategies to amplify reach and drive meaningful, measurable growth.',
    tag: '05',
  },
  {
    icon: Zap,
    title: 'Performance',
    description:
      'Blazing-fast, optimized builds that score perfectly on Core Web Vitals and delight users.',
    tag: '06',
  },
];

function ServiceCard({
  service,
  index,
}: {
  service: (typeof services)[0];
  index: number;
}) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const cardRef = useRef<HTMLDivElement>(null);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = cardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const x = ((e.clientY - rect.top) / rect.height - 0.5) * 12;
    const y = -((e.clientX - rect.left) / rect.width - 0.5) * 12;
    setTilt({ x, y });
  };

  return (
    <motion.div
      ref={cardRef}
      className="group relative rounded-3xl p-8 md:p-10 cursor-default overflow-hidden flex flex-col gap-6"
      style={{
        background: 'rgba(255,255,255,0.04)',
        border: '1px solid rgba(255,255,255,0.08)',
        transform: `perspective(900px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)`,
        transition: 'transform 0.15s ease-out',
        willChange: 'transform',
      }}
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
    >
      {/* Hover glow */}
      <div
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
        style={{ background: 'radial-gradient(circle at 50% 0%, rgba(139,92,246,0.12), transparent 70%)' }}
      />

      {/* Tag number + Icon row */}
      <div className="flex items-start justify-between">
        <div
          className="w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors duration-300"
          style={{ background: 'rgba(139,92,246,0.15)' }}
        >
          <service.icon
            size={20}
            style={{ color: '#8b5cf6' }}
            className="group-hover:scale-110 transition-transform duration-300"
          />
        </div>
        <span className="text-xs font-mono text-white/20 group-hover:text-white/40 transition-colors">
          {service.tag}
        </span>
      </div>

      {/* Text */}
      <h3 className="text-xl font-heading font-bold text-white leading-snug">
        {service.title}
      </h3>
      <p className="text-sm md:text-base text-white/45 leading-relaxed flex-1">
        {service.description}
      </p>

    </motion.div>
  );
}

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <section id="services" className="relative py-28 px-6 md:px-12">
      <div
        className="absolute -top-20 -right-40 w-96 h-96 rounded-full pointer-events-none"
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
            What We Do
          </motion.p>
          <motion.h2
            className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-white leading-tight max-w-none whitespace-nowrap"
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
          >
            Services Built for{' '}
            <span className="text-gradient">Impact</span>
          </motion.h2>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
          {services.map((service, i) => (
            <ServiceCard key={service.title} service={service} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
