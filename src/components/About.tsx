import { motion } from 'framer-motion';
import SkillSphere from './SkillSphere';
import FadeIn from './FadeIn';

export default function About() {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <FadeIn direction="right">
            <div className="mb-6">
              <span className="text-xs font-bold tracking-[0.4em] text-primary uppercase">Discovery</span>
              <h2 className="text-5xl md:text-7xl font-display font-bold text-white mt-2 tracking-tighter">
                THE <span className="text-primary">VISION</span>
              </h2>
            </div>
            
            <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
              <p>
                I am a B.Tech Artificial Intelligence & Data Science student with hands-on experience 
                in Python, Machine Learning, and web application development. Certified in 
                IBM Machine Learning and skilled in building AI-driven applications, 
                responsive interfaces, and cloud-ready solutions.
              </p>
              <p>
                Passionate about developing scalable, user-centric intelligent systems 
                integrating ML, frontend, and cloud technologies. Beyond engineering, 
                I am an International Yoga Champion, which instills a unique sense 
                of discipline and focus into my technical work.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-8 mt-12">
              <div className="glass p-8 rounded-[32px] border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                <h4 className="text-4xl font-display font-bold text-white mb-1 tracking-tighter">20+</h4>
                <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Projects Built</p>
              </div>
              <div className="glass p-8 rounded-[32px] border border-white/5 relative overflow-hidden group">
                <div className="absolute top-0 left-0 w-1 h-full bg-secondary scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                <h4 className="text-4xl font-display font-bold text-white mb-1 tracking-tighter">2nd</h4>
                <p className="text-[10px] text-gray-500 uppercase tracking-[0.2em] font-bold">Year B.Tech AI & DS</p>
              </div>
            </div>
          </FadeIn>

          <FadeIn direction="left" delay={0.2}>
            <div className="relative">
              <div className="absolute inset-0 bg-primary/5 blur-[120px] rounded-full" />
              <div className="w-full h-[500px] bg-dark/50 rounded-[40px] border border-white/5 flex items-center justify-center overflow-hidden relative">
                <SkillSphere />
              </div>
              
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
