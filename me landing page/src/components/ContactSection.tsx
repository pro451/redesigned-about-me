import { motion } from 'framer-motion';
import { useInView } from './useInView';
import { Mail, MapPin, GraduationCap, ExternalLink, Send, Sparkles } from 'lucide-react';
import { EncryptedText } from '@/components/ui/encrypted-text';

function GithubIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor">
      <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
    </svg>
  );
}

export default function ContactSection() {
  const { ref, isInView } = useInView(0.15);

  const contactItems = [
    { icon: <GraduationCap className="w-5 h-5" />, label: 'School', value: 'GEMS Wellington Academy, Qatar', color: 'text-primary', bg: 'bg-primary/10' },
    { icon: <MapPin className="w-5 h-5" />, label: 'Location', value: 'Doha, Qatar', color: 'text-rose', bg: 'bg-rose/10' },
    { icon: <GithubIcon className="w-5 h-5" />, label: 'GitHub', value: 'github.com/pro451', color: 'text-gray-800', bg: 'bg-gray-100', link: 'https://github.com/pro451' },
    { icon: <Mail className="w-5 h-5" />, label: 'Status', value: 'Ready to connect!', color: 'text-mint', bg: 'bg-mint/10' },
  ];

  return (
    <section id="contact" className="relative py-28 px-5" ref={ref}>
      <div className="max-w-5xl mx-auto relative z-10">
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
            className="inline-block px-4 py-1.5 rounded-full bg-mint/10 text-mint text-xs font-bold tracking-widest uppercase mb-4"
          >
            <EncryptedText
              text="Let Us Connect"
              revealDelayMs={55}
              encryptedClassName="text-mint/40 font-mono"
              revealedClassName="text-mint"
            />
          </motion.span>
          <h2 className="text-4xl sm:text-6xl font-black text-gray-900 mb-4">
            Get In <span className="gradient-text-animated">Touch</span>
          </h2>
          <motion.div
            initial={{ width: 0 }}
            animate={isInView ? { width: 96 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="h-1 bg-gradient-to-r from-accent to-mint mx-auto rounded-full"
          />
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 items-stretch">
          {/* Contact info */}
          <motion.div
            initial={{ opacity: 0, x: -50, rotateY: 10 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="bg-white/80 backdrop-blur-xl rounded-3xl p-8 border border-gray-100 shadow-xl shadow-gray-200/30 h-full">
              <h3 className="text-xl font-black text-gray-900 mb-6 flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                Contact Info
              </h3>
              <div className="space-y-3">
                {contactItems.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -20 }}
                    animate={isInView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.4 + i * 0.1 }}
                    whileHover={{ x: 6, scale: 1.02 }}
                    className="flex items-center gap-4 p-4 rounded-2xl hover:bg-gray-50 transition-all group"
                  >
                    <div className={`w-11 h-11 rounded-xl ${item.bg} ${item.color} flex items-center justify-center
                      group-hover:scale-110 transition-transform`}>
                      {item.icon}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-400 font-semibold uppercase tracking-wider">{item.label}</div>
                      {item.link ? (
                        <a href={item.link} target="_blank" rel="noopener noreferrer"
                          className="text-sm font-bold text-gray-800 hover:text-primary transition-colors flex items-center gap-1">
                          {item.value} <ExternalLink className="w-3 h-3" />
                        </a>
                      ) : (
                        <div className="text-sm font-bold text-gray-800">{item.value}</div>
                      )}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* CTA card */}
          <motion.div
            initial={{ opacity: 0, x: 50, rotateY: -10 }}
            animate={isInView ? { opacity: 1, x: 0, rotateY: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="gradient-border h-full">
              <div className="bg-white rounded-[1.15rem] p-8 h-full flex flex-col justify-center items-center text-center">
                <motion.div
                  animate={{ y: [0, -15, 0], rotate: [0, 5, -5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="text-7xl mb-5"
                >
                  🚀
                </motion.div>
                <h3 className="text-2xl font-black text-gray-900 mb-3">
                  Full Stack Vibe Coder Ready! ⚡
                </h3>
                <p className="text-gray-500 mb-8 leading-relaxed max-w-sm">
                  Frontend, backend, the whole stack — built with AI and shipped fast.
                  Let me join your team and I will deliver complete applications that work!
                </p>
                <div className="space-y-3 w-full max-w-xs">
                  <motion.a
                    href="https://github.com/pro451"
                    target="_blank"
                    rel="noopener noreferrer"
                    data-hover
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-2xl
                      bg-gradient-to-r from-primary to-accent text-white font-bold
                      shadow-xl shadow-primary/25 hover:shadow-2xl hover:shadow-primary/40 transition-shadow"
                  >
                    <GithubIcon className="w-5 h-5" />
                    Visit My GitHub
                  </motion.a>
                  <motion.a
                    href="#why-me"
                    data-hover
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center justify-center gap-2 w-full px-6 py-4 rounded-2xl
                      border-2 border-gray-200 text-gray-700 font-bold
                      hover:border-primary/40 hover:bg-primary/5 transition-all"
                  >
                    <Send className="w-4 h-4" />
                    See Why I Should Join
                  </motion.a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
