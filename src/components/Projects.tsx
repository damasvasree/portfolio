import { motion, useScroll, useTransform, useSpring, useMotionValue } from 'framer-motion';
import { useRef, useState } from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';
import FadeIn from './FadeIn';

const projects = [
  {
    title: 'NEXT GEN DIGI HEALTH',
    description: 'A complete AI-powered digital healthcare ecosystem built to simplify patient care, doctor interaction, and hospital management.',
    image: "/image/healthcare.jpg",
    tags: ['FLASK', 'MONGODB', 'OLLAMA', 'RAG'],
    link: 'https://github.com/damasvasree/Next-Gen-Digi-Health',
    github: 'https://github.com/damasvasree/Next-Gen-Digi-Health',
    color: '#7c3aed'
  },
  {
    title: 'INDIA TRIP PLANNER',
    description: 'Full-stack AI-powered India Trip Planner with real-time weather integration, interactive maps, and dynamic itinerary generation built using React, Node.js, and Express.',
    image: '/image/india trip planner.jpg',
    tags: ['NODE.JS', 'EXPRESS', 'REST API', 'AI'],
    link: 'https://github.com/damasvasree/India-Trip-Planner',
    github: 'https://github.com/damasvasree/India-Trip-Planner',
    color: '#22d3ee'
  },
  {
    title: 'GYMFLOW INDIA',
    description: 'Modern fitness management web application for member tracking, workouts, bookings, and subscriptions.',
    image: '/image/gym flow.jpg',
    tags: ['REACT', 'TYPESCRIPT', 'FIREBASE', 'VITE'],
    link: 'https://github.com/damasvasree/Gym-Flow-India',
    github: 'https://github.com/damasvasree/Gym-Flow-India',
    color: '#7c3aed'
  },
  {
    title: 'FINOVA BUDGET TRACKER',
    description: 'Smart financial analytics platform for tracking expenses, managing budgets, and visualizing spending habits.',
    image: '/image/budget tracker.jpg',
    tags: ['REACT', 'TAILWIND', 'FIREBASE'],
    link: 'https://github.com/damasvasree/Finova-Budget-Tracker',
    github: 'https://github.com/damasvasree/Finova-Budget-Tracker',
    color: '#22d3ee'
  },
];

export default function Projects() {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  return (
    <section id="projects" ref={containerRef} className="py-32 relative">
      <div className="container mx-auto px-6 mb-20">
        <FadeIn direction="up">
          <div className="max-w-2xl">
            <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tighter">
              SELECTED <span className="text-primary">WORKS</span>
            </h2>
            <p className="text-gray-500 text-lg uppercase tracking-widest font-bold">
              Innovation <span className="text-white">/</span> Creativity <span className="text-white">/</span> Technology
            </p>
          </div>
        </FadeIn>
      </div>

      <div className="space-y-40">
        {projects.map((project, i) => (
          <ProjectCard key={project.title} project={project} index={i} />
        ))}
      </div>

      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none -z-10 overflow-hidden">
        <div className="absolute top-1/4 -left-20 w-96 h-96 bg-primary/5 blur-[150px] rounded-full" />
        <div className="absolute bottom-1/4 -right-20 w-96 h-96 bg-secondary/5 blur-[150px] rounded-full" />
      </div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: any, index: number }) {
  const isEven = index % 2 === 0;
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["17.5deg", "-17.5deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-17.5deg", "17.5deg"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <div className="container mx-auto px-6">
      <div className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-12 items-center`}>
        {/* Image Section */}
        <motion.a 
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full lg:w-3/5 relative group cursor-pointer block"
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, ease: [0.6, 0.05, -0.01, 0.9] }}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          style={{
            rotateX,
            rotateY,
            transformStyle: "preserve-3d",
          }}
        >
          <div 
            className="relative aspect-[16/9] overflow-hidden rounded-[40px] glass border border-white/10 glow-purple group-hover:glow-cyan transition-all duration-500"
            style={{
              transform: "translateZ(75px)",
              transformStyle: "preserve-3d",
            }}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
              style={{
                transform: "translateZ(50px)",
              }}
            />
            <div className="absolute inset-0 bg-dark/20 group-hover:bg-transparent transition-colors duration-500" />
          </div>
          
          {/* Floating index */}
          <div 
            className={`absolute -top-10 ${isEven ? '-left-10' : '-right-10'} text-9xl font-display font-black text-white/5 pointer-events-none`}
            style={{
              transform: "translateZ(100px)",
            }}
          >
            0{index + 1}
          </div>
        </motion.a>

        {/* Info Section */}
        <motion.div 
          className="w-full lg:w-2/5 space-y-8"
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2, ease: [0.6, 0.05, -0.01, 0.9] }}
        >
          <div className="flex flex-wrap gap-3">
            {project.tags.map((tag: string, tIdx: number) => (
              <span key={`${project.title}-${tag}-${tIdx}`} className="text-[10px] font-bold tracking-[0.2em] text-secondary glass px-3 py-1.5 rounded-full border border-white/5">
                {tag}
              </span>
            ))}
          </div>
          
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="block group/title">
            <h3 className="text-4xl md:text-5xl font-display font-bold text-white tracking-tighter leading-tight group-hover/title:text-primary transition-colors">
              {project.title}
            </h3>
          </a>
          
          <p className="text-gray-400 text-lg leading-relaxed font-light">
            {project.description}
          </p>
          
          <div className="flex items-center gap-6 pt-4">
            <motion.a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white font-bold tracking-widest text-xs group/link"
              whileHover={{ x: 5 }}
            >
              VIEW CASE STUDY <ArrowRight size={16} className="text-primary group-hover/link:translate-x-1 transition-transform" />
            </motion.a>
            <div className="flex items-center gap-4">
              <a href={project.github} target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all"><Github size={20} /></a>
              <a href={project.link} target="_blank" rel="noopener noreferrer" className="p-3 glass rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-all"><ExternalLink size={20} /></a>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
