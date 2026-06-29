import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { Wand2, Layers, Database, Zap } from 'lucide-react';
import { EncryptedText } from '@/components/ui/encrypted-text';

const highlights = [
  {
    icon: <Layers className="w-6 h-6" />,
    title: 'Full Stack Builder',
    desc: 'Frontend, backend, databases, APIs — I build complete apps from start to finish using AI.',
    gradient: 'from-primary to-grape',
    bg: 'bg-primary/10',
    shadow: 'shadow-primary/20',
  },
  {
    icon: <Wand2 className="w-6 h-6" />,
    title: 'Vibe Coder',
    desc: 'I describe what I want, AI writes it. I direct the vision, AI handles the syntax.',
    gradient: 'from-accent to-mint',
    bg: 'bg-accent/10',
    shadow: 'shadow-accent/20',
  },
  {
    icon: <Database className="w-6 h-6" />,
    title: 'End-to-End Apps',
    desc: 'React frontends, Node backends, databases, auth — the whole stack, built with AI tools.',
    gradient: 'from-sky to-blue-500',
    bg: 'bg-sky/10',
    shadow: 'shadow-sky/20',
  },
  {
    icon: <Zap className="w-6 h-6" />,
    title: 'Ship Fast',
    desc: 'While others write boilerplate, I am already deploying. Speed is my superpower.',
    gradient: 'from-rose to-coral',
    bg: 'bg-rose/10',
    shadow: 'shadow-rose/20',
  },
];

export default function AboutSection() {
  const { ref, isInView } = useInView(0.15);

  return (
    <section id="about" className="relative py-28 px-5" ref={ref}>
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
            <EncryptedText text="Get to Know Me" revealDelayMs={50} encryptedClassName="text-primary/40 font-mono" revealedClassName="text-primary" />
          </motion.span>
          <h2 className="text-4xl sm:text-6xl font-black text-gray-900 mb-4">
            About <span className="gradient-text-animated">Me</span>
          </h2>
          <motion.div initial={{ width: 0 }} animate={isInView ? { width: 96 } : {}} transition={{ delay: 0.4, duration: 0.8 }} className="h-1 bg-gradient-to-r from-primary to-accent mx-auto rounded-full" />
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          <motion.div
            initial={{ opacity: 0, x: -60, rotateY: 15 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-white/70 backdrop-blur-xl rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/40 shine-effect">
              <h3 className="text-2xl font-bold mb-5 text-gray-900">
                Hello! I am <span className="gradient-text-animated">Hanshik Raj Nagula</span>{' '}
                <motion.span animate={{ rotate: [0, 20, -10, 20, 0] }} transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2 }} className="inline-block">👋</motion.span>
              </h3>
              <div className="space-y-4 text-gray-600 leading-relaxed">
                <p>
                  I am a student at <strong className="text-primary font-semibold">GEMS Wellington Academy, Qatar</strong> and
                  I am a <strong className="text-grape font-semibold">Full Stack Vibe Coder</strong>.
                  I do not write traditional code — I use AI to build <strong className="text-accent">complete applications</strong> from frontend to backend.
                </p>
                <p>
                  <strong className="text-gray-800">Frontend?</strong> React, animations, beautiful UIs — done.{' '}
                  <strong className="text-gray-800">Backend?</strong> APIs, databases, authentication — handled.{' '}
                  <strong className="text-gray-800">Deployment?</strong> I ship it. All through the power of AI-assisted development
                  and knowing exactly what I want to build.
                </p>
                <p>
                  This entire full-stack portfolio you are looking at? <strong className="text-primary">Built by a vibe coder.</strong>{' '}
                  I describe the vision, prompt the AI, iterate fast, and ship real products. The future of development is not about
                  memorizing syntax — it is about <strong className="text-gray-800">ideas, direction, and execution</strong>.
                </p>
              </div>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {[
                  { label: 'School', value: 'GEMS Wellington', emoji: '🏫' },
                  { label: 'Location', value: 'Qatar', emoji: '🇶🇦' },
                  { label: 'Stack', value: 'Full Stack', emoji: '⚡' },
                  { label: 'Method', value: 'Vibe Coding', emoji: '✨' },
                ].map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, y: 15 }}
                    animate={isInView ? { opacity: 1, y: 0 } : {}}
                    transition={{ delay: 0.6 + i * 0.1 }}
                    className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gray-50 border border-gray-100"
                  >
                    <span className="text-base">{item.emoji}</span>
                    <div>
                      <div className="text-[10px] text-gray-400 font-medium uppercase tracking-wider">{item.label}</div>
                      <div className="text-xs font-bold text-gray-700">{item.value}</div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 40, scale: 0.9 }}
                animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.12, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ y: -12, scale: 1.04, rotate: i % 2 === 0 ? 1 : -1 }}
                className={`bg-white/80 backdrop-blur-xl rounded-2xl p-5 border border-gray-100
                  hover:border-primary/20 transition-all duration-500 group cursor-default
                  shadow-lg ${item.shadow} hover:shadow-xl`}
              >
                <motion.div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.gradient}
                    flex items-center justify-center mb-4 text-white shadow-lg ${item.shadow}
                    group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
                  whileHover={{ rotate: -12 }}
                >
                  {item.icon}
                </motion.div>
                <h4 className="font-bold text-gray-900 mb-1.5">{item.title}</h4>
                <p className="text-sm text-gray-500 leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
