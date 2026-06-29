import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from './useInView';
import {
  Zap, Users, Lightbulb, Clock, TrendingUp, Shield,
  Award, HeartHandshake, Layers, Flame, ChevronRight
} from 'lucide-react';
import { EncryptedText } from '@/components/ui/encrypted-text';

const reasons = [
  {
    icon: <Layers className="w-7 h-7" />,
    title: 'True Full Stack',
    short: 'I build complete apps — frontend, backend, databases, the works.',
    long: "I do not just make pretty UIs. I build complete applications with React frontends, Node backends, database integrations, authentication, and deployment. The entire stack, end to end, shipped and working. All through AI-powered vibe coding.",
    gradient: 'from-primary to-grape',
    bg: 'bg-primary/50',
    border: 'border-primary/20',
    text: 'text-primary',
  },
  {
    icon: <Lightbulb className="w-7 h-7" />,
    title: 'I Think Different',
    short: 'Fresh ideas and unique perspectives others overlook.',
    long: "I do not think like a traditional coder because I am not one. That is my advantage. I see problems from a user's perspective, think about how things should feel, and come up with ideas that pure coders often miss. Every team needs someone who thinks differently.",
    gradient: 'from-amber-400 to-orange-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-600',
  },
  {
    icon: <TrendingUp className="w-7 h-7" />,
    title: 'Future of Development',
    short: 'AI-first development is the future. I am already there.',
    long: "The industry is shifting. AI-assisted full-stack development is becoming the standard. Companies want people who can think, create, and leverage tools to ship fast. I am already operating in this paradigm. Picking me means your team is future-ready.",
    gradient: 'from-purple-400 to-pink-500',
    bg: 'bg-purple-50',
    border: 'border-purple-200',
    text: 'text-purple-600',
  },
  {
    icon: <Users className="w-7 h-7" />,
    title: 'Ultimate Team Player',
    short: 'I communicate, collaborate, and lift the whole team.',
    long: "Great teams are not just about technical skills. They need people who communicate well, support others, and bring positive energy. I am that person. I can bridge the gap between ideas and execution, and I make everyone around me better.",
    gradient: 'from-blue-400 to-cyan-500',
    bg: 'bg-blue-50',
    border: 'border-blue-200',
    text: 'text-blue-600',
  },
  {
    icon: <Zap className="w-7 h-7" />,
    title: 'Ship at Lightning Speed',
    short: 'Full stack apps in days, not months. AI is my accelerator.',
    long: "While traditional developers spend weeks on boilerplate, I am already deploying full-stack applications. I iterate fast, fix bugs fast, add features fast. Speed to production is my superpower, and AI makes it possible.",
    gradient: 'from-green-400 to-emerald-500',
    bg: 'bg-green-50',
    border: 'border-green-200',
    text: 'text-green-600',
  },
  {
    icon: <HeartHandshake className="w-7 h-7" />,
    title: 'Honest & Authentic',
    short: 'I am upfront about how I work. No pretending.',
    long: "I do not pretend to manually write every line. I am honest about using AI as my co-pilot. But that honesty is a strength. I know my approach, I know my strengths, and I am transparent. You can always trust what I say and how I work.",
    gradient: 'from-teal-400 to-cyan-500',
    bg: 'bg-teal-50',
    border: 'border-teal-200',
    text: 'text-teal-600',
  },
  {
    icon: <Shield className="w-7 h-7" />,
    title: 'Resilient Problem Solver',
    short: 'When I hit a wall, I find creative ways around it.',
    long: "Building full-stack apps with AI means constant problem-solving. APIs fail, code breaks, things do not work. But I have learned to debug, iterate, and find solutions creatively. That resilience and resourcefulness translates to any challenge.",
    gradient: 'from-rose-400 to-red-500',
    bg: 'bg-rose-50',
    border: 'border-rose-200',
    text: 'text-rose-600',
  },
  {
    icon: <Flame className="w-7 h-7" />,
    title: 'Unstoppable Passion',
    short: 'My love for building and tech is genuine and deep.',
    long: "Technology excites me every single day. I stay up late building full-stack projects, exploring new AI tools, and learning what is possible. This is not a phase. It is who I am. That kind of genuine passion fuels everything I do.",
    gradient: 'from-orange-400 to-red-500',
    bg: 'bg-orange-50',
    border: 'border-orange-200',
    text: 'text-orange-600',
  },
  {
    icon: <Clock className="w-7 h-7" />,
    title: 'Reliable & Committed',
    short: 'When I say I will ship it, consider it shipped.',
    long: "I show up, I follow through, and I deliver working applications. When I commit to a project, I give it everything. I meet deadlines, I communicate proactively, and I take ownership of the entire stack. You can count on me.",
    gradient: 'from-pink-400 to-rose-500',
    bg: 'bg-pink-50',
    border: 'border-pink-200',
    text: 'text-pink-600',
  },
  {
    icon: <Award className="w-7 h-7" />,
    title: 'Hungry to Prove Myself',
    short: 'Give me a chance and I will exceed every expectation.',
    long: "I know I am not the traditional pick. That is exactly why I will work harder than anyone else. I have something to prove, and that hunger drives me. Give me a spot on the team and I will ship full-stack apps that blow your mind.",
    gradient: 'from-amber-400 to-yellow-500',
    bg: 'bg-amber-50',
    border: 'border-amber-200',
    text: 'text-amber-600',
  },
];

