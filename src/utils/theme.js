export function initTheme() {
  console.log('Initializing theme...');
  
  // Mobile menu toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  
  if (hamburger) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
    });
  }
  
  // Close mobile menu when clicking on a link
  document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('active');
    });
  });
  
  // Header scroll effect
  window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // Form submission with enhanced validation
  const contactForm = document.querySelector('.contact-form form');
  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      // Add loading state
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Mengirim...';
      submitBtn.disabled = true;
      
      // Simulate API call
      setTimeout(() => {
        // Show success message
        const successMsg = document.createElement('div');
        successMsg.style.cssText = `
          position: fixed;
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          background: linear-gradient(135deg, var(--primary), var(--secondary));
          color: white;
          padding: 30px 50px;
          border-radius: 20px;
          box-shadow: var(--shadow-lg);
          z-index: 10000;
          text-align: center;
          font-weight: bold;
          font-size: 1.2rem;
        `;
        successMsg.innerHTML = `
          <i class="fas fa-check-circle" style="font-size: 3rem; margin-bottom: 15px; display: block;"></i>
          <div>Pesan berhasil dikirim! 🎉</div>
          <div style="font-size: 0.9rem; margin-top: 10px; opacity: 0.9;">Kami akan menghubungi Anda segera</div>
        `;
        document.body.appendChild(successMsg);
        
        // Reset form and button
        contactForm.reset();
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
        
        // Remove success message
        setTimeout(() => {
          successMsg.remove();
        }, 3000);
      }, 2000);
    });
  }

  // Initialize theme functionality
  initThemeSwitcher();
}

// Theme switching functionality
function initThemeSwitcher() {
  const themeButtons = document.querySelectorAll('.theme-btn');
  const html = document.documentElement;
  
  console.log('Theme buttons found:', themeButtons.length);
  
  // Load saved theme from localStorage
  const savedTheme = localStorage.getItem('theme') || 'default';
  console.log('Loading saved theme:', savedTheme);
  setTheme(savedTheme);
  
  themeButtons.forEach(button => {
    button.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      
      const theme = button.getAttribute('data-theme');
      console.log('Theme button clicked:', theme);
      setTheme(theme);
      localStorage.setItem('theme', theme);
      
      // Add click feedback
      button.style.transform = 'scale(0.9)';
      setTimeout(() => {
        button.style.transform = '';
      }, 150);
    });
  });
  
  function setTheme(theme) {
    console.log('Setting theme to:', theme);
    html.setAttribute('data-theme', theme);
    
    // Update active state of theme buttons
    themeButtons.forEach(btn => {
      if (btn.getAttribute('data-theme') === theme) {
        btn.classList.add('active');
        console.log('Button activated:', theme);
      } else {
        btn.classList.remove('active');
      }
    });
    
    // Update CSS variables for immediate feedback
    updateThemeColors(theme);
  }
  
  function updateThemeColors(theme) {
    const root = document.documentElement;
    
    switch(theme) {
      case 'neon':
        root.style.setProperty('--primary', '#00ff88');
        root.style.setProperty('--primary-dark', '#00cc6a');
        root.style.setProperty('--secondary', '#ff0080');
        root.style.setProperty('--light', '#0a0a0a');
        root.style.setProperty('--dark', '#ffffff');
        root.style.setProperty('--accent', '#00ffff');
        break;
      case 'cyberpunk':
        root.style.setProperty('--primary', '#ff0080');
        root.style.setProperty('--primary-dark', '#cc0066');
        root.style.setProperty('--secondary', '#00ffff');
        root.style.setProperty('--light', '#000000');
        root.style.setProperty('--dark', '#00ff00');
        root.style.setProperty('--accent', '#ffff00');
        break;
      case 'luxury':
        root.style.setProperty('--primary', '#d4af37');
        root.style.setProperty('--primary-dark', '#b8941f');
        root.style.setProperty('--secondary', '#c0c0c0');
        root.style.setProperty('--light', '#1a1a1a');
        root.style.setProperty('--dark', '#ffffff');
        root.style.setProperty('--accent', '#ffd700');
        break;
      case 'ocean':
        root.style.setProperty('--primary', '#0066cc');
        root.style.setProperty('--primary-dark', '#0052a3');
        root.style.setProperty('--secondary', '#00cccc');
        root.style.setProperty('--light', '#001f3f');
        root.style.setProperty('--dark', '#ffffff');
        root.style.setProperty('--accent', '#00ffcc');
        break;
      default:
        root.style.setProperty('--primary', '#6366f1');
        root.style.setProperty('--primary-dark', '#4f46e5');
        root.style.setProperty('--secondary', '#8b5cf6');
        root.style.setProperty('--light', '#0f172a');
        root.style.setProperty('--dark', '#f8fafc');
        root.style.setProperty('--accent', '#06d6a0');
    }
  }
}

// Enhanced animations
export function initAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const animationType = entry.target.dataset.animation || 'fade-in-up';
        entry.target.classList.add(animationType);
        
        // Stagger children animations
        const children = entry.target.querySelectorAll('[data-animation-child]');
        children.forEach((child, index) => {
          setTimeout(() => {
            child.classList.add(child.dataset.animationChild);
          }, index * 200);
        });
      }
    });
  }, observerOptions);

  // Observe all animated elements
  document.querySelectorAll('[data-animation]').forEach(el => {
    observer.observe(el);
  });
}