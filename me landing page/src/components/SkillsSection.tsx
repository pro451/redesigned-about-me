import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { useState, useEffect, useRef } from 'react';
import { EncryptedText } from '@/components/ui/encrypted-text';

const categories = [
  {
    title: 'Frontend',
    emoji: '🎨',
    gradient: 'from-primary to-grape',
    skills: [
      { name: 'React / Next.js', level: 88, color: '#61DAFB' },
      { name: 'UI/UX Design', level: 85, color: '#FD79A8' },
      { name: 'Tailwind CSS', level: 90, color: '#06B6D4' },
      { name: 'Animations (Framer)', level: 85, color: '#6C5CE7' },
      { name: 'Responsive Design', level: 92, color: '#00CEC9' },
    ],
  },
  {
    title: 'Backend & Data',
    emoji: '⚙️',
    gradient: 'from-accent to-mint',
    skills: [
      { name: 'Node.js / Express', level: 82, color: '#339933' },
      { name: 'APIs & REST', level: 85, color: '#FF6B6B' },
      { name: 'Databases (SQL/NoSQL)', level: 78, color: '#4479A1' },
      { name: 'Authentication', level: 80, color: '#6C5CE7' },
      { name: 'Cloud Deployment', level: 75, color: '#FF9900' },
    ],
  },
  {
    title: 'AI & Vibe Tools',
    emoji: '🤖',
    gradient: 'from-rose to-coral',
    skills: [
      { name: 'ChatGPT / Claude', level: 96, color: '#6C5CE7' },
      { name: 'AI Prompting', level: 95, color: '#A29BFE' },
      { name: 'Cursor / Copilot', level: 92, color: '#00CEC9' },
      { name: 'Vibe Coding', level: 98, color: '#FD79A8' },
      { name: 'AI Debugging', level: 88, color: '#FDCB6E' },
    ],
  },
];

function AnimatedCounter({ to, duration = 1.5 }: { to: number; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const counted = useRef(false);

  useEffect(() => {
    const obs = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !counted.current) {
        counted.current = true;
        const start = performance.now();
        const animate = (now: number) => {
          const progress = Math.min((now - start) / (duration * 1000), 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          setCount(Math.round(eased * to));
          if (progress < 1) requestAnimationFrame(animate);
        };
        requestAnimationFrame(animate);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [to, duration]);

  return <span ref={ref}>{count}</span>;
}

function SkillBar({ name, level, color, delay }: { name: string; level: number; color: string; delay: number }) {
  const { ref, isInView } = useInView(0.3);

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="mb-5 group">
      <div className="flex justify-between mb-2">
        <span className="text-sm font-semibold text-gray-700 group-hover:text-gray-900 transition-colors">{name}</span>
        <span className="text-sm font-black" style={{ color }}>
          <AnimatedCounter to={level} duration={1.5} />%
        </span>
      </div>
      <div className="h-3 rounded-full bg-gray-100 overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.4, delay, ease: [0.22, 1, 0.36, 1] }}
          className="h-full rounded-full relative overflow-hidden"
          style={{ background: `linear-gradient(90deg, ${color}88, ${color})` }}
        >
          <motion.div
            className="absolute inset-0"
            style={{
              background: 'linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.4) 50%, transparent 100%)',
              backgroundSize: '200% 100%',
            }}
            animate={{ backgroundPosition: ['200% 0', '-200% 0'] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
          />
        </motion.div>
      </div>
    </div>
  );
}

export default function SkillsSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="skills" className="relative py-28 px-5" ref={ref}>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-block px-4 py-1.5 rounded-full bg-accent/10 text-xs font-bold tracking-widest uppercase mb-4"
          >
            <EncryptedText text="Full Stack Capabilities" revealDelayMs={45} encryptedClassName="text-accent/40 font-mono" revealedClassName="text-accent" />
          </motion.span>
          <h2 className="text-4xl sm:text-6xl font-black text-gray-900 mb-4">
            My <span className="gradient-text-animated">Skills</span>
          </h2>
          <motion.div initial={{ width: 0 }} animate={isInView ? { width: 96 } : {}} transition={{ delay: 0.4, duration: 0.8 }} className="h-1 bg-gradient-to-r from-accent to-primary mx-auto rounded-full" />
          <p className="text-gray-500 max-w-xl mx-auto mt-4 text-base">
            Frontend, backend, databases, deployment — I build <span className="text-primary font-semibold">complete full-stack applications</span> using AI as my coding partner.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {categories.map((cat, ci) => (
            <motion.div
              key={cat.title}
              initial={{ opacity: 0, y: 50, rotateX: 15 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.7, delay: ci * 0.2, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -8 }}
              className="bg-white/80 backdrop-blur-xl rounded-3xl p-7 border border-gray-100 shadow-xl shadow-gray-200/30 shine-effect group"
            >
              <div className="flex items-center gap-3 mb-7">
                <motion.span className="text-3xl" whileHover={{ scale: 1.3, rotate: 15 }} transition={{ type: 'spring' }}>
                  {cat.emoji}
                </motion.span>
                <h3 className="text-xl font-black text-gray-900">{cat.title}</h3>
              </div>
              {cat.skills.map((s, si) => (
                <SkillBar key={s.name} {...s} delay={ci * 0.2 + si * 0.08} />
              ))}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