function ReasonCard({ reason, index, isInView }: { reason: typeof reasons[0]; index: number; isInView: boolean }) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 60, scale: 0.85, rotateY: -15 }}
      animate={isInView ? { opacity: 1, y: 0, scale: 1, rotateY: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -14, scale: 1.03 }}
      onClick={() => setExpanded(!expanded)}
      className={`bg-white/80 backdrop-blur-xl rounded-2xl p-6 border ${reason.border}
        hover:border-opacity-50 transition-all duration-500 group cursor-pointer relative overflow-hidden
        shadow-lg hover:shadow-2xl`}
    >
      <div className="absolute -top-2 -right-2 text-[5rem] font-black text-gray-100/60 leading-none select-none
        group-hover:text-gray-100 transition-all duration-500 group-hover:scale-110">
        {String(index + 1).padStart(2, '0')}
      </div>

      <motion.div className={`absolute inset-0 ${reason.bg} opacity-0 group-hover:opacity-40 transition-opacity duration-500 rounded-2xl`} />

      <div className="relative z-10">
        <motion.div
          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${reason.gradient}
            flex items-center justify-center mb-4 text-white shadow-lg
            group-hover:scale-110 group-hover:rotate-6 transition-all duration-500`}
          whileHover={{ rotate: -12 }}
        >
          {reason.icon}
        </motion.div>

        <h3 className="text-lg font-black text-gray-900 mb-2 transition-all flex items-center gap-2">
          {reason.title}
          <motion.div animate={{ x: expanded ? 0 : [0, 4, 0] }} transition={{ duration: 1.5, repeat: expanded ? 0 : Infinity }}>
            <ChevronRight className={`w-4 h-4 ${reason.text} transition-transform duration-300 ${expanded ? 'rotate-90' : ''}`} />
          </motion.div>
        </h3>

        <AnimatePresence mode="wait">
          {expanded ? (
            <motion.p key="long" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="text-sm text-gray-600 leading-relaxed">
              {reason.long}
            </motion.p>
          ) : (
            <motion.p key="short" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-sm text-gray-500 leading-relaxed">
              {reason.short}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

export default function WhyMeSection() {
  const { ref, isInView } = useInView(0.05);

  return (
    <section id="why-me" className="relative py-28 px-5" ref={ref}>
      <div className="max-w-6xl mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="text-center mb-8"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.5 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-block px-4 py-1.5 rounded-full bg-rose/10 text-xs font-bold tracking-widest uppercase mb-4"
          >
            <EncryptedText text="The Big Question" revealDelayMs={45} encryptedClassName="text-rose/40 font-mono" revealedClassName="text-rose" />
          </motion.span>
          <h2 className="text-4xl sm:text-6xl font-black text-gray-900 mb-4">
            Why <span className="gradient-text-animated">Should You Pick Me?</span>
          </h2>
          <motion.div initial={{ width: 0 }} animate={isInView ? { width: 96 } : {}} transition={{ delay: 0.4, duration: 0.8 }} className="h-1 bg-gradient-to-r from-rose to-primary mx-auto rounded-full mb-6" />
          <p className="text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            A full-stack vibe coder who builds complete apps without traditional coding?{' '}
            Here are <span className="text-gray-900 font-bold">10 reasons</span> why that makes me{' '}
            <span className="text-primary font-bold">exactly what your team needs</span>.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-14">
          {reasons.map((reason, i) => (
            <ReasonCard key={reason.title} reason={reason} index={i} isInView={isInView} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="gradient-border inline-block">
            <div className="px-10 py-8 bg-white rounded-[1.15rem] text-center">
              <motion.p className="text-3xl font-black text-gray-900 mb-3" animate={{ scale: [1, 1.02, 1] }} transition={{ duration: 3, repeat: Infinity }}>
                Full Stack. Zero Traditional Code. 🤯
              </motion.p>
              <p className="text-gray-500 mb-6 text-lg">
                This entire website is proof. Check my GitHub for more!
              </p>
              <motion.a
                href="https://github.com/pro451"
                target="_blank"
                rel="noopener noreferrer"
                data-hover
                whileHover={{ scale: 1.07, y: -3 }}
                whileTap={{ scale: 0.95 }}
                className="inline-flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-primary to-accent text-white font-bold text-lg shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/40 transition-shadow"
              >
                View My GitHub
                <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1, repeat: Infinity }}>&rarr;</motion.span>
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
