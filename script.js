/* ===========================================================
   DAMILOLA AGBAJE — PORTFOLIO SCRIPT
   Vanilla JS only. Organized by feature, each self-contained
   so sections can be reused/edited independently.
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {

  /* -----------------------------------------------------------
     1. STICKY NAV — background on scroll
  ----------------------------------------------------------- */
  const nav = document.getElementById('nav');

  function handleNavBackground() {
    if (window.scrollY > 20) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  }

  /* -----------------------------------------------------------
     2. MOBILE HAMBURGER MENU
  ----------------------------------------------------------- */
  const navToggle = document.getElementById('navToggle');
  const navLinksWrap = document.getElementById('navLinks');

  navToggle.addEventListener('click', () => {
    const isOpen = navLinksWrap.classList.toggle('is-open');
    navToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  // Close mobile menu after clicking a link
  navLinksWrap.querySelectorAll('.nav__link').forEach((link) => {
    link.addEventListener('click', () => {
      navLinksWrap.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
    });
  });

  /* -----------------------------------------------------------
     3. SCROLLSPY — highlight active nav link based on section
  ----------------------------------------------------------- */
  const sections = document.querySelectorAll('section[id]');
  const navLinkEls = document.querySelectorAll('.nav__link');

  function updateActiveLink() {
    let currentSectionId = '';
    const scrollPos = window.scrollY + 140; // offset for sticky nav

    sections.forEach((section) => {
      if (scrollPos >= section.offsetTop) {
        currentSectionId = section.getAttribute('id');
      }
    });

    navLinkEls.forEach((link) => {
      link.classList.toggle(
        'is-active',
        link.dataset.section === currentSectionId
      );
    });
  }

  /* -----------------------------------------------------------
     4. SCROLL PROGRESS INDICATOR
  ----------------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');

  function updateScrollProgress() {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    scrollProgress.style.width = `${progress}%`;
  }

  /* -----------------------------------------------------------
     5. BACK TO TOP BUTTON
  ----------------------------------------------------------- */
  const backToTopBtn = document.getElementById('backToTop');

  function toggleBackToTop() {
    if (window.scrollY > 500) {
      backToTopBtn.classList.add('is-visible');
    } else {
      backToTopBtn.classList.remove('is-visible');
    }
  }

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  /* -----------------------------------------------------------
     6. COMBINED SCROLL LISTENER (throttled via rAF)
  ----------------------------------------------------------- */
  let scrollTicking = false;

  function onScroll() {
    if (!scrollTicking) {
      requestAnimationFrame(() => {
        handleNavBackground();
        updateActiveLink();
        updateScrollProgress();
        toggleBackToTop();
        scrollTicking = false;
      });
      scrollTicking = true;
    }
  }

  window.addEventListener('scroll', onScroll);
  onScroll(); // run once on load

  /* -----------------------------------------------------------
     7. ROTATING HERO TEXT
     Fades/slides between messages every 3.5s (not a typewriter).
  ----------------------------------------------------------- */
  const rotatorMessages = [
    'Crafting beautiful user interfaces.',
    'Building responsive web applications.',
    'Turning ideas into digital experiences.',
    'Passionate about clean code.',
    'Always learning. Always building.'
  ];

  const rotatorTextEl = document.getElementById('rotatorText');
  let rotatorIndex = 0;

  function rotateHeroText() {
    rotatorTextEl.classList.add('is-changing');

    setTimeout(() => {
      rotatorIndex = (rotatorIndex + 1) % rotatorMessages.length;
      rotatorTextEl.textContent = rotatorMessages[rotatorIndex];
      rotatorTextEl.classList.remove('is-changing');
    }, 450); // matches CSS transition duration
  }

  setInterval(rotateHeroText, 3800);

  /* -----------------------------------------------------------
     8. SCROLL-TRIGGERED REVEAL ANIMATIONS
     Applies to About / Skills / Projects / Contact elements.
  ----------------------------------------------------------- */
  const revealEls = document.querySelectorAll('.reveal-on-scroll, .reveal-up-scroll');

  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        // Stagger project/skill cards slightly for a premium feel
        const delay = entry.target.dataset.staggerIndex
          ? Number(entry.target.dataset.staggerIndex) * 90
          : 0;

        setTimeout(() => {
          entry.target.classList.add('is-visible');
        }, delay);

        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });

  revealEls.forEach((el) => revealObserver.observe(el));

  // Stagger skill cards and project cards based on their position in the grid
  document.querySelectorAll('.skill-card').forEach((card, i) => {
    card.classList.add('reveal-on-scroll');
    card.dataset.staggerIndex = i;
    revealObserver.observe(card);
  });

  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.dataset.staggerIndex = i;
  });

  /* -----------------------------------------------------------
     9. ANIMATED STAT COUNTERS (About section)
  ----------------------------------------------------------- */
  const statEls = document.querySelectorAll('.about__stat-num');

  const statObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        animateCount(entry.target);
        statObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.4 });

  statEls.forEach((el) => statObserver.observe(el));

  function animateCount(el) {
    const target = Number(el.dataset.count);
    const duration = 1200;
    const startTime = performance.now();

    function tick(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
      el.textContent = Math.round(eased * target);

      if (progress < 1) {
        requestAnimationFrame(tick);
      } else {
        el.textContent = target;
      }
    }

    requestAnimationFrame(tick);
  }

  /* -----------------------------------------------------------
     10. CONTACT FORM — front-end only validation & feedback
     (No backend wired up — swap the setTimeout block for a real
     fetch() call to your form handler / API when ready.)
  ----------------------------------------------------------- */
  const contactForm = document.getElementById('contactForm');
  const formStatus = document.getElementById('formStatus');
  const formBtnText = document.getElementById('formBtnText');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = contactForm.name.value.trim();
    const email = contactForm.email.value.trim();
    const message = contactForm.message.value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in every field before sending.';
      formStatus.style.color = '#FF8A8A';
      return;
    }

    formBtnText.textContent = 'Sending...';

    // Simulated send — replace with real submission logic later
    setTimeout(() => {
      formBtnText.textContent = 'Send Message';
      formStatus.textContent = `Thanks, ${name.split(' ')[0]}! Your message has been noted.`;
      formStatus.style.color = '';
      contactForm.reset();
    }, 900);
  });

});