import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="glass-card p-20 rounded-[60px] border border-white/10 text-center relative overflow-hidden group"
        >
          {/* Background Glow */}
          <div className="absolute -top-1/2 -left-1/2 w-full h-full bg-secondary/10 blur-[150px] rounded-full group-hover:bg-secondary/20 transition-all duration-1000" />
          <div className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-primary/10 blur-[150px] rounded-full group-hover:bg-primary/20 transition-all duration-1000" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <motion.span 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-xs font-bold tracking-[0.4em] text-secondary uppercase mb-8 block"
            >
              Ready to start?
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-5xl md:text-8xl font-display font-bold text-white mb-12 tracking-tighter"
            >
              LET'S BUILD SOMETHING <span className="text-secondary">ICONIC</span>
            </motion.h2>
            
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <motion.a
                href="#contact"
                className="px-12 py-6 bg-secondary text-dark font-black tracking-[0.2em] rounded-2xl flex items-center gap-3 hover:bg-white transition-all glow-cyan"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                START A PROJECT <ArrowRight size={20} />
              </motion.a>
              <motion.a
                href="mailto:damasvasree@gmail.com"
                className="px-12 py-6 border border-white/10 text-white font-black tracking-[0.2em] rounded-2xl hover:bg-white/5 transition-all"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                SEND AN EMAIL
              </motion.a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
