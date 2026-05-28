import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Education', href: '#education' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <header 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        zIndex: 100,
        transition: 'all 0.3s ease',
        padding: scrolled ? '15px 0' : '25px 0',
        background: scrolled ? 'var(--bg-glass-card)' : 'transparent',
        backdropFilter: scrolled ? 'blur(10px)' : 'none',
        borderBottom: scrolled ? 'var(--border-glass)' : 'none'
      }}
    >
      <div className="container flex items-center justify-between">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.5 }}
          style={{ fontSize: '1.5rem', fontWeight: '800', fontFamily: 'Outfit' }}
        >
          <a href="#home" className="text-gradient">Ch. Prasanna</a>
        </motion.div>

        <nav style={{ display: 'none' }} className="desktop-nav">
          <ul className="flex gap-6 items-center">
            {navLinks.map((link, index) => (
              <motion.li 
                key={index}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <a 
                  href={link.href} 
                  style={{
                    fontSize: '1rem',
                    fontWeight: '500',
                    transition: 'color 0.3s',
                    color: 'var(--text-primary)'
                  }}
                  onMouseOver={(e) => e.target.style.color = 'var(--accent-cyan)'}
                  onMouseOut={(e) => e.target.style.color = 'var(--text-primary)'}
                >
                  {link.name}
                </a>
              </motion.li>
            ))}
          </ul>
        </nav>
        
        {/* Simple inline styles to show nav items flex on larger screens */}
        <style dangerouslySetInnerHTML={{__html: `
          @media (min-width: 768px) {
            .desktop-nav { display: block !important; }
          }
        `}} />
      </div>
    </header>
  );
};

export default Navbar;
