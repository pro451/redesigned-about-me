import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function BigTextReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  const x1 = useTransform(scrollYProgress, [0, 1], ['0%', '-15%']);
  const x2 = useTransform(scrollYProgress, [0, 1], ['-10%', '5%']);
  const opacity = useTransform(scrollYProgress, [0, 0.3, 0.7, 1], [0, 1, 1, 0]);

  return (
    <div ref={containerRef} className="py-20 overflow-hidden relative">
      <motion.div style={{ opacity }} className="space-y-4">
        <motion.div style={{ x: x1 }} className="flex items-center whitespace-nowrap">
          <span className="text-[5rem] sm:text-[8rem] lg:text-[12rem] font-black text-transparent leading-none select-none"
            style={{ WebkitTextStroke: '2px rgba(108, 92, 231, 0.15)' }}>
            FULL STACK &bull; VIBE CODER &bull; HANSHIK RAJ &bull;
          </span>
        </motion.div>
        <motion.div style={{ x: x2 }} className="flex items-center whitespace-nowrap">
          <span className="text-[5rem] sm:text-[8rem] lg:text-[12rem] font-black gradient-text-animated leading-none opacity-10 select-none">
            FRONTEND &bull; BACKEND &bull; DATABASE &bull; SHIPPED &bull;
          </span>
        </motion.div>
      </motion.div>
    </div>
  );
}
