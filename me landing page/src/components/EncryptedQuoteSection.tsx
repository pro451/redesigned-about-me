import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { EncryptedText } from '@/components/ui/encrypted-text';
import { Quote } from 'lucide-react';

const quotes = [
  { text: "Frontend. Backend. Database.", delay: 45 },
  { text: "The entire stack.", delay: 40 },
  { text: "Zero traditional code.", delay: 35 },
];

export default function EncryptedQuoteSection() {
  const { ref, isInView } = useInView(0.3);

  return (
    <section ref={ref} className="relative py-24 px-5 overflow-hidden">
      <motion.div
        className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.03] to-transparent"
        initial={{ opacity: 0 }}
        animate={isInView ? { opacity: 1 } : {}}
        transition={{ duration: 1 }}
      />

      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.6, type: 'spring' }}
          className="mb-6"
        >
          <Quote className="w-12 h-12 text-primary/20 mx-auto" />
        </motion.div>

        <div className="space-y-1">
          {quotes.map((q, i) => (
            <motion.p
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.2 + i * 0.4, duration: 0.6 }}
              className={`${i === 1 ? 'text-4xl sm:text-5xl lg:text-6xl font-black' : i === 2 ? 'text-3xl sm:text-4xl lg:text-5xl font-bold' : 'text-2xl sm:text-3xl lg:text-4xl font-bold text-gray-500'}`}
            >
              <EncryptedText
                text={q.text}
                revealDelayMs={q.delay}
                encryptedClassName="text-gray-300 font-mono"
                revealedClassName={i === 0 ? 'text-gray-500' : 'gradient-text-animated'}
              />
            </motion.p>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 1.8, duration: 0.6 }}
          className="mt-8 text-sm text-gray-400 font-mono tracking-wider"
        >
          <EncryptedText
            text="- Hanshik Raj Nagula, Full Stack Vibe Coder"
            revealDelayMs={40}
            encryptedClassName="text-gray-300"
            revealedClassName="text-primary/60 font-semibold"
          />
        </motion.div>
      </div>
    </section>
  );
}
