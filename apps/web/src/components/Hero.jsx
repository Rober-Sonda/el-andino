import React from 'react';
import RevealText from './RevealText';
import MagneticButton from './MagneticButton';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" style={styles.section}>
      <div className="hero-content" style={styles.content}>
        <div className="hero-copy animate-fade-in-up">
          <img src="/favicon.png" alt="El Andino Logo" className="hero-logo-img" style={styles.heroLogo} />
          <RevealText as="h1" text="Sentí el campo en cada mate." style={styles.title} />
          <p style={styles.subtitle}>
            Nuestra tierra noble en tu mesa. Descubre la calidez rústica de una yerba premium, orgánica y estacionada al tiempo de la naturaleza.
          </p>
          <MagneticButton className="hero-btn" style={styles.button} onClick={() => document.getElementById('productos').scrollIntoView({ behavior: 'smooth' })}>
            EXPLORAR SEMBRADOS
          </MagneticButton>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    position: 'relative',
    minHeight: 'min(900px, 100svh)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: '0',
    overflow: 'hidden'
  },
  content: {
    position: 'relative',
    zIndex: 2,
    textAlign: 'center',
    maxWidth: '1440px',
    width: '100%',
    padding: '120px 6% 80px',
  },
  heroLogo: {
    height: 'auto',
    width: 'min(58vw, 300px)',
    marginBottom: '1rem',
    filter: 'brightness(0) invert(1) drop-shadow(0 15px 35px rgba(0,0,0,0.9))',
    objectFit: 'contain'
  },
  title: {
    color: '#F4F0EA',
    fontSize: '3.8rem',
    marginBottom: '1rem',
    textShadow: '0 4px 20px rgba(0,0,0,0.6)',
    lineHeight: '1.1',
    maxWidth: '800px'
  },
  subtitle: {
    color: 'rgba(244, 240, 234, 0.95)',
    fontSize: '1.2rem',
    marginBottom: '2.5rem',
    fontWeight: '300',
    maxWidth: '650px',
    textShadow: '0 2px 10px rgba(0,0,0,0.6)',
    lineHeight: '1.6'
  },
  button: {
    backgroundColor: 'var(--color-primary)',
    color: '#ffffff',
    padding: '1rem 2rem',
    fontSize: '1.05rem',
    fontWeight: '900',
    letterSpacing: '2px',
    borderRadius: '50px',
    transition: 'all 0.3s ease',
    boxShadow: '0 8px 30px rgba(0, 0, 0, 0.4)',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    cursor: 'pointer',
    border: 'none',
    outline: 'none',
    textTransform: 'uppercase'
  }
};

export default Hero;
