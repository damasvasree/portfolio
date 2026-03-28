import { motion } from 'framer-motion';
import { Award, ExternalLink, ShieldCheck } from 'lucide-react';

const certificates = [
  {
    title: 'IBM Machine Learning Professional Certificate',
    issuer: 'Coursera / IBM',
    date: '2024',
    description: 'Comprehensive program covering machine learning algorithms, data analysis, and practical applications in AI.',
    image: 'https://picsum.photos/seed/ibm/800/600',
    link: 'https://www.coursera.org/account/accomplishments/professional-cert/7EQOQPPOYE2K',
    color: '#7c3aed'
  },
  {
    title: 'Google AI Fundamentals Professional Certificate',
    issuer: 'Coursera / Google',
    date: '2024',
    description: 'Foundational program focused on artificial intelligence principles, ethics, and real-world AI implementation.',
    image: 'https://picsum.photos/seed/google/800/600',
    link: 'https://www.coursera.org/account/accomplishments/professional-cert/OT1DH1AYV5A1',
    color: '#22d3ee'
  }
];

export default function Certificates() {
  return (
    <section id="certificates" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-display font-bold text-white mb-6 tracking-tighter">
            PROFESSIONAL <span className="text-primary">CREDENTIALS</span>
          </h2>
          <p className="text-gray-500 text-lg uppercase tracking-widest font-bold">
            Certifications <span className="text-white">/</span> Achievements <span className="text-white">/</span> Recognition
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {certificates.map((cert, i) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.2 }}
              className="glass p-10 rounded-[40px] border border-white/5 relative group overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-1 h-full bg-primary scale-y-0 group-hover:scale-y-100 transition-transform duration-500 origin-top" />
              
              <div className="flex flex-col gap-8">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3 text-primary">
                    <Award size={20} />
                    <span className="text-xs font-bold tracking-[0.3em] uppercase">{cert.issuer}</span>
                  </div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-gray-500 uppercase">{cert.date}</span>
                </div>
                
                <h3 className="text-3xl font-display font-bold text-white tracking-tight leading-tight">
                  {cert.title}
                </h3>
                
                <p className="text-gray-400 text-lg font-light leading-relaxed">
                  {cert.description}
                </p>
                
                <div className="flex items-center gap-6 pt-4">
                  <motion.a
                    href={cert.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-white font-bold tracking-widest text-xs group/link"
                    whileHover={{ x: 5 }}
                  >
                    VERIFY CREDENTIAL <ExternalLink size={16} className="text-primary group-hover/link:translate-x-1 transition-transform" />
                  </motion.a>
                </div>
              </div>
              
              {/* Background decoration */}
              <div className="absolute -bottom-10 -right-10 text-9xl font-display font-black text-white/5 pointer-events-none">
                0{i + 1}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
