// ==========================================
// VANILLA JAVASCRIPT - Christian Paul Atillo
// ==========================================

document.addEventListener('DOMContentLoaded', () => {
  initializeLiveTime();
  initializeCounters();
  initializeScrollEffects();
  initializeMouseSpotlight();
  setCopyrightYear();
  initializeEmailEnhancement();
  initializeIntegratedCalendly();
  initializeScrollFloater();
});

function initializeLiveTime() {
  function updateTime() {
    try {
      const now = new Date();
      const manilaTime = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Manila' }));
      const h = String(manilaTime.getHours()).padStart(2, '0');
      const m = String(manilaTime.getMinutes()).padStart(2, '0');
      const s = String(manilaTime.getSeconds()).padStart(2, '0');
      const timeElement = document.getElementById('liveTime');
      if (timeElement) timeElement.textContent = `${h}:${m}:${s}`;
    } catch (e) {}
  }
  updateTime();
  setInterval(updateTime, 1000);
}

function initializeCounters() {
  const counters = document.querySelectorAll('.counter');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting && !entry.target.classList.contains('counted')) {
        entry.target.classList.add('counted');
        animateCounter(entry.target, parseInt(entry.target.getAttribute('data-target')));
      }
    });
  }, { threshold: 0.2 });
  counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
  const duration = 1600;
  const start = performance.now();
  const animate = (now) => {
    const progress = Math.min((now - start) / duration, 1);
    const easeProgress = 1 - Math.pow(1 - progress, 3);
    const current = Math.floor(easeProgress * target);
    element.textContent = current;
    if (progress < 1) requestAnimationFrame(animate);
    else element.textContent = target;
  };
  requestAnimationFrame(animate);
}

function initializeScrollEffects() {
  let scrolled = false;
  const header = document.querySelector('.header');
  window.addEventListener('scroll', () => {
    const isScrolled = window.scrollY > 24;
    if (isScrolled !== scrolled) {
      scrolled = isScrolled;
      if (scrolled) header.classList.add('scrolled');
      else header.classList.remove('scrolled');
    }
  }, { passive: true });
}

function initializeMouseSpotlight() {
  const spotlight = document.getElementById('heroSpotlight');
  if (!spotlight) return;
  document.addEventListener('mousemove', (e) => {
    const x = (e.clientX / window.innerWidth) * 100;
    const y = (e.clientY / window.innerHeight) * 100;
    spotlight.style.background = `radial-gradient(600px circle at ${x}% ${y}%, rgba(16,185,129,0.06) 0%, transparent 70%)`;
  }, { passive: true });
}

function toggleMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.classList.toggle('open');
  mobileMenu.classList.toggle('open');
}

function closeMobileMenu() {
  const hamburger = document.getElementById('hamburgerBtn');
  const mobileMenu = document.getElementById('mobileMenu');
  hamburger.classList.remove('open');
  mobileMenu.classList.remove('open');
}

function scrollToTop(event) {
  event.preventDefault();
  window.scrollTo({ top: 0, behavior: 'smooth' });
  closeMobileMenu();
}

function selectExperience(index) {
  document.querySelectorAll('.experience-btn').forEach((btn, i) => {
    if (i === index) btn.classList.add('active');
    else btn.classList.remove('active');
  });
  document.querySelectorAll('.exp-detail-panel').forEach((panel, i) => {
    if (i === index) panel.classList.add('active');
    else panel.classList.remove('active');
  });
}

function setCopyrightYear() {
  const element = document.getElementById('copyrightYear');
  if (element) element.textContent = `© ${new Date().getFullYear()} CHRISTIAN PAUL ATILLO — ALL RIGHTS RESERVED`;
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function (e) {
    const href = this.getAttribute('href');
    if (href === '#') return;
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      closeMobileMenu();
      target.scrollIntoView({ behavior: 'smooth' });
    }
  });
});

window.addEventListener('scroll', () => {
  const headerAccent = document.getElementById('headerAccent');
  if (!headerAccent) return;
  headerAccent.style.display = window.scrollY > 24 ? 'block' : 'none';
}, { passive: true });

function initializeEmailEnhancement() {
  const emailLink = document.querySelector('.footer-buttons .btn-secondary[href^="mailto:"]');
  if (!emailLink) return;
  const emailAddress = emailLink.getAttribute('href').replace('mailto:', '');
  let toast = document.getElementById('proToast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'proToast';
    toast.style.cssText = 'position:fixed;bottom:2rem;left:50%;transform:translateX(-50%) translateY(30px);background:#1a1a1f;backdrop-filter:blur(12px);padding:0.75rem 1.5rem;border-radius:60px;display:flex;align-items:center;gap:0.75rem;font-family:"JetBrains Mono",monospace;font-size:0.8rem;color:#e4e4e7;border:1px solid rgba(16,185,129,0.3);box-shadow:0 10px 25px -5px rgba(0,0,0,0.3);z-index:9999;opacity:0;transition:all 0.2s ease;pointer-events:none;';
    toast.innerHTML = '<span>📋</span><span id="toastMsg">Email copied! Opening mail...</span>';
    document.body.appendChild(toast);
    const style = document.createElement('style');
    style.textContent = '#proToast.show{opacity:1!important;transform:translateX(-50%) translateY(0)!important}';
    document.head.appendChild(style);
  }
  function showToast(msg, icon) {
    const msgSpan = toast.querySelector('#toastMsg');
    const iconSpan = toast.querySelector('span:first-child');
    if (iconSpan) iconSpan.innerHTML = icon || '📋';
    if (msgSpan) msgSpan.innerText = msg;
    toast.classList.remove('show');
    void toast.offsetWidth;
    toast.classList.add('show');
    setTimeout(function(){ toast.classList.remove('show'); }, 2500);
  }
  emailLink.addEventListener('click', function(e) {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(emailAddress).then(function(){ showToast('Email address copied! Opening your mail app...', '✉️'); }).catch(function(){ showToast('Opening email client...', '📧'); });
    } else {
      showToast('Opening email client...', '📧');
    }
  });
}

function initializeIntegratedCalendly() {
  const modal = document.getElementById('calendlyIntegratedModal');
  const step1 = document.getElementById('calendlyStep1');
  const step2 = document.getElementById('calendlyStep2');
  const form = document.getElementById('calendlyInfoForm');
  const closeBtn = document.getElementById('closeIntegratedModal');
  if (!modal || !step1 || !step2 || !form) return;

  window.openCalendly = function() {
    modal.classList.add('open');
    step1.style.display = 'block';
    step2.style.display = 'none';
    form.reset();
  };

  function closeModal() {
    modal.classList.remove('open');
  }
  if (closeBtn) closeBtn.addEventListener('click', closeModal);
  modal.addEventListener('click', function(e) {
    if (e.target === modal) closeModal();
  });

  form.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const name = document.getElementById('integratedName').value.trim();
    const email = document.getElementById('integratedEmail').value.trim();
    const message = document.getElementById('integratedMessage').value.trim();
    
    if (!name || !email) {
      alert('Please fill in your name and email.');
      return;
    }

    // Save to sessionStorage — email is sent from schedule.html only
    sessionStorage.setItem('calendly_name', name);
    sessionStorage.setItem('calendly_email', email);
    sessionStorage.setItem('calendly_message', message);
    window.location.href = 'schedule.html';
  });
}

function initializeScrollFloater() {
  const floater = document.getElementById('scrollFloater');
  if (!floater) return;
  let hidden = false;
  window.addEventListener('scroll', function() {
    if (window.scrollY > 100 && !hidden) {
      floater.classList.add('hidden');
      hidden = true;
    }
  }, { passive: true });
}