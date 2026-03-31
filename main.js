// Navigation Logic
const sections = document.querySelectorAll('.page-section');
const navLinks = document.querySelectorAll('[data-nav]');
function switchSection(targetId) {
  sections.forEach(section => {
    section.style.display = 'none';
    if (section.id === `section-${targetId}`) {
      section.style.display = 'block';
      window.scrollTo(0, 0);
    }
  });
  
  // Re-run intersection observer for the new section
  initReveal();
}

// Mobile menu toggle
const burgerBtn = document.getElementById('burger-btn');
const navMenu = document.getElementById('nav-menu');
const navUl = navMenu ? navMenu.querySelector('ul') : null;

if (burgerBtn && navUl) {
  burgerBtn.addEventListener('click', () => {
    burgerBtn.classList.toggle('active');
    navUl.classList.toggle('active');
  });
}

navLinks.forEach(link => {
  link.addEventListener('click', (e) => {
    // Close mobile menu on click
    if (burgerBtn && navUl) {
      burgerBtn.classList.remove('active');
      navUl.classList.remove('active');
    }

    const target = link.getAttribute('data-nav');
    if (target === 'home' || target === 'sobre' || target === 'franqueado') {
      e.preventDefault();
      switchSection(target);
      // Update active state in nav (optional)
    }
  });
});

// Scroll Reveal Animation (Intersection Observer)
function initReveal() {
  const revealElements = document.querySelectorAll('[data-reveal]');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  revealElements.forEach(el => observer.observe(el));
}

// Franchisee Scroll Logic
const btnScrollForm = document.getElementById('btn-scroll-form');
if (btnScrollForm) {
  btnScrollForm.addEventListener('click', () => {
    const formSection = document.getElementById('form-contato');
    if (formSection) {
      formSection.scrollIntoView({ behavior: 'smooth' });
    }
  });
}

// Initial Call
document.addEventListener('DOMContentLoaded', () => {
  initReveal();
});

// Franchise Form Handler
const franqForm = document.getElementById('franq-form');
if (franqForm) {
  franqForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    const btn = franqForm.querySelector('button');
    const originalText = btn.innerText;
    btn.innerText = 'Enviando...';
    btn.disabled = true;
    
    try {
      const response = await fetch(franqForm.action, {
        method: franqForm.method,
        body: new FormData(franqForm),
        headers: {
            'Accept': 'application/json'
        }
      });
      
      if (response.ok) {
        document.getElementById('form-feedback').style.display = 'block';
        document.getElementById('form-error').style.display = 'none';
        franqForm.reset();
        
        // Hide success message after 6 seconds
        setTimeout(() => {
          document.getElementById('form-feedback').style.display = 'none';
        }, 6000);
      } else {
        document.getElementById('form-error').style.display = 'block';
        document.getElementById('form-feedback').style.display = 'none';
      }
    } catch (error) {
      document.getElementById('form-error').style.display = 'block';
      document.getElementById('form-feedback').style.display = 'none';
    }
    
    btn.innerText = originalText;
    btn.disabled = false;
  });
}
