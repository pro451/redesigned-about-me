import { motion } from 'framer-motion';

export default function MeshGradientBg() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      {/* Base gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#F8F9FF] via-[#F0F4FF] to-[#FFF5F7]" />

      {/* Morphing blobs */}
      <motion.div
        className="absolute -top-32 -left-32 w-[700px] h-[700px] blob opacity-[0.18]"
        style={{ background: 'linear-gradient(135deg, #A29BFE, #74B9FF)' }}
        animate={{
          x: [0, 80, -40, 0],
          y: [0, -50, 40, 0],
          scale: [1, 1.15, 0.95, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-1/3 -right-40 w-[600px] h-[600px] blob opacity-[0.15]"
        style={{ background: 'linear-gradient(135deg, #FD79A8, #FDCB6E)' }}
        animate={{
          x: [0, -60, 30, 0],
          y: [0, 50, -30, 0],
          scale: [1.1, 0.9, 1.2, 1.1],
        }}
        transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-40 left-1/3 w-[550px] h-[550px] blob opacity-[0.12]"
        style={{ background: 'linear-gradient(135deg, #00CEC9, #55EFC4)' }}
        animate={{
          x: [0, 50, -70, 0],
          y: [0, -40, 60, 0],
          scale: [0.9, 1.2, 1, 0.9],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute top-2/3 left-1/4 w-[400px] h-[400px] blob opacity-[0.1]"
        style={{ background: 'linear-gradient(135deg, #6C5CE7, #FD79A8)' }}
        animate={{
          x: [0, -30, 60, 0],
          y: [0, 70, -20, 0],
          scale: [1, 0.85, 1.15, 1],
          rotate: [0, 90, 180, 360],
        }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Grain overlay */}
      <div className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
}
