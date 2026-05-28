import React from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiDownload, FiGithub, FiMail, FiArrowRight } from 'react-icons/fi';

const Hero = () => {
  return (
    <section id="home" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      position: 'relative',
      overflow: 'hidden',
      paddingTop: '80px'
    }}>
      {/* Animated Background Orbs */}
      <div style={{
        position: 'absolute',
        top: '-10%',
        left: '-10%',
        width: '500px',
        height: '500px',
        background: 'var(--accent-blue)',
        filter: 'blur(150px)',
        opacity: '0.3',
        borderRadius: '50%',
        zIndex: 0
      }}></div>
      <div style={{
        position: 'absolute',
        bottom: '-10%',
        right: '-10%',
        width: '600px',
        height: '600px',
        background: 'var(--accent-cyan)',
        filter: 'blur(150px)',
        opacity: '0.2',
        borderRadius: '50%',
        zIndex: 0
      }}></div>

      <div className="container relative" style={{ zIndex: 10 }}>
        <div style={{ maxWidth: '800px' }}>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <h2 style={{ fontSize: '1.2rem', color: 'var(--accent-cyan)', marginBottom: '1rem', letterSpacing: '2px' }}>
              WELCOME TO MY PORTFOLIO
            </h2>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            style={{ fontSize: 'clamp(3rem, 8vw, 5rem)', marginBottom: '1rem', lineHeight: '1.1' }}
          >
            Hello, I'm <br />
            <span className="text-gradient">Chakka Prasanna</span> <br />
            <span className="text-gradient-purple">Rajya Lakshmi</span>
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            style={{ fontSize: '1.5rem', fontWeight: '500', marginBottom: '2rem', height: '40px' }}
          >
            <TypeAnimation
              sequence={[
                'Information Technology Graduate', 1000,
                'Software Developer', 1000,
                'Python Developer', 1000,
                'AI/ML Enthusiast', 1000
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
              style={{ color: 'var(--text-secondary)' }}
            />
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            style={{ fontSize: '1.1rem', color: 'var(--text-secondary)', marginBottom: '3rem', maxWidth: '600px', lineHeight: '1.8' }}
          >
            I am an Information Technology graduate passionate about building innovative solutions using Python, Machine Learning, and Web Development. I enjoy learning emerging technologies and creating impactful projects.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="flex gap-4"
            style={{ flexWrap: 'wrap' }}
          >
            <a href="#projects" className="btn btn-primary">
              View Projects <FiArrowRight />
            </a>
            <a href="/resume.pdf" download className="btn btn-outline">
              Resume <FiDownload />
            </a>
            <a href="https://github.com/PrasannaCh12" target="_blank" rel="noreferrer" className="btn btn-outline" style={{ padding: '0.8rem', borderRadius: '50%' }}>
              <FiGithub size={20} />
            </a>
            <a href="#contact" className="btn btn-outline" style={{ padding: '0.8rem', borderRadius: '50%' }}>
              <FiMail size={20} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
