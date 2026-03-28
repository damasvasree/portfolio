import { motion } from 'framer-motion';
import { 
  Brain, 
  Code2, 
  Layout, 
  Server, 
  Database, 
  Cloud,
  Cpu,
  Globe,
  Zap
} from 'lucide-react';
import FadeIn from './FadeIn';

const skillCategories = [
  {
    title: 'AI / GenAI',
    icon: <Brain className="text-primary" size={24} />,
    skills: [
      { name: 'Machine Learning', level: 90 },
      { name: 'Deep Learning', level: 85 },
      { name: 'NLP', level: 80 },
      { name: 'LLMs', level: 95 },
      { name: 'GenAI', level: 90 },
      { name: 'Prompt Engineering', level: 95 }
    ],
    color: 'from-primary/20 to-primary/5'
  },
  {
    title: 'Programming',
    icon: <Code2 className="text-secondary" size={24} />,
    skills: [
      { name: 'Python', level: 95 },
      { name: 'JavaScript', level: 90 },
      { name: 'Java', level: 80 },
      { name: 'C++', level: 75 },
      { name: 'C', level: 70 }
    ],
    color: 'from-secondary/20 to-secondary/5'
  },
  {
    title: 'Frontend',
    icon: <Layout className="text-blue-400" size={24} />,
    skills: [
      { name: 'React', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
      { name: 'HTML', level: 95 },
      { name: 'CSS', level: 90 }
    ],
    color: 'from-blue-400/20 to-blue-400/5'
  },
  {
    title: 'Backend',
    icon: <Server className="text-purple-400" size={24} />,
    skills: [
      { name: 'Node.js', level: 85 },
      { name: 'Express', level: 85 },
      { name: 'FastAPI', level: 80 }
    ],
    color: 'from-purple-400/20 to-purple-400/5'
  },
  {
    title: 'Database',
    icon: <Database className="text-green-400" size={24} />,
    skills: [
      { name: 'MongoDB', level: 85 },
      { name: 'Pandas', level: 90 },
      { name: 'Data Processing', level: 85 }
    ],
    color: 'from-green-400/20 to-green-400/5'
  },
  {
    title: 'Cloud & Tools',
    icon: <Cloud className="text-orange-400" size={24} />,
    skills: [
      { name: 'Git', level: 90 },
      { name: 'GitHub', level: 95 },
      { name: 'Docker', level: 80 },
      { name: 'AWS', level: 75 },
      { name: 'Vercel', level: 90 }
    ],
    color: 'from-orange-400/20 to-orange-400/5'
  }
];

export default function Skills() {
  return (
    <section id="skills" className="py-32 relative overflow-hidden bg-dark/50">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/10 blur-[150px] rounded-full" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <FadeIn direction="up">
          <div className="text-center mb-20">
            <span className="text-xs font-bold tracking-[0.5em] text-primary uppercase">Expertise</span>
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mt-4 tracking-tighter">
              TECHNICAL <span className="text-primary">STACK</span>
            </h2>
            <p className="text-gray-400 mt-6 max-w-2xl mx-auto font-light text-lg">
              A comprehensive overview of my technical skills and proficiencies across various domains of software engineering and AI.
            </p>
          </div>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" style={{ perspective: '2000px' }}>
          {skillCategories.map((category, idx) => (
            <FadeIn key={category.title} direction="up" delay={idx * 0.1}>
              <motion.div
                whileHover={{ 
                  y: -10, 
                  rotateX: 10, 
                  rotateY: 10,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className={`glass p-8 rounded-[40px] border border-white/5 bg-gradient-to-br ${category.color} group transition-all duration-500 hover:border-white/20 hover:shadow-[0_20px_50px_rgba(124,58,237,0.15)]`}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="flex items-center gap-4 mb-8" style={{ transform: 'translateZ(50px)' }}>
                  <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border border-white/10 group-hover:scale-110 group-hover:bg-white/10 transition-all duration-500">
                    {category.icon}
                  </div>
                  <h3 className="text-2xl font-display font-bold text-white tracking-tight">{category.title}</h3>
                </div>

                <div className="space-y-6" style={{ transform: 'translateZ(30px)' }}>
                  {category.skills.map((skill) => (
                    <div key={`${category.title}-progress-${skill.name}`}>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium text-gray-300">{skill.name}</span>
                        <span className="text-[10px] font-bold text-primary/60">{skill.level}%</span>
                      </div>
                      <div className="h-[6px] w-full bg-white/5 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${skill.level}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 1.5, delay: 0.5 + idx * 0.1 }}
                          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full relative"
                        >
                          <div className="absolute top-0 left-0 w-full h-full bg-white/20 animate-pulse" />
                        </motion.div>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="mt-8 flex flex-wrap gap-2" style={{ transform: 'translateZ(20px)' }}>
                  {category.skills.map((skill) => (
                    <span key={`${category.title}-tag-${skill.name}`} className="text-[9px] px-3 py-1 rounded-full glass border border-white/5 text-gray-500 uppercase tracking-widest font-bold group-hover:text-white/60 transition-colors">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </motion.div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
