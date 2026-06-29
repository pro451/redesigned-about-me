import { motion } from 'framer-motion';
import { Heart, Code2 } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative py-10 px-5 border-t border-gray-100">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-2 text-sm text-gray-400"
          >
            <Code2 className="w-4 h-4 text-primary" />
            <span>Built with</span>
            <motion.div animate={{ scale: [1, 1.3, 1] }} transition={{ duration: 1.5, repeat: Infinity }}>
              <Heart className="w-4 h-4 text-rose fill-rose" />
            </motion.div>
            <span>& full stack vibes by <span className="text-gray-700 font-bold">Hanshik Raj Nagula</span></span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-sm text-gray-400 font-medium"
          >
            GEMS Wellington Academy, Qatar &bull; {new Date().getFullYear()}
          </motion.div>

          <motion.a
            href="https://github.com/pro451"
            target="_blank"
            rel="noopener noreferrer"
            data-hover
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            whileHover={{ scale: 1.05 }}
            className="text-sm text-gray-400 hover:text-primary transition-colors font-semibold"
          >
            GitHub @pro451
          </motion.a>
        </div>
      </div>
    </footer>
  );
}
