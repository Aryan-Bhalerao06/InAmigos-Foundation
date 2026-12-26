/**
 * InAmigos Foundation Awareness Website
 * Interactive Navigation, Project Modal, Gallery Filter/Lightbox,
 * Impact Counters, Copy Utilities & Inquiry Form Handling
 */

document.addEventListener('DOMContentLoaded', () => {
  const header = document.getElementById('site-header');
  const navToggle = document.getElementById('nav-toggle');
  const primaryNav = document.getElementById('primary-nav');
  const navLinks = document.querySelectorAll('.nav-link');

  /* ------------------------------------------------------------------------
     1. Verified Project Data (from inamigosfoundation.org.in)
     ------------------------------------------------------------------------ */
  const PROJECTS = {
    sewa: {
      title: 'Project Sewa',
      category: 'Hunger & Relief',
      tagline: 'Serving Humanity with Compassion',
      image: 'assets/images/banner-sewa.webp',
      imageAlt: 'Packaged InAmigos Foundation meals and biscuits prepared for Project Sewa distribution',
      overview:
        'Tackling hunger and inadequate clothing among impoverished communities, Project Sewa provides nutritious meals and essential clothing. Beyond meeting basic needs, it fosters dignity and raises awareness about food security, ensuring families do not go to bed hungry or suffer in extreme weather.',
      activities: [
        'Community meal distribution drives',
        'Clothing and blanket collection for winter relief',
        'Food security awareness campaigns'
      ],
      stat: '50,000+ meals & clothing distributed',
      url: 'https://inamigosfoundation.org.in/causes/sewa'
    },
    bachpanshala: {
      title: 'Project BachpanShala',
      category: 'Child Education',
      tagline: 'Nurturing Young Minds, Building Bright Futures',
      image: 'assets/images/banner-bachpanshala.webp',
      imageAlt: 'Smiling children holding a classroom slate during Project BachpanShala',
      overview:
        'Education is a powerful tool to break the cycle of poverty. Project BachpanShala offers children access to quality education, arranges learning sessions, digital literacy and life-skills training, and provides school supplies—ensuring every child has the opportunity to learn and grow.',
      activities: [
        'Community learning sessions & workshops',
        'Summer camps and mentorship programmes',
        'Awareness campaigns on children’s rights and education'
      ],
      stat: '1,000s of children reached through learning sessions',
      url: 'https://inamigosfoundation.org.in/causes/bachpanshala'
    },
    jeev: {
      title: 'Project Jeev',
      category: 'Animal Welfare',
      tagline: 'Empowering Lives, Spreading Compassion',
      image: 'assets/images/banner-jeev.webp',
      imageAlt: 'Stray community dogs being fed during a Project Jeev animal welfare drive',
      overview:
        '“Jeev” means living beings in Hindi. Project Jeev was initiated to help animals who have nowhere to turn—feeding strays daily, building makeshift shelters, and offering emotional support and companionship through dedicated volunteers.',
      activities: [
        'Daily feeding drives for stray dogs, cats, and cows',
        'Makeshift shelter building',
        'Volunteer companionship visits'
      ],
      stat: '50+ animals fed daily',
      url: 'https://inamigosfoundation.org.in/causes/jeev'
    },
    udaan: {
      title: 'Project Udaan',
      category: 'Women Empowerment',
      tagline: 'Soaring Towards a Brighter Future',
      image: 'assets/images/project-udaan.jpg',
      imageAlt: 'Woman working at a sewing machine under Project Udaan skill training',
      overview:
        'A just society begins with empowered women. Project Udaan supports women through skill training—from tailoring and handicrafts to digital literacy and entrepreneurship—alongside awareness campaigns on leadership, rights, health, and menstrual hygiene in collaboration with rural self-help groups.',
      activities: [
        'Skill training in tailoring, handicrafts, and digital literacy',
        'Entrepreneurship & microfinance support',
        'Leadership, rights, and health workshops'
      ],
      stat: '900+ women empowered',
      url: 'https://inamigosfoundation.org.in/causes/udaan'
    },
    prakriti: {
      title: 'Project Prakriti',
      category: 'Environment',
      tagline: 'Plant for a Better Tomorrow',
      image: 'assets/images/banner-prakriti.webp',
      imageAlt: 'Hands watering a newly planted sapling during Project Prakriti',
      overview:
        'Focused on environmental sustainability, Project Prakriti organizes tree-planting drives, clean-up campaigns, and conservation workshops—involving local communities to instill a lasting sense of environmental responsibility for a healthier planet.',
      activities: [
        'Community tree plantation drives',
        'Neighborhood clean-up campaigns',
        'Eco-friendly agriculture support & conservation workshops'
      ],
      stat: '20,000+ saplings planted',
      url: 'https://inamigosfoundation.org.in/causes/prakriti'
    },
    vikas: {
      title: 'Project Vikas',
      category: 'Youth & Skills',
      tagline: 'Employability Through Skill Development',
      image: 'assets/images/project-vikas.jpg',
      imageAlt: 'Youth collaborating on laptops during a Project Vikas internship workshop',
      overview:
        'Facilitating employment and skill development through structured internships across data operations, finance, research, content writing, digital marketing, and social work—bridging the gap between education and employability for young people across India.',
      activities: [
        'Structured PAN-India internship programmes',
        'Resume building & interview preparation',
        'Webinars, talent shows, and career guidance'
      ],
      stat: '30,000+ interns trained in 4 years',
      url: 'https://inamigosfoundation.org.in/causes/vikas'
    }
  };

  /* ------------------------------------------------------------------------
     2. Sticky Header & Mobile Menu
     ------------------------------------------------------------------------ */
  const setMenuOpen = (isOpen) => {
    primaryNav.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
  };

  navToggle.addEventListener('click', () => {
    const currentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
    setMenuOpen(!currentlyOpen);
  });

  navLinks.forEach((link) => {
    link.addEventListener('click', () => setMenuOpen(false));
  });

  const navCta = document.querySelector('.nav-cta');
  if (navCta) {
    navCta.addEventListener('click', () => setMenuOpen(false));
  }

  window.addEventListener(
    'scroll',
    () => {
      header.classList.toggle('scrolled', window.scrollY > 24);
    },
    { passive: true }
  );

  /* Active section highlight on scroll */
  const sections = document.querySelectorAll('main section[id]');
  if ('IntersectionObserver' in window) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute('id');
            navLinks.forEach((link) => {
              link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
            });
          }
        });
      },
      { rootMargin: '-40% 0px -50% 0px' }
    );
    sections.forEach((section) => sectionObserver.observe(section));
  }

  /* ------------------------------------------------------------------------
     3. Scroll Reveal & Impact Counter Animation
     ------------------------------------------------------------------------ */
  const revealEls = document.querySelectorAll('[data-reveal]');
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const animateCounter = (el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || '';
    if (!target || prefersReducedMotion) return;

    const duration = 1200;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(target * eased);
      el.textContent = `${current.toLocaleString('en-IN')}${suffix}`;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = `${target.toLocaleString('en-IN')}${suffix}`;
      }
    };
    requestAnimationFrame(step);
  };

  if ('IntersectionObserver' in window && !prefersReducedMotion) {
    const revealObserver = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            if (entry.target.classList.contains('stats-grid')) {
              entry.target.querySelectorAll('[data-count]').forEach(animateCounter);
            }
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05, rootMargin: '0px 0px -20px 0px' }
    );
    revealEls.forEach((el) => revealObserver.observe(el));

    /* Ensure anchor jumps reveal target section immediately */
    window.addEventListener('hashchange', () => {
      const target = document.querySelector(window.location.hash);
      if (target) {
        target.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
      }
    });
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* ------------------------------------------------------------------------
     4. Project Details Modal
     ------------------------------------------------------------------------ */
  const projectModal = document.getElementById('project-modal');
  const modalClose = document.getElementById('modal-close');
  const modalImg = document.getElementById('modal-img');
  const modalCategory = document.getElementById('modal-category');
  const modalTitle = document.getElementById('modal-title');
  const modalTagline = document.getElementById('modal-tagline');
  const modalOverview = document.getElementById('modal-overview');
  const modalList = document.getElementById('modal-list');
  const modalStat = document.getElementById('modal-stat');
  const modalOfficialLink = document.getElementById('modal-official-link');
  let lastFocusedEl = null;

  const openProjectModal = (key) => {
    const project = PROJECTS[key];
    if (!project) return;

    lastFocusedEl = document.activeElement;
    modalImg.src = project.image;
    modalImg.alt = project.imageAlt;
    modalCategory.textContent = project.category;
    modalTitle.textContent = project.title;
    modalTagline.textContent = project.tagline;
    modalOverview.textContent = project.overview;
    modalStat.textContent = project.stat;
    modalOfficialLink.href = project.url;

    modalList.innerHTML = '';
    project.activities.forEach((item) => {
      const li = document.createElement('li');
      li.textContent = item;
      modalList.appendChild(li);
    });

    projectModal.hidden = false;
    document.body.style.overflow = 'hidden';
    modalClose.focus();
  };

  const closeProjectModal = () => {
    projectModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  };

  document.querySelectorAll('.project-learn-btn').forEach((btn) => {
    btn.addEventListener('click', () => openProjectModal(btn.dataset.project));
  });

  modalClose.addEventListener('click', closeProjectModal);
  projectModal.addEventListener('click', (e) => {
    if (e.target === projectModal) closeProjectModal();
  });

  /* ------------------------------------------------------------------------
     5. Gallery Filters & Lightbox
     ------------------------------------------------------------------------ */
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  const galleryTriggers = Array.from(document.querySelectorAll('.gallery-trigger'));

  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxPrev = document.getElementById('lightbox-prev');
  const lightboxNext = document.getElementById('lightbox-next');
  let activeGalleryIndex = 0;

  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const filter = btn.dataset.filter;
      filterBtns.forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');

      galleryItems.forEach((item) => {
        const match = filter === 'all' || item.dataset.category === filter;
        item.hidden = !match;
      });
    });
  });

  const showLightboxSlide = (index) => {
    const visibleTriggers = galleryTriggers.filter((t) => !t.closest('.gallery-item').hidden);
    if (visibleTriggers.length === 0) return;

    activeGalleryIndex = (index + visibleTriggers.length) % visibleTriggers.length;
    const trigger = visibleTriggers[activeGalleryIndex];
    const img = trigger.querySelector('img');
    const title = trigger.querySelector('.gallery-caption strong')?.textContent || '';
    const subtitle = trigger.querySelector('.gallery-caption span:last-child')?.textContent || '';

    lightboxImg.src = img.src;
    lightboxImg.alt = img.alt;
    lightboxCaption.textContent = subtitle ? `${title} — ${subtitle}` : title;
  };

  const openLightbox = (clickedTrigger) => {
    lastFocusedEl = document.activeElement;
    const visibleTriggers = galleryTriggers.filter((t) => !t.closest('.gallery-item').hidden);
    const idx = visibleTriggers.indexOf(clickedTrigger);
    showLightboxSlide(idx >= 0 ? idx : 0);
    lightboxModal.hidden = false;
    document.body.style.overflow = 'hidden';
    lightboxClose.focus();
  };

  const closeLightbox = () => {
    lightboxModal.hidden = true;
    document.body.style.overflow = '';
    if (lastFocusedEl) lastFocusedEl.focus();
  };

  galleryTriggers.forEach((trigger) => {
    trigger.addEventListener('click', () => openLightbox(trigger));
  });

  lightboxClose.addEventListener('click', closeLightbox);
  lightboxPrev.addEventListener('click', () => showLightboxSlide(activeGalleryIndex - 1));
  lightboxNext.addEventListener('click', () => showLightboxSlide(activeGalleryIndex + 1));
  lightboxModal.addEventListener('click', (e) => {
    if (e.target === lightboxModal) closeLightbox();
  });

  /* Keyboard Escape & Arrow Navigation for Modals */
  document.addEventListener('keydown', (e) => {
    if (!projectModal.hidden && e.key === 'Escape') {
      closeProjectModal();
    }
    if (!lightboxModal.hidden) {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') showLightboxSlide(activeGalleryIndex - 1);
      if (e.key === 'ArrowRight') showLightboxSlide(activeGalleryIndex + 1);
    }
  });

  /* ------------------------------------------------------------------------
     6. Copy-to-Clipboard & Contact Inquiry Form
     ------------------------------------------------------------------------ */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const value = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(value);
        const original = btn.textContent;
        btn.textContent = 'Copied!';
        setTimeout(() => {
          btn.textContent = original;
        }, 1800);
      } catch {
        btn.textContent = 'Press Ctrl+C';
      }
    });
  });

  const contactForm = document.getElementById('contact-form');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = document.getElementById('contact-name').value.trim();
    const email = document.getElementById('contact-email').value.trim();
    const topic = document.getElementById('contact-topic').value;
    const message = document.getElementById('contact-message').value.trim();

    if (!name || !email || !message) {
      formStatus.textContent = 'Please fill in your name, email address, and message.';
      formStatus.className = 'form-status is-error';
      return;
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(email)) {
      formStatus.textContent = 'Please enter a valid email address.';
      formStatus.className = 'form-status is-error';
      return;
    }

    const subject = encodeURIComponent(`[${topic}] Inquiry from ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\nInterest: ${topic}\n\nMessage:\n${message}`);
    const mailtoUrl = `mailto:support@inamigosfoundation.org.in?subject=${subject}&body=${body}`;

    formStatus.textContent = 'Opening your email app addressed to support@inamigosfoundation.org.in…';
    formStatus.className = 'form-status is-success';
    window.location.href = mailtoUrl;
  });

  /* ------------------------------------------------------------------------
     7. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
