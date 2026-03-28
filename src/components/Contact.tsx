import { motion } from 'framer-motion';
import { Send, Mail, MapPin, Phone } from 'lucide-react';
import { useState } from 'react';

export default function Contact() {
  const [formState, setFormState] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Message sent! (Demo only)');
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.6, 0.05, -0.01, 0.9] }}
            >
              <div className="mb-10">
                <span className="text-xs font-bold tracking-[0.4em] text-secondary uppercase">Contact</span>
                <h2 className="text-5xl md:text-7xl font-display font-bold text-white mt-2 tracking-tighter">
                  GET IN <span className="text-secondary">TOUCH</span>
                </h2>
              </div>
              
              <p className="text-gray-400 text-lg font-light leading-relaxed mb-12 max-w-md">
                I'm currently available for freelance work and full-time positions. 
                If you have a project that needs a creative touch, let's talk.
              </p>

              <div className="space-y-10">
                {[
                  { icon: <Mail size={24} />, label: 'Email', value: 'damasvasree@gmail.com' },
                  { icon: <MapPin size={24} />, label: 'Location', value: 'India' },
                  { icon: <Phone size={24} />, label: 'Phone', value: '+91 8525838069' }
                ].map((item, i) => (
                  <motion.div 
                    key={item.label}
                    className="flex items-center gap-8 group"
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <div className="w-16 h-16 rounded-[24px] glass flex items-center justify-center text-secondary group-hover:bg-secondary group-hover:text-dark transition-all duration-500 group-hover:rotate-12">
                      {item.icon}
                    </div>
                    <div>
                      <h4 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] mb-1">{item.label}</h4>
                      <p className="text-xl font-display font-medium text-white">{item.value}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, delay: 0.2 }}
            >
              <div className="absolute -inset-4 bg-secondary/5 blur-[100px] rounded-full" />
              <div className="glass-card p-12 rounded-[40px] border border-white/10 relative z-10">
                <form onSubmit={handleSubmit} className="space-y-8">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-2">Your Name</label>
                      <input
                        type="text"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all placeholder:text-white/10"
                        placeholder="John Doe"
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-2">Email Address</label>
                      <input
                        type="email"
                        required
                        className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all placeholder:text-white/10"
                        placeholder="john@example.com"
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <label className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.2em] ml-2">Project Details</label>
                    <textarea
                      required
                      rows={4}
                      className="w-full bg-white/5 border border-white/10 rounded-2xl px-8 py-5 text-white focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary transition-all resize-none placeholder:text-white/10"
                      placeholder="Tell me about your vision..."
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    />
                  </div>
                  <motion.button
                    type="submit"
                    className="w-full py-6 bg-secondary text-dark font-black tracking-[0.2em] rounded-2xl flex items-center justify-center gap-3 hover:bg-white transition-all glow-cyan"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    SEND MESSAGE <Send size={20} />
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
