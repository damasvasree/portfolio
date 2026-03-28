import { motion } from 'framer-motion';
import { Menu, X, Github, Linkedin, Twitter } from 'lucide-react';
import { useState, useEffect } from 'react';

const navLinks = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Projects', href: '#projects' },
  { name: 'Certificates', href: '#certificates' },
  { name: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        scrolled ? 'py-4 glass border-b border-white/10' : 'py-6 bg-transparent'
      }`}
      style={{ pointerEvents: "auto" }}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <motion.a
          href="#home"
          className="text-2xl font-display font-bold text-white tracking-tighter"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          DAMASVASREE<span className="text-primary">.</span>
        </motion.a>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-10 ml-26">
          {navLinks.map((link, i) => (
            <motion.a
              key={link.name}
              href={link.href}
              className="text-xs font-bold tracking-[0.2em] text-gray-400 hover:text-secondary transition-colors uppercase"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              {link.name}
            </motion.a>
          ))}
          <div className="flex items-center space-x-6 ml-4 border-l border-white/10 pl-6">
            <a href="https://github.com/damasvasree" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-secondary transition-colors"><Github size={18} /></a>
            <a href="https://linkedin.com/in/damasvasree" target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-secondary transition-colors"><Linkedin size={18} /></a>
            <motion.a
              href="/resume.pdf"
              download="Damasvasree_Resume.pdf"
              className="px-6 py-2 border border-secondary/30 rounded-full text-[10px] font-bold tracking-[0.2em] text-secondary hover:bg-secondary hover:text-dark transition-all duration-300 uppercase ml-4"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              Resume
            </motion.a>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <button
          className="md:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <motion.div
          className="absolute top-full left-0 w-full glass border-b border-white/10 md:hidden"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex flex-col p-6 space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-lg font-medium text-white"
                onClick={() => setIsOpen(false)}
              >
                {link.name}
              </a>
            ))}
            <a
              href="/resume.pdf"
              download="Damasvasree_Resume.pdf"
              className="text-lg font-medium text-secondary"
              onClick={() => setIsOpen(false)}
            >
              RESUME
            </a>
          </div>
        </motion.div>
      )}
    </nav>
  );
}
