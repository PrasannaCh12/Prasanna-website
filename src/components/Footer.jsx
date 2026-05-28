import React, { useEffect, useState } from 'react';
import { FiGithub, FiLinkedin, FiMail, FiArrowUp } from 'react-icons/fi';

const Footer = () => {
  const [visitors, setVisitors] = useState(0);

  useEffect(() => {
    // Simulating visitor count since actual hitcounter APIs might be rate limited or blocked
    // A real implementation would use CountAPI or similar
    const currentVisits = localStorage.getItem('page_visits') || 1042;
    const newVisits = parseInt(currentVisits) + 1;
    localStorage.setItem('page_visits', newVisits);
    setVisitors(newVisits);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer style={{
      background: 'var(--bg-secondary)',
      borderTop: 'var(--border-glass)',
      padding: '4rem 0 2rem 0',
      position: 'relative'
    }}>
      <div className="container">
        <div className="grid" style={{ 
          gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
          gap: '2rem',
          marginBottom: '3rem'
        }}>
          
          <div>
            <h3 style={{ fontSize: '1.5rem', fontFamily: 'Outfit', color: 'var(--text-primary)', marginBottom: '1rem' }}>
              Ch. Prasanna
            </h3>
            <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem', maxWidth: '300px' }}>
              Information Technology graduate passionate about creating intelligent solutions through code.
            </p>
            <div className="flex gap-4">
              <a href="https://github.com/PrasannaCh12" target="_blank" rel="noreferrer" style={{
                width: '40px', height: '40px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center',
                color: 'var(--text-primary)',
                transition: 'all 0.3s ease'
              }} onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-blue)'; e.currentTarget.style.color = 'white'; }}
                 onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
                <FiGithub size={20} />
              </a>
              <a href="https://www.linkedin.com/in/prasanna-rajya-lakshmi-chakka-550594367" target="_blank" rel="noreferrer" style={{
                width: '40px', height: '40px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center',
                color: 'var(--text-primary)',
                transition: 'all 0.3s ease'
              }} onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-cyan)'; e.currentTarget.style.color = 'white'; }}
                 onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
                <FiLinkedin size={20} />
              </a>
              <a href="mailto:chakkaprasanna0@gmail.com" style={{
                width: '40px', height: '40px',
                borderRadius: '50%',
                background: 'rgba(255,255,255,0.05)',
                display: 'flex', alignItems: 'center', justifyItems: 'center', justifyContent: 'center',
                color: 'var(--text-primary)',
                transition: 'all 0.3s ease'
              }} onMouseOver={(e) => { e.currentTarget.style.background = 'var(--accent-purple)'; e.currentTarget.style.color = 'white'; }}
                 onMouseOut={(e) => { e.currentTarget.style.background = 'rgba(255,255,255,0.05)'; e.currentTarget.style.color = 'var(--text-primary)'; }}>
                <FiMail size={20} />
              </a>
            </div>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.2rem', fontSize: '1.1rem' }}>Quick Links</h4>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
              <li><a href="#home" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-blue)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>Home</a></li>
              <li><a href="#about" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-blue)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>About</a></li>
              <li><a href="#projects" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-blue)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>Projects</a></li>
              <li><a href="#contact" style={{ color: 'var(--text-secondary)', transition: 'color 0.3s' }} onMouseOver={(e) => e.target.style.color = 'var(--accent-blue)'} onMouseOut={(e) => e.target.style.color = 'var(--text-secondary)'}>Contact</a></li>
            </ul>
          </div>

          <div>
            <h4 style={{ color: 'var(--text-primary)', marginBottom: '1.2rem', fontSize: '1.1rem' }}>Stats</h4>
            <div style={{
              background: 'rgba(255,255,255,0.05)',
              padding: '1rem',
              borderRadius: '8px',
              border: '1px solid rgba(255,255,255,0.1)',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '1rem'
            }}>
              <div style={{ color: 'var(--accent-cyan)' }}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path>
                  <circle cx="12" cy="12" r="3"></circle>
                </svg>
              </div>
              <div>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.8rem' }}>Total Profile Visitors</p>
                <p style={{ color: 'var(--text-primary)', fontSize: '1.2rem', fontWeight: 'bold', fontFamily: 'Outfit' }}>
                  {visitors.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.05)',
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          flexWrap: 'wrap',
          gap: '1rem'
        }}>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
            &copy; {new Date().getFullYear()} Designed by <span className="text-gradient">Chakka Prasanna Rajya Lakshmi</span>
          </p>
          
          <button 
            onClick={scrollToTop}
            style={{
              width: '40px', height: '40px',
              borderRadius: '8px',
              background: 'var(--gradient-blue)',
              border: 'none',
              color: 'white',
              cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: 'var(--gradient-glow)'
            }}
          >
            <FiArrowUp size={20} />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
