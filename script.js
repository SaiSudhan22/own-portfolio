/* ==========================================================================
   JavaScript Functionality - Anti-Gravity Portfolio Website
   Author: Antigravity Code Assistant
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // 1. STARFIELD CANVAS ANIMATION
  const canvas = document.getElementById('space-canvas');
  if (canvas) {
    const ctx = canvas.getContext('2d');
    let stars = [];
    const starCount = 150;
    
    // Set Canvas Size
    function resizeCanvas() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      initStars();
    }
    
    // Star Object Definition
    class Star {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2;
        this.speedX = (Math.random() - 0.5) * 0.2; // Slow drift
        this.speedY = (Math.random() - 0.5) * 0.2;
        this.opacity = Math.random();
        this.opacitySpeed = 0.005 + Math.random() * 0.01;
      }
      
      update() {
        this.x += this.speedX;
        this.y += this.speedY;
        
        // Wrap stars around screen edges
        if (this.x < 0) this.x = canvas.width;
        if (this.x > canvas.width) this.x = 0;
        if (this.y < 0) this.y = canvas.height;
        if (this.y > canvas.height) this.y = 0;
        
        // Twinkle effect
        this.opacity += this.opacitySpeed;
        if (this.opacity > 1 || this.opacity < 0) {
          this.opacitySpeed = -this.opacitySpeed;
        }
      }
      
      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(243, 240, 255, ${this.opacity})`;
        ctx.shadowBlur = this.size > 1.2 ? 4 : 0;
        ctx.shadowColor = '#00f2fe';
        ctx.fill();
      }
    }
    
    function initStars() {
      stars = [];
      for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
      }
    }
    
    function animate() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      stars.forEach(star => {
        star.update();
        star.draw();
      });
      requestAnimationFrame(animate);
    }
    
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();
    animate();
  }

  // 2. DYNAMIC DRIFTING CODE ELEMENTS (Zero Gravity)
  const codeDriftContainer = document.getElementById('code-drift-container');
  if (codeDriftContainer) {
    const codeSnippets = [
      '<html lang="en">',
      'body { gravity: 0; }',
      'const isFloating = true;',
      'std::cout << "Float";',
      'printf("Orbiting");',
      '<?php echo $drift; ?>',
      'git commit -m "space"',
      'npm install antigravity',
      'flex-direction: column;',
      '#space-canvas { position: fixed; }',
      'void orbitPhysics() { }',
      'while(weightless) { }'
    ];
    
    // Clear initial markup placeholders to construct a beautifully scaled, automated particle cloud
    codeDriftContainer.innerHTML = '';
    
    const floatingElements = [];
    const elementCount = 12;
    
    for (let i = 0; i < elementCount; i++) {
      const el = document.createElement('div');
      el.className = 'floating-code';
      el.textContent = codeSnippets[i % codeSnippets.length];
      
      // Random coordinates
      let x = Math.random() * window.innerWidth;
      let y = Math.random() * window.innerHeight;
      
      // Scale variations (further objects are smaller/dimmer)
      const depth = Math.random(); // 0 to 1
      const fontSize = 10 + depth * 14; // 10px to 24px
      const opacity = 0.05 + depth * 0.15; // 5% to 20%
      const blurVal = (1 - depth) * 2; // Further away has slight blur
      
      el.style.fontSize = `${fontSize}px`;
      el.style.opacity = opacity;
      if (blurVal > 0.5) {
        el.style.filter = `blur(${blurVal}px)`;
      }
      
      codeDriftContainer.appendChild(el);
      
      floatingElements.push({
        element: el,
        x: x,
        y: y,
        depth: depth,
        speedX: (0.1 + Math.random() * 0.3) * (Math.random() > 0.5 ? 1 : -1),
        speedY: (0.1 + Math.random() * 0.2) * (Math.random() > 0.5 ? 1 : -1),
        angle: Math.random() * Math.PI * 2,
        oscillationSpeed: 0.002 + Math.random() * 0.005,
        oscillationRange: 1 + Math.random() * 3,
        width: el.offsetWidth || 150,
        height: el.offsetHeight || 24
      });
    }
    
    function updateFloatingElements() {
      const width = window.innerWidth;
      const height = window.innerHeight;
      
      floatingElements.forEach(item => {
        // Normal drift movement
        item.x += item.speedX;
        
        // Sine wave vertical float overlay to simulate weightlessness
        item.angle += item.oscillationSpeed;
        item.y += item.speedY + Math.sin(item.angle) * 0.08 * item.oscillationRange;
        
        // Boundaries wrapping
        if (item.x < -item.width - 100) item.x = width + 50;
        if (item.x > width + 100) item.x = -item.width - 50;
        if (item.y < -item.height - 100) item.y = height + 50;
        if (item.y > height + 100) item.y = -item.height - 50;
        
        // Apply GPU transform
        item.element.style.transform = `translate3d(${item.x}px, ${item.y}px, 0)`;
      });
      
      requestAnimationFrame(updateFloatingElements);
    }
    
    // Tiny delay to allow offset dimensions calculation
    setTimeout(updateFloatingElements, 100);
  }

  // 3. RADIAL CARD GLOW EFFECTS (Mouse tracking)
  const cards = document.querySelectorAll('.skill-card');
  cards.forEach(card => {
    card.addEventListener('mousemove', e => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left; // x coordinate within the element
      const y = e.clientY - rect.top;  // y coordinate within the element
      
      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });

  // 4. HEADER BACKGROUND TRANSITION ON SCROLL
  const header = document.getElementById('main-header');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  });

  // 5. INTERSECTION OBSERVER FOR SCROLL REVEAL & PROGRESS BARS
  const revealElements = document.querySelectorAll('.reveal');
  const observerOptions = {
    threshold: 0.12,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        
        // Trigger Skill card progress bar animation
        if (entry.target.classList.contains('skill-card')) {
          const progress = entry.target.querySelector('.skill-progress');
          if (progress) {
            const targetVal = progress.getAttribute('data-progress');
            progress.style.width = targetVal;
          }
        }
        
        observer.unobserve(entry.target); // Reveal animation only runs once
      }
    });
  }, observerOptions);

  revealElements.forEach(el => {
    observer.observe(el);
  });

  // 6. ACTIVE NAVIGATION LINK SYNC ON SCROLL
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-link');

  window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.clientHeight;
      if (window.scrollY >= sectionTop - 150) {
        current = section.getAttribute('id');
      }
    });

    navLinks.forEach(link => {
      link.classList.remove('active');
      const href = link.getAttribute('href').slice(1);
      if (href === current) {
        link.style.color = 'var(--color-secondary)';
        link.style.textShadow = 'var(--glow-cyan)';
      } else {
        link.style.color = '';
        link.style.textShadow = '';
      }
    });
  });

  // 7. MOBILE HAMBURGER MENU TOGGLE
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const navMenu = document.getElementById('nav-menu');
  
  if (mobileToggle && navMenu) {
    mobileToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const icon = mobileToggle.querySelector('i');
      if (navMenu.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');
      } else {
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      }
    });

    // Close mobile nav when link is clicked
    navMenu.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
      });
    });
  }

  // 8. CONTACT FORM SIMULATOR SUBMISSION
  const contactForm = document.getElementById('contact-form');
  const formFeedback = document.getElementById('form-feedback');
  
  if (contactForm && formFeedback) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const submitBtn = contactForm.querySelector('button[type="submit"]');
      const originalText = submitBtn.textContent;
      
      // Update button state during transmission
      submitBtn.textContent = 'Transmitting...';
      submitBtn.disabled = true;
      
      setTimeout(() => {
        submitBtn.textContent = originalText;
        submitBtn.disabled = false;
        
        // Show success visual indicator
        formFeedback.classList.add('success');
        
        // Reset Inputs
        contactForm.reset();
        
        // Fade out success notification
        setTimeout(() => {
          formFeedback.classList.remove('success');
        }, 5000);
      }, 1500);
    });
  }
});
