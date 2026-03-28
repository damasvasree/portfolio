import { motion } from 'framer-motion';
import { Brain, Cpu, Zap, Globe } from 'lucide-react';

const features = [
  {
    icon: <Brain className="w-8 h-8" />,
    title: "Creative Strategy",
    description: "Turning complex problems into elegant, user-centric digital solutions."
  },
  {
    icon: <Cpu className="w-8 h-8" />,
    title: "Modern Tech Stack",
    description: "Building with the latest technologies for performance and scalability."
  },
  {
    icon: <Zap className="w-8 h-8" />,
    title: "Fast Performance",
    description: "Optimized code for blazing fast load times and smooth interactions."
  },
  {
    icon: <Globe className="w-8 h-8" />,
    title: "Global Reach",
    description: "Creating experiences that resonate with users across the world."
  }
];

export default function Vision() {
  return (
    <section className="py-32 relative overflow-hidden bg-dark/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-bold tracking-[0.4em] text-secondary uppercase"
          >
            Philosophy
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mt-4 tracking-tighter"
          >
            VISIONARY <span className="text-secondary">MINDSET</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="glass-card p-10 rounded-[32px] border border-white/5 hover:border-secondary/30 transition-all group"
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary/10 flex items-center justify-center text-secondary mb-8 group-hover:bg-secondary group-hover:text-dark transition-all duration-500">
                {feature.icon}
              </div>
              <h3 className="text-2xl font-display font-bold text-white mb-4">{feature.title}</h3>
              <p className="text-gray-400 leading-relaxed font-light">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-secondary/5 blur-[150px] rounded-full -z-10" />
    </section>
  );
}
