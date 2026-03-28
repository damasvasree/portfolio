import { motion } from 'framer-motion';
import { Github, Twitter, Linkedin, Instagram, ArrowUp } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-20 border-t border-white/5 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2">
            <a href="#home" className="text-3xl font-display font-bold text-white tracking-tighter mb-6 block">
              DAMASVASREE<span className="text-secondary">.</span>
            </a>
            <p className="text-gray-500 max-w-sm leading-relaxed">
              A visionary AI & Cloud Engineer focused on building scalable 
              intelligent systems and innovative healthcare solutions.
            </p>
          </div>
          
          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-8">Navigation</h4>
            <ul className="space-y-4">
              {['About', 'Vision', 'Projects', 'Testimonials', 'Contact'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase()}`} className="text-gray-500 hover:text-secondary transition-colors text-sm">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] font-bold text-white uppercase tracking-[0.2em] mb-8">Social</h4>
            <div className="flex gap-6">
              <a href="https://github.com/damasvasree" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-gray-400 hover:text-secondary hover:border-secondary/50 transition-all">
                <Github size={20} />
              </a>
              <a href="https://linkedin.com/in/damasvasree" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-gray-400 hover:text-secondary hover:border-secondary/50 transition-all">
                <Linkedin size={20} />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-2xl glass flex items-center justify-center text-gray-400 hover:text-secondary hover:border-secondary/50 transition-all">
                <Twitter size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row items-center justify-between pt-12 border-t border-white/5">
          <p className="text-gray-600 text-xs tracking-widest uppercase mb-4 md:mb-0">
            © {currentYear} DAMASVASREE. ALL RIGHTS RESERVED.
          </p>
          <div className="flex items-center gap-8">
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Privacy Policy</a>
            <a href="#" className="text-gray-600 hover:text-white transition-colors text-[10px] uppercase tracking-widest">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
