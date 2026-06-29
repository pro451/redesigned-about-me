import { motion } from 'framer-motion';
import { useInView } from './useInView';

export default function SectionDivider({ color = 'from-primary to-accent' }: { color?: string }) {
  const { ref, isInView } = useInView(0.5);

  return (
    <div ref={ref as React.RefObject<HTMLDivElement>} className="max-w-6xl mx-auto px-5 py-2">
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={isInView ? { scaleX: 1, opacity: 1 } : {}}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className={`h-px bg-gradient-to-r ${color} from-transparent via-primary/20 to-transparent`}
        style={{ originX: 0.5 }}
      />
    </div>
  );
}
