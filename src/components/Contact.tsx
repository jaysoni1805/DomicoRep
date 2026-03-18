import { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Mail, MapPin, Phone, Send } from 'lucide-react';

/* ---- Floating label input ---- */
function FloatingInput({
  label,
  type = 'text',
  name,
}: {
  label: string;
  type?: string;
  name: string;
}) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');
  const isActive = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        style={{
          position: 'absolute',
          left: '1rem',
          pointerEvents: 'none',
          transition: 'all 0.25s',
          top: isActive ? '0.45rem' : '0.95rem',
          fontSize: isActive ? '0.65rem' : '0.875rem',
          color: isActive ? '#8b5cf6' : 'rgba(255,255,255,0.35)',
          letterSpacing: isActive ? '0.05em' : 'normal',
        }}
      >
        {label}
      </label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        autoComplete="off"
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.04)',
          border: focused
            ? '1px solid #8b5cf6'
            : '1px solid rgba(255,255,255,0.10)',
          borderRadius: '0.75rem',
          paddingTop: '1.6rem',
          paddingBottom: '0.65rem',
          paddingLeft: '1rem',
          paddingRight: '1rem',
          color: 'white',
          fontSize: '0.875rem',
          outline: 'none',
          transition: 'border-color 0.25s, box-shadow 0.25s',
          boxShadow: focused ? '0 0 0 2px rgba(139,92,246,0.15)' : 'none',
        }}
      />
    </div>
  );
}

/* ---- Floating label textarea ---- */
function FloatingTextarea({ label, name }: { label: string; name: string }) {
  const [focused, setFocused] = useState(false);
  const [value, setValue] = useState('');
  const isActive = focused || value.length > 0;

  return (
    <div className="relative">
      <label
        style={{
          position: 'absolute',
          left: '1rem',
          pointerEvents: 'none',
          transition: 'all 0.25s',
          top: isActive ? '0.55rem' : '1rem',
          fontSize: isActive ? '0.65rem' : '0.875rem',
          color: isActive ? '#8b5cf6' : 'rgba(255,255,255,0.35)',
          zIndex: 1,
        }}
      >
        {label}
      </label>
      <textarea
        name={name}
        rows={5}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          width: '100%',
          background: 'rgba(255,255,255,0.04)',
          border: focused
            ? '1px solid #8b5cf6'
            : '1px solid rgba(255,255,255,0.10)',
          borderRadius: '0.75rem',
          paddingTop: '2rem',
          paddingBottom: '0.75rem',
          paddingLeft: '1rem',
          paddingRight: '1rem',
          color: 'white',
          fontSize: '0.875rem',
          outline: 'none',
          resize: 'none',
          transition: 'border-color 0.25s, box-shadow 0.25s',
          boxShadow: focused ? '0 0 0 2px rgba(139,92,246,0.15)' : 'none',
        }}
      />
    </div>
  );
}

const contactInfo = [
  { icon: Mail, label: 'Email', value: 'hello@domicon.co' },
  { icon: Phone, label: 'Phone', value: '+1 (555) 000-0000' },
  { icon: MapPin, label: 'Location', value: 'San Francisco, CA' },
];

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative py-32 px-6 md:px-12">
      <div
        className="absolute -top-20 right-0 w-80 h-80 rounded-full pointer-events-none"
        style={{ background: 'rgba(109,40,217,0.08)', filter: 'blur(120px)' }}
      />

      <div className="max-w-7xl mx-auto" ref={ref}>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">

          {/* ---- Left: Heading + info ---- */}
          <div>
            <motion.p
              className="text-sm md:text-base tracking-[0.4em] uppercase mb-6 font-semibold"
              style={{ color: '#8b5cf6' }}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6 }}
            >
              Get In Touch
            </motion.p>

            <motion.h2
              className="text-4xl md:text-5xl font-heading font-bold text-white leading-tight mb-6"
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Let's Build{' '}
              <span className="text-gradient">Something Great</span>
            </motion.h2>

            <motion.p
              className="text-sm text-white/40 mb-12 leading-relaxed max-w-md"
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              Have a project in mind? Let's connect and discuss how we can bring
              your vision to life. We typically respond within 24 hours.
            </motion.p>

            <div className="flex flex-col gap-6">
              {contactInfo.map((item, i) => (
                <motion.div
                  key={item.label}
                  className="flex items-center gap-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + i * 0.1 }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0"
                    style={{ background: 'rgba(139,92,246,0.15)' }}
                  >
                    <item.icon size={17} style={{ color: '#8b5cf6' }} />
                  </div>
                  <div>
                    <p className="text-xs text-white/30 uppercase tracking-wider mb-0.5">
                      {item.label}
                    </p>
                    <p className="text-sm text-white/75">{item.value}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ---- Right: Form ---- */}
          <motion.div
            className="rounded-2xl p-8 md:p-10"
            style={{
              background: 'rgba(255,255,255,0.04)',
              border: '1px solid rgba(255,255,255,0.08)',
            }}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FloatingInput label="Your Name" name="name" />
                <FloatingInput label="Email Address" name="email" type="email" />
              </div>

              <FloatingInput label="Subject" name="subject" />
              <FloatingTextarea label="Your Message" name="message" />

              <motion.button
                type="submit"
                className="w-full py-5 rounded-xl font-semibold text-white text-base md:text-lg flex items-center justify-center gap-3 transition-colors duration-300 mt-2"
                style={{ background: '#8b5cf6' }}
                whileHover={{ backgroundColor: '#7c3aed' }}
                whileTap={{ scale: 0.98 }}
              >
                {sent ? (
                  <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>
                    ✓ Message Sent!
                  </motion.span>
                ) : (
                  <>
                    Send Message
                    <Send
                      size={15}
                      className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform"
                    />
                  </>
                )}
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
