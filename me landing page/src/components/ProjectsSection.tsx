import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { ExternalLink, FolderGit2, Star, ArrowUpRight, Layers, Database, Globe } from 'lucide-react';
import { useRef, useState } from 'react';
import { EncryptedText } from '@/components/ui/encrypted-text';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

const projects = [
  {
    title: 'This Full Stack Portfolio',
    description: 'A complete React + Framer Motion application with animations, components, and state management. Built entirely through vibe coding with AI. Proof that full stack is possible without writing traditional code.',
    tags: ['React', 'Full Stack', 'Vibe Coded', 'Framer Motion'],
    gradient: 'from-primary to-grape',
    bg: 'bg-primary/5',
    featured: true,
    link: 'https://github.com/pro451',
    icon: <Layers className="w-6 h-6" />,
  },
  {
    title: 'Full Stack Web Apps',
    description: 'Complete applications with React frontends, Node.js backends, database integrations, and user authentication. The entire stack, deployed and working.',
    tags: ['Node.js', 'Database', 'Auth', 'API'],
    gradient: 'from-accent to-mint',
    bg: 'bg-accent/5',
    featured: true,
    link: 'https://github.com/pro451',
    icon: <Database className="w-6 h-6" />,
  },
  {
    title: 'AI-Powered Creations',
    description: 'Various projects showcasing what is possible when you combine creative vision with AI coding tools. From web apps to interactive experiences.',
    tags: ['AI-Built', 'Creative', 'Experimental'],
    gradient: 'from-rose to-coral',
    bg: 'bg-rose/5',
    featured: false,
    link: 'https://github.com/pro451',
    icon: <Globe className="w-6 h-6" />,
  },
  {
    title: 'More Coming Soon',
    description: 'Always building, always shipping. Full stack applications, side projects, and experiments. Follow my GitHub to see what I vibe-code next.',
    tags: ['Stay Tuned', 'Full Stack', 'Innovation'],
    gradient: 'from-sky to-blue-500',
    bg: 'bg-sky/5',
    featured: false,
    link: 'https://github.com/pro451',
    icon: <FolderGit2 className="w-6 h-6" />,
  },
];

function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [transform, setTransform] = useState('');

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    const rotateX = ((y - centerY) / centerY) * -8;
    const rotateY = ((x - centerX) / centerX) * 8;
    setTransform(`perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.03, 1.03, 1.03)`);
  };

  const handleMouseLeave = () => {
    setTransform('perspective(1000px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)');
  };

  return (
    <div ref={cardRef} className={className} style={{ transform, transition: 'transform 0.4s cubic-bezier(0.23, 1, 0.32, 1)' }} onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      {children}
    </div>
  );
}

export default function ProjectsSection() {
  const { ref, isInView } = useInView(0.1);

  return (
    <section id="projects" className="relative py-28 px-5" ref={ref}>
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
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-xs font-bold tracking-widest uppercase mb-4"
          >
            <EncryptedText text="Full Stack Projects" revealDelayMs={50} encryptedClassName="text-primary/40 font-mono" revealedClassName="text-primary" />
          </motion.span>
          <h2 className="text-4xl sm:text-6xl font-black text-gray-900 mb-4">
            My <span className="gradient-text-animated">Projects</span>
          </h2>
          <motion.div initial={{ width: 0 }} animate={isInView ? { width: 96 } : {}} transition={{ delay: 0.4, duration: 0.8 }} className="h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 50, rotateX: 10 }}
              animate={isInView ? { opacity: 1, y: 0, rotateX: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.15, ease: [0.22, 1, 0.36, 1] }}
            >
              <TiltCard className="h-full">
                <a href={p.link} target="_blank" rel="noopener noreferrer" data-hover
                  className={`block h-full bg-white/80 backdrop-blur-xl rounded-3xl p-7 border border-gray-100 hover:border-primary/20 transition-all duration-500 group shadow-lg hover:shadow-2xl relative overflow-hidden ${p.bg}`}>
                  {p.featured && (
                    <div className="absolute top-5 right-5 flex items-center gap-1 px-3 py-1.5 rounded-full bg-amber-100 text-amber-700 text-xs font-bold shadow-sm">
                      <Star className="w-3 h-3" fill="currentColor" />
                      Featured
                    </div>
                  )}
                  <motion.div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${p.gradient} flex items-center justify-center mb-5 text-white shadow-lg group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`} whileHover={{ rotate: -12 }}>
                    {p.icon}
                  </motion.div>
                  <h3 className="text-xl font-black text-gray-900 mb-2 flex items-center gap-2 group-hover:text-primary transition-colors">
                    {p.title}
                    <ArrowUpRight className="w-5 h-5 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1 group-hover:-translate-y-1 text-primary" />
                  </h3>
                  <p className="text-gray-500 text-sm leading-relaxed mb-5">{p.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {p.tags.map(tag => (
                      <span key={tag} className="px-3 py-1.5 rounded-full text-xs font-semibold bg-gray-100 text-gray-600 border border-gray-200/50 group-hover:bg-primary/10 group-hover:text-primary group-hover:border-primary/20 transition-all duration-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                </a>
              </TiltCard>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 1 }} className="text-center mt-14">
          <motion.a href="https://github.com/pro451" target="_blank" rel="noopener noreferrer" data-hover whileHover={{ scale: 1.05, y: -3 }} whileTap={{ scale: 0.95 }}
            className="inline-flex items-center gap-3 px-8 py-4 rounded-2xl border-2 border-gray-200 text-gray-700 font-bold text-lg hover:border-primary/40 hover:bg-white/80 transition-all shadow-lg shadow-gray-200/30 hover:shadow-xl">
            <GithubIcon className="w-5 h-5" />
            See All Full Stack Projects
            <ExternalLink className="w-4 h-4" />
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
}
