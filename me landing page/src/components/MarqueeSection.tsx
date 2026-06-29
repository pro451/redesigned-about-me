import { motion } from 'framer-motion';
import { useInView } from './useInView';

const row1 = ['Full Stack', 'React', 'Node.js', 'APIs', 'Databases', 'Auth', 'AI Coding', 'Tailwind', 'Framer Motion', 'TypeScript', 'Deployment', 'GitHub'];
const row2 = ['Vibe Coding', 'ChatGPT', 'Claude', 'Cursor', 'Copilot', 'Prompt Engineering', 'Fast Shipping', 'End-to-End Apps', 'Frontend', 'Backend', 'UI/UX', 'Innovation'];

export default function MarqueeSection() {
  const { ref, isInView } = useInView(0.2);

  return (
    <motion.section
      ref={ref}
      initial={{ opacity: 0 }}
      animate={isInView ? { opacity: 1 } : {}}
      transition={{ duration: 1 }}
      className="py-16 overflow-hidden relative"
    >
      <div className="mb-4 flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee flex gap-4 shrink-0">
          {[...row1, ...row1].map((item, i) => (
            <div key={`a${i}`} className="px-6 py-3 rounded-full bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 text-sm font-semibold text-primary whitespace-nowrap hover:from-primary/15 hover:to-accent/15 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-primary/10">
              {item}
            </div>
          ))}
        </div>
        <div className="animate-marquee flex gap-4 shrink-0 ml-4" aria-hidden>
          {[...row1, ...row1].map((item, i) => (
            <div key={`b${i}`} className="px-6 py-3 rounded-full bg-gradient-to-r from-primary/5 to-accent/5 border border-primary/10 text-sm font-semibold text-primary whitespace-nowrap">
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="animate-marquee-reverse flex gap-4 shrink-0">
          {[...row2, ...row2].map((item, i) => (
            <div key={`c${i}`} className="px-6 py-3 rounded-full bg-gradient-to-r from-rose/5 to-warm/10 border border-rose/10 text-sm font-semibold text-rose whitespace-nowrap hover:from-rose/15 hover:to-warm/20 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-rose/10">
              {item}
            </div>
          ))}
        </div>
        <div className="animate-marquee-reverse flex gap-4 shrink-0 ml-4" aria-hidden>
          {[...row2, ...row2].map((item, i) => (
            <div key={`d${i}`} className="px-6 py-3 rounded-full bg-gradient-to-r from-rose/5 to-warm/10 border border-rose/10 text-sm font-semibold text-rose whitespace-nowrap">
              {item}
            </div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
