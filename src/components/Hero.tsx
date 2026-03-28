import { motion } from 'framer-motion';
import CanvasScene from './CanvasScene';
import { ArrowRight, Github, Linkedin, Mail, Download } from 'lucide-react';
import FadeIn from './FadeIn';

export default function Hero() {
  return (
    <section id="home" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-20 z-10">
      <div className="absolute inset-0 -z-10 pointer-events-none">
  <CanvasScene /> 
</div>
      
      <div className="container mx-auto px-6 z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <FadeIn direction="right">
              <div className="overflow-hidden mb-4">
                <span className="inline-block py-1 px-3 rounded-full glass text-[10px] font-bold tracking-[0.3em] text-secondary uppercase">
                  Creative Developer & Designer
                </span>
              </div>
              
              <div className="overflow-hidden mb-2">
                <h1 className="text-6xl md:text-8xl font-display font-bold text-white tracking-tighter leading-[0.9]">
                  I'm <span className="text-primary text-glow">Damasvasree</span>
                </h1>
              </div>
              
              <div className="overflow-hidden mb-8">
                <h2 className="text-4xl md:text-6xl font-display font-bold text-white/60 tracking-tighter leading-[0.9]">
                  Building <span className="text-secondary/100">Scalable</span> Systems.
                </h2>
              </div>
              
              <p className="text-lg md:text-xl text-gray-400 max-w-xl mb-10 font-light leading-relaxed">
                B.Tech AI & DS student specializing in AI-powered healthcare solutions 
                and cloud infrastructure. International Yoga Champion bringing discipline to code.
              </p>
              
              <div className="flex flex-col sm:flex-row items-start gap-6 mb-12">
                <motion.a
                  href="#projects"
                  className="group relative px-10 py-5 bg-primary text-white font-bold rounded-2xl overflow-hidden transition-all glow-purple"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="relative z-10 flex items-center gap-3 tracking-wider">
                    EXPLORE WORK <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                  </span>
                  <motion.div
                    className="absolute inset-0 bg-white/20"
                    initial={{ x: '-100%' }}
                    whileHover={{ x: '100%' }}
                    transition={{ duration: 0.5 }}
                  />
                </motion.a>
                
                <motion.a
                  href="/damasvasree_resume.pdf"
                  download="Damasvasree_Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group px-10 py-5 glass text-white font-bold rounded-2xl hover:bg-white/10 transition-all tracking-wider border border-white/20 flex items-center gap-3"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  RESUME <Download size={20} className="group-hover:translate-y-1 transition-transform" />
                </motion.a>
              </div>

              <div className="flex items-center gap-8">
                <a href="https://github.com/damasvasree" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                  <Github size={24} />
                </a>
                <a href="https://linkedin.com/in/damasvasree" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                  <Linkedin size={24} />
                </a>
                <a href="mailto:damasvasree@gmail.com" className="text-gray-500 hover:text-white transition-colors">
                  <Mail size={24} />
                </a>
              </div>
            </FadeIn>
          </div>

          <FadeIn direction="left" delay={0.4}>
            <div className="relative flex justify-center lg:justify-end" style={{ perspective: '2000px' }}>
              <motion.div 
                className="relative w-72 h-72 md:w-96 md:h-96 lg:w-[450px] lg:h-[450px]"
                whileHover={{ rotateY: 10, rotateX: -5, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                {/* Decorative Elements */}
                <motion.div 
                  className="absolute -inset-10 border-[1px] border-primary/20 rounded-full"
                  animate={{ rotate: 360, scale: [1, 1.05, 1] }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  style={{ transform: 'translateZ(-50px)' }}
                />
                <motion.div 
                  className="absolute -inset-20 border-[1px] border-secondary/10 rounded-full"
                  animate={{ rotate: -360, scale: [1, 1.1, 1] }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  style={{ transform: 'translateZ(-100px)' }}
                />
                
                {/* Photo Container with Mask */}
                <div 
                  className="absolute inset-0 rounded-[40px] overflow-hidden border-2 border-white/10 glass glow-purple transform rotate-3"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-secondary/20 mix-blend-overlay z-10" />
                  <img
                    src="/image/profile.jpeg"
                    alt="Damasvasree"
                    className="rounded-[40px] w-full h-full object-cover contrast-110 brightness-105"
                    referrerPolicy="no-referrer"
                  />
                </div>
                
                {/* Floating Tech Badges */}
                <motion.div 
                  className="absolute -top-10 -right-10 glass p-5 rounded-3xl shadow-2xl border border-white/20 z-20"
                  animate={{ y: [0, -15, 0], rotate: [0, 5, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transform: 'translateZ(50px)' }}
                >
                  <div className="text-primary font-black text-sm tracking-widest">AI ARCHITECT</div>
                  <div className="text-[10px] text-gray-500 mt-1">ML & DATA SCIENCE</div>
                </motion.div>
                
                <motion.div 
                  className="absolute -bottom-10 -left-10 glass p-5 rounded-3xl shadow-2xl border border-white/20 z-20"
                  animate={{ y: [0, 15, 0], rotate: [0, -5, 0] }}
                  transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  style={{ transform: 'translateZ(80px)' }}
                >
                  <div className="text-secondary font-black text-sm tracking-widest">CLOUD ENGINEER</div>
                  <div className="text-[10px] text-gray-500 mt-1">DEVOPS & SCALABILITY</div>
                </motion.div>
              </motion.div>
            </div>
          </FadeIn>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <div className="w-[1px] h-20 bg-gradient-to-b from-primary via-secondary to-transparent" />
        <span className="text-[9px] uppercase tracking-[0.5em] text-gray-500 vertical-text">Scroll Down</span>
      </motion.div>
    </section>
  );
}
