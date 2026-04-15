/* ========================================
   ANTIGRAVITY — PRESENTACIÓN PAQUETES 2026
   Interactive JavaScript
   ======================================== */

// ============ INTERSECTION OBSERVER: ANIMATE ON SCROLL ============
const observerOptions = {
  threshold: 0.15,
  rootMargin: '0px 0px -50px 0px'
};

const animateOnScroll = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      
      // Stagger children animations
      const children = entry.target.querySelectorAll(
        '.stat-card, .pillar-card, .service-card, .niche-tag, .diff-card, .price-card, .monthly-card, .process-step, .insight-item'
      );
      children.forEach((child, i) => {
        child.style.transitionDelay = `${i * 0.08}s`;
        child.classList.add('animate-in');
      });
    }
  });
}, observerOptions);

// Observe all slides
document.querySelectorAll('.slide').forEach(slide => {
  animateOnScroll.observe(slide);
});

// ============ NAV DOTS: HIGHLIGHT ACTIVE ============
const slides = document.querySelectorAll('.slide');
const dots = document.querySelectorAll('.dot');

const navObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.id;
      dots.forEach(dot => {
        dot.classList.toggle('active', dot.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

slides.forEach(slide => navObserver.observe(slide));

// ============ COUNTER ANIMATION ============
function animateCounter(el) {
  const target = el.textContent;
  const numMatch = target.match(/[\d,]+/);
  if (!numMatch) return;
  
  const finalNum = parseInt(numMatch[0].replace(/,/g, ''));
  const prefix = target.substring(0, target.indexOf(numMatch[0]));
  const suffix = target.substring(target.indexOf(numMatch[0]) + numMatch[0].length);
  const duration = 1500;
  const startTime = performance.now();
  
  function update(currentTime) {
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(eased * finalNum);
    
    el.textContent = prefix + current.toLocaleString() + suffix;
    
    if (progress < 1) {
      requestAnimationFrame(update);
    } else {
      el.textContent = target;
    }
  }
  
  requestAnimationFrame(update);
}

const counterObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !entry.target.dataset.animated) {
      entry.target.dataset.animated = 'true';
      animateCounter(entry.target);
    }
  });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-num, .insight-num').forEach(el => {
  counterObserver.observe(el);
});

// ============ SMOOTH SCROLL FOR NAV DOTS ============
dots.forEach(dot => {
  dot.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.querySelector(dot.getAttribute('href'));
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

// ============ CSS FOR ANIMATIONS (injected) ============
const style = document.createElement('style');
style.textContent = `
  .stat-card, .pillar-card, .service-card, .niche-tag, 
  .diff-card, .price-card, .monthly-card, .process-step,
  .insight-item {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.6s ease, transform 0.6s ease;
  }
  
  .animate-in {
    opacity: 1 !important;
    transform: translateY(0) !important;
  }
  
  .slide .sec-title,
  .slide .sec-desc,
  .slide .section-chip {
    opacity: 0;
    transform: translateY(20px);
    transition: opacity 0.8s ease, transform 0.8s ease;
  }
  
  .slide.in-view .sec-title,
  .slide.in-view .sec-desc,
  .slide.in-view .section-chip {
    opacity: 1;
    transform: translateY(0);
  }
  
  .slide.in-view .sec-desc { transition-delay: 0.15s; }
  .slide.in-view .sec-title { transition-delay: 0.05s; }
  
  .price-card:hover .price-cta {
    transform: translateY(-2px);
    box-shadow: 0 8px 30px rgba(0,0,0,0.3);
  }
`;
document.head.appendChild(style);

// ============ PRICING CTA BUTTONS ============
document.querySelectorAll('.price-cta').forEach(btn => {
  btn.addEventListener('click', () => {
    const card = btn.closest('.price-card');
    const tier = card.querySelector('.price-tier span').textContent;
    const price = card.querySelector('.number').textContent;
    const msg = encodeURIComponent(
      `¡Hola! Me interesa el paquete *${tier}* ($${price} MXN) de Antigravity Web. ¿Podemos agendar una llamada?`
    );
    window.open(`https://wa.me/?text=${msg}`, '_blank');
  });
});

console.log('🚀 Antigravity Web — Presentación 2026 cargada correctamente');
