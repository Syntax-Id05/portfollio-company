import { useEffect } from 'react';

function Particles() {
  useEffect(() => {
    const createParticle = () => {
      const particle = document.createElement('div');
      particle.className = 'particle';
      
      const size = Math.random() * 8 + 2;
      const posX = Math.random() * 100;
      const duration = Math.random() * 30 + 20;
      const delay = Math.random() * 5;
      
      particle.style.width = `${size}px`;
      particle.style.height = `${size}px`;
      particle.style.left = `${posX}vw`;
      particle.style.animationDuration = `${duration}s`;
      particle.style.animationDelay = `${delay}s`;
      particle.style.background = `var(--primary)`;
      particle.style.opacity = Math.random() * 0.3 + 0.1;
      
      document.querySelector('.particle-system').appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, (duration + delay) * 1000);
    };

    // Create initial particles
    for (let i = 0; i < 30; i++) {
      setTimeout(createParticle, i * 500);
    }

    // Continue creating particles
    const interval = setInterval(createParticle, 1000);

    return () => clearInterval(interval);
  }, []);

  return <div className="particle-system"></div>;
}

export default Particles;