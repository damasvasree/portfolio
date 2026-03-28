import { motion } from 'framer-motion';
import { Quote } from 'lucide-react';

const testimonials = [
 {
    name: "Vision Makers Team",
    role: "Next-Gen Digi Health Project",
    content:
      "Damasvasree led our team with clarity and strong technical direction. Their ability to design scalable AI-driven solutions and guide the team effectively made a huge impact on our project success.",
    avatar: "https://ui-avatars.com/api/?name=Vision+Makers&background=7c3aed&color=fff"
  },

  {
    name: "Code Blasters",
    role: "Cyber Range Schedular",
    content:
      "Working under Damasvasree was a great experience. Their problem-solving mindset and modern approach helped us build a highly interactive and efficient system.",
    avatar: "https://ui-avatars.com/api/?name=Team+Member&background=06b6d4&color=fff"
  },
  {
    name: "Neural Nexus",
    role: "Finova Buget Tracker Project",
    content:
      "Damasvasree combines technical depth with creativity. The way they integrate AI with real-world applications is impressive and forward-thinking.",
    avatar: "https://ui-avatars.com/api/?name=Neural+Nexus&background=ec4899&color=fff"
  }

  
];

export default function Testimonials() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-xs font-bold tracking-[0.4em] text-secondary uppercase"
          >
            Feedback
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-display font-bold text-white mt-4 tracking-tighter"
          >
            WHAT <span className="text-secondary">PEOPLE SAY</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={item.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-card p-10 rounded-[40px] border border-white/5 relative group"
            >
              <div className="absolute top-8 right-8 text-secondary/20 group-hover:text-secondary/40 transition-colors">
                <Quote size={40} />
              </div>
              
              <p className="text-gray-400 leading-relaxed font-light mb-10 relative z-10 italic">
                "{item.content}"
              </p>

              <div className="flex items-center gap-4">
                <img 
                  src={item.avatar} 
                  alt={item.name}
                  className="w-14 h-14 rounded-2xl object-cover border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="text-white font-display font-bold">{item.name}</h4>
                  <p className="text-secondary text-[10px] font-bold uppercase tracking-widest">{item.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
