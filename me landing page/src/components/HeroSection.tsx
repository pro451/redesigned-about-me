import { useEffect, useState, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, MapPin, GraduationCap, Sparkles, Wand2, Layers } from 'lucide-react';
import { EncryptedText } from '@/components/ui/encrypted-text';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

const titles = ['Full Stack Vibe Coder', 'AI-Powered Builder', 'Frontend + Backend', 'Idea to Production', 'Future of Dev'];

function AnimatedName({ text, className, delay = 0 }: { text: string; className?: string; delay?: number }) {
  return (
    <span className={className}>
      {text.split('').map((char, i) => (
        <motion.span
          key={`${char}-${i}`}
          className="letter-hover inline-block"
          initial={{ opacity: 0, y: 80, rotateX: -90 }}
          animate={{ opacity: 1, y: 0, rotateX: 0 }}
          transition={{
            delay: delay + i * 0.04,
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          style={{ display: char === ' ' ? 'inline' : 'inline-block' }}
        >
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function HeroSection() {
  const [titleIdx, setTitleIdx] = useState(0);
  const [displayText, setDisplayText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 500], [0, 150]);
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0]);
  const heroScale = useTransform(scrollY, [0, 400], [1, 0.9]);

  useEffect(() => {
    const cur = titles[titleIdx];
    let timeout: ReturnType<typeof setTimeout>;
    if (!isDeleting && displayText === cur) {
      timeout = setTimeout(() => setIsDeleting(true), 2200);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setTitleIdx(p => (p + 1) % titles.length);
    } else {
      timeout = setTimeout(() => {
        setDisplayText(isDeleting ? cur.substring(0, displayText.length - 1) : cur.substring(0, displayText.length + 1));
      }, isDeleting ? 40 : 90);
    }
    return () => clearTimeout(timeout);
  }, [displayText, isDeleting, titleIdx]);

  const shapes = useMemo(() => {
    const items = [];
    const shapeTypes = ['rounded-full', 'rounded-xl rotate-45', 'rounded-full', 'rounded-2xl rotate-12'];
    const colors = [
      'bg-primary/10', 'bg-accent/10', 'bg-rose/10', 'bg-sky/10',
      'bg-mint/10', 'bg-warm/10', 'bg-grape/10', 'bg-peach/10',
    ];
    for (let i = 0; i < 20; i++) {
      const size = 8 + Math.random() * 40;
      items.push(
        <motion.div
          key={i}
          className={`absolute ${shapeTypes[i % shapeTypes.length]} ${colors[i % colors.length]}`}
          style={{ width: size, height: size, left: `${Math.random() * 100}%`, top: `${Math.random() * 100}%` }}
          animate={{ y: [0, -30 - Math.random() * 40, 0], x: [0, (Math.random() - 0.5) * 60, 0], rotate: [0, 360], scale: [1, 1.2, 1] }}
          transition={{ duration: 8 + Math.random() * 10, repeat: Infinity, ease: 'easeInOut', delay: Math.random() * 5 }}
        />
      );
    }
    return items;
  }, []);

  return (
    <motion.section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{ y: heroY, opacity: heroOpacity, scale: heroScale }}
    >
      <div className="absolute inset-0 pointer-events-none">{shapes}</div>

      <div className="relative z-10 text-center px-5 max-w-5xl mx-auto pt-20">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 30, scale: 0.8 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/80 backdrop-blur-xl
            border border-primary/15 text-sm font-medium shadow-lg shadow-primary/5 mb-8"
        >
          <motion.div animate={{ rotate: [0, 15, -15, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}>
            <Layers className="w-4 h-4 text-primary" />
          </motion.div>
          <EncryptedText
            text="Full Stack Apps. Zero Traditional Coding."
            revealDelayMs={40}
            encryptedClassName="text-gray-400 font-mono"
            revealedClassName="text-gray-600"
          />
          <motion.div animate={{ rotate: [0, -15, 15, 0] }} transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}>
            <Sparkles className="w-4 h-4 text-accent" />
          </motion.div>
        </motion.div>

        {/* Intro */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-lg sm:text-xl mb-3"
        >
          <EncryptedText
            text="Hey there! I am"
            revealDelayMs={70}
            encryptedClassName="text-gray-300 font-mono"
            revealedClassName="text-gray-500 font-medium"
          />
        </motion.div>

        {/* Name */}
        <h1 className="text-5xl sm:text-7xl lg:text-[5.5rem] font-black tracking-tight leading-[1.05] mb-4">
          <AnimatedName text="Hanshik Raj" className="gradient-text-animated block" delay={0.6} />
          <AnimatedName text="Nagula" className="gradient-text-animated block" delay={1.1} />
        </h1>

        {/* School */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="mb-2"
        >
          <EncryptedText
            text="GEMS Wellington Academy, Qatar"
            className="text-sm sm:text-base font-mono tracking-widest uppercase"
            revealDelayMs={40}
            encryptedClassName="text-primary/30"
            revealedClassName="text-primary font-semibold"
          />
        </motion.div>

        {/* Typing animation */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="text-xl sm:text-2xl lg:text-3xl font-light text-gray-400 mb-6 h-10 font-mono"
        >
          <span className="text-primary font-medium">&lt;</span>
          <span className="text-gray-700 font-medium">{displayText}</span>
          <span className="cursor-blink text-primary font-bold">|</span>
          <span className="text-primary font-medium"> /&gt;</span>
        </motion.div>

        {/* Info badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-3 mb-10"
        >
          {[
            { icon: <GraduationCap className="w-4 h-4 text-primary" />, text: 'Student at GEMS Wellington' },
            { icon: <MapPin className="w-4 h-4 text-rose" />, text: 'Doha, Qatar' },
            { icon: <Layers className="w-4 h-4 text-accent" />, text: 'Full Stack' },
            { icon: <Wand2 className="w-4 h-4 text-grape" />, text: 'Vibe Coder' },
          ].map((b, i) => (
            <motion.div
              key={i}
              whileHover={{ scale: 1.05, y: -2 }}
              className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/70 backdrop-blur-xl border border-gray-200/50 text-sm text-gray-600 shadow-sm"
            >
              {b.icon}
              <span>{b.text}</span>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.0, duration: 0.6 }}
          className="flex flex-wrap justify-center gap-4"
        >
          <motion.a
            href="#why-me"
            data-hover
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="group relative px-8 py-4 rounded-2xl bg-gradient-to-r from-primary via-primary-dark to-primary
              text-white font-bold text-base sm:text-lg overflow-hidden
              shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/40 transition-shadow"
          >
            <motion.span className="absolute inset-0 bg-gradient-to-r from-accent to-primary opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            <span className="relative z-10 flex items-center gap-2">
              Why You Should Pick Me
              <motion.span animate={{ x: [0, 5, 0] }} transition={{ duration: 1.5, repeat: Infinity }}>🚀</motion.span>
            </span>
          </motion.a>
          <motion.a
            href="https://github.com/pro451"
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            whileHover={{ scale: 1.05, y: -3 }}
            whileTap={{ scale: 0.97 }}
            className="flex items-center gap-2.5 px-8 py-4 rounded-2xl border-2 border-gray-200
              text-gray-700 font-bold text-base sm:text-lg hover:border-primary/40 hover:bg-white/80
              transition-all shadow-lg shadow-gray-200/50 hover:shadow-xl"
          >
            <GithubIcon className="w-5 h-5" />
            GitHub Profile
          </motion.a>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.4 }}
          className="mt-16 flex justify-center gap-6 sm:gap-12"
        >
          {[
            { value: 'Full', label: 'Stack', color: 'text-primary' },
            { value: '0', label: 'Lines Written', color: 'text-accent' },
            { value: '∞', label: 'Apps Possible', color: 'text-rose' },
          ].map((s, i) => (
            <motion.div
              key={s.label}
              initial={{ scale: 0, rotate: -180 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ delay: 2.5 + i * 0.15, type: 'spring', stiffness: 200 }}
              whileHover={{ scale: 1.15, y: -5 }}
              className="text-center"
            >
              <div className={`text-3xl sm:text-4xl font-black ${s.color}`}>{s.value}</div>
              <div className="text-xs sm:text-sm text-gray-400 mt-1 font-medium">{s.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.a
        href="#about"
        data-hover
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-gray-400 hover:text-primary transition-colors"
      >
        <span className="text-xs tracking-[0.25em] uppercase font-medium">Scroll</span>
        <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 2, repeat: Infinity }}>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.a>
    </motion.section>
  );
}
