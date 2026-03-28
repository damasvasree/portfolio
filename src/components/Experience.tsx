import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin } from 'lucide-react';
import FadeIn from './FadeIn';

const experiences = [
  {
    company: 'InternPe',
    role: 'UI/UX Internship',
    period: 'Feb 2026 - Mar 2026',
    location: 'Remote',
    description: 'Designing user-centric interfaces and improving user experience for web and mobile platforms. Collaborating with developers to implement clean, modern designs.',
    tags: ['Figma', 'UI Design', 'UX Research', 'Prototyping']
  }
];

export default function Experience() {
  return (
    <section id="experience" className="py-32 relative overflow-hidden bg-dark/50">
      <div className="container mx-auto px-6">
        <FadeIn direction="up">
          <div className="max-w-2xl mb-20">
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tighter">
              PROFESSIONAL <span className="text-primary">JOURNEY</span>
            </h2>
            <p className="text-gray-500 text-lg uppercase tracking-widest font-bold">
              Experience <span className="text-white">/</span> Internships <span className="text-white">/</span> Growth
            </p>
          </div>
        </FadeIn>

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <FadeIn key={exp.company} direction="up" delay={i * 0.1}>
              <div className="glass p-10 rounded-[40px] border border-white/5 relative group overflow-hidden">
                <div className="absolute top-0 left-0 w-1 h-full bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
                
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 text-primary">
                      <Briefcase size={20} />
                      <span className="text-xs font-bold tracking-[0.3em] uppercase">{exp.role}</span>
                    </div>
                    
                    <h3 className="text-4xl font-display font-bold text-white tracking-tight">
                      {exp.company}
                    </h3>
                    
                    <div className="flex flex-wrap gap-6 text-gray-500 text-sm font-medium">
                      <div className="flex items-center gap-2">
                        <Calendar size={16} />
                        {exp.period}
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin size={16} />
                        {exp.location}
                      </div>
                    </div>
                    
                    <p className="text-gray-400 text-lg font-light leading-relaxed max-w-3xl">
                      {exp.description}
                    </p>
                    
                    <div className="flex flex-wrap gap-3 pt-4">
                      {exp.tags.map((tag, tIdx) => (
                        <span key={`${exp.company}-${tag}-${tIdx}`} className="text-[10px] font-bold tracking-[0.2em] text-secondary/60 glass px-4 py-2 rounded-full border border-white/5">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="hidden lg:block">
                    <motion.div 
                      className="w-20 h-20 rounded-full border border-white/10 flex items-center justify-center text-white/20 group-hover:text-primary group-hover:border-primary/50 transition-all duration-500"
                      whileHover={{ rotate: 45, scale: 1.1 }}
                    >
                      <Briefcase size={32} />
                    </motion.div>
                  </div>
                </div>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
