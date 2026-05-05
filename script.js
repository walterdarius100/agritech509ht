// Agri-Tech Production Script

'use strict';

document.addEventListener('DOMContentLoaded', function initAgriTechSite() {
  const CONFIG = {
    whatsappNumber: '+50936960292',
    carouselDelay: 5000
  };

  const services = [
    { title: 'Poulet de chair', category: 'Élevage', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80', text: 'Conception de poulailler, plan de production, équipements et accompagnement technique.' },
    { title: 'Poule pondeuse', category: 'Élevage', image: 'https://images.unsplash.com/photo-1589927986089-35812388d1f4?auto=format&fit=crop&w=900&q=80', text: 'Mise en place d’unités de ponte, suivi sanitaire, alimentation et rentabilité.' },
    { title: 'Incubateur / Écloserie', category: 'Technologie', image: 'https://images.unsplash.com/photo-1581092334651-ddf26d9a09d0?auto=format&fit=crop&w=900&q=80', text: 'Fabrication et accompagnement autour des incubateurs pour production de poussins.' },
    { title: 'Cuniculture', category: 'Élevage', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80', text: 'Clapiers modernes, formation, équipements et installation de fermes cunicoles.' },
    { title: 'Porcherie', category: 'Élevage', image: 'https://images.unsplash.com/photo-1603030173821-6f3c9d4b7c66?auto=format&fit=crop&w=900&q=80', text: 'Conception de porcherie, hygiène, alimentation, reproduction et suivi de croissance.' },
    { title: 'Pépinière', category: 'Production', image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=900&q=80', text: 'Implantation de pépinières, choix de semences, matériel et formation pratique.' },
    { title: 'Apiculture', category: 'Élevage', image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80', text: 'Conception de rucher, installation de ruches, formation et valorisation du miel.' },
    { title: 'Pisciculture', category: 'Élevage', image: 'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=900&q=80', text: 'Élevage de poissons, bassin, alimentation, densité et plan de production.' },
    { title: 'Gabionnage', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1597262975002-c5c3b14bbd62?auto=format&fit=crop&w=900&q=80', text: 'Solutions de protection, stabilisation de terrain et aménagement rural.' },
    { title: 'Irrigation', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=900&q=80', text: 'Systèmes d’irrigation adaptés aux cultures, au terrain et au budget disponible.' },
    { title: 'Biogaz', category: 'Technologie', image: 'https://images.unsplash.com/photo-1509395176047-4a66953fd231?auto=format&fit=crop&w=900&q=80', text: 'Valorisation des déchets organiques pour produire énergie et fertilisants.' },
    { title: 'Clôture métallique', category: 'Infrastructure', image: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=900&q=80', text: 'Clôtures agricoles pour sécuriser les exploitations, animaux et équipements.' }
  ];

  const courses = [
    { title: 'Cuniculture rentable (de 0 à revenus)', image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=900&q=80', level: 'Débutant', duration: '4 modules', status: 'Disponible', price: 'Accès immédiat après validation', text: 'Apprenez à lancer un élevage de lapins rentable avec une méthode claire étape par étape.', bonus: 'Support WhatsApp 7 jours' },
    { title: 'Poulet de chair : produire et vendre efficacement', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?auto=format&fit=crop&w=900&q=80', level: 'Intermédiaire', duration: '5 modules', status: 'Disponible', price: 'Accès immédiat après validation', text: 'Maîtrisez tout le cycle de production : installation, alimentation, santé et vente.', bonus: 'Plan de production inclus' },
    { title: 'Apiculture moderne simplifiée', image: 'https://images.unsplash.com/photo-1506806732259-39c2d0268443?auto=format&fit=crop&w=900&q=80', level: 'Débutant', duration: '3 modules', status: 'Bientôt disponible', price: 'Préinscription ouverte', text: 'Comprenez les bases pour démarrer un rucher et produire du miel.', bonus: 'Liste du matériel fournie' }
  ];

  const testimonials = [
    { name: 'Participant formation', role: 'Cuniculture', image: 'https://randomuser.me/api/portraits/men/32.jpg', text: 'L’accompagnement m’a permis de mieux comprendre les étapes avant de lancer mon élevage. Les explications étaient claires et pratiques.' },
    { name: 'Porteur de projet', role: 'Poulet de chair', image: 'https://randomuser.me/api/portraits/men/45.jpg', text: 'Agri-Tech m’a aidé à structurer mon idée et à voir les erreurs que je devais éviter avant d’investir.' },
    { name: 'Jeune entrepreneur agricole', role: 'Projet agricole', image: 'https://randomuser.me/api/portraits/women/68.jpg', text: 'Ce que j’ai apprécié, c’est l’approche directe : diagnostic, conseils techniques et orientation claire pour avancer.' }
  ];

  const elements = {
    serviceGrid: document.querySelector('#serviceGrid'),
    courseGrid: document.querySelector('#courseGrid'),
    testimonialTrack: document.querySelector('#testimonialTrack'),
    prevBtn: document.querySelector('#prevBtn'),
    nextBtn: document.querySelector('#nextBtn'),
    filters: document.querySelector('#filters'),
    needSelect: document.querySelector('#need'),
    menuBtn: document.querySelector('#menuBtn'),
    navLinks: document.querySelector('#navLinks'),
    form: document.querySelector('#leadForm'),
    nameInput: document.querySelector('#name'),
    phoneInput: document.querySelector('#phone'),
    messageInput: document.querySelector('#message')
  };

  const categories = ['Tous', ...new Set(services.map((service) => service.category))];
  let currentIndex = 0;
  let carouselTimer = null;
  let revealObserver = null;

  function escapeHtml(value) {
    return String(value)
      .replaceAll('&', '&amp;')
      .replaceAll('<', '&lt;')
      .replaceAll('>', '&gt;')
      .replaceAll('"', '&quot;')
      .replaceAll("'", '&#039;');
  }

  function sanitizePhone(value) {
    return String(value).replace(/[^0-9+ ]/g, '').trim();
  }

  function getDelayClass(index) {
    if (index % 3 === 1) return 'reveal-delay-1';
    if (index % 3 === 2) return 'reveal-delay-2';
    return '';
  }

  function createObserver() {
    if (!('IntersectionObserver' in window)) return null;

    return new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.14, rootMargin: '0px 0px -60px 0px' });
  }

  function setupScrollReveal(items = document.querySelectorAll('.reveal')) {
    const revealItems = Array.from(items);
    if (!revealItems.length) return;

    if (!revealObserver) revealObserver = createObserver();

    if (!revealObserver) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    revealItems.forEach((item) => {
      if (!item.classList.contains('is-visible')) revealObserver.observe(item);
    });
  }

  function renderFilters() {
    if (!elements.filters) return;

    elements.filters.innerHTML = categories
      .map((category, index) => `<button class="filter-btn ${index === 0 ? 'active' : ''}" type="button" data-category="${escapeHtml(category)}">${escapeHtml(category)}</button>`)
      .join('');
  }

  function renderServices(category = 'Tous') {
    if (!elements.serviceGrid) return;

    const visibleServices = category === 'Tous'
      ? services
      : services.filter((service) => service.category === category);

    elements.serviceGrid.innerHTML = visibleServices
      .map((service, index) => `
        <article class="service-card reveal ${getDelayClass(index)}">
          <img src="${escapeHtml(service.image)}" alt="${escapeHtml(service.title)}" class="service-image" loading="lazy" referrerpolicy="no-referrer" />
          <div class="service-content">
            <span class="tag">${escapeHtml(service.category)}</span>
            <h3>${escapeHtml(service.title)}</h3>
            <p>${escapeHtml(service.text)}</p>
            <a href="#contact" data-need="${escapeHtml(service.title)}">Demander ce service →</a>
          </div>
        </article>
      `)
      .join('');

    setupScrollReveal(elements.serviceGrid.querySelectorAll('.reveal'));
  }

  function renderCourses() {
    if (!elements.courseGrid) return;

    elements.courseGrid.innerHTML = courses
      .map((course, index) => `
        <article class="course-card reveal ${getDelayClass(index)}">
          <div class="course-header">
            <img src="${escapeHtml(course.image)}" alt="${escapeHtml(course.title)}" loading="lazy" referrerpolicy="no-referrer" />
            <span class="course-badge">Formation</span>
          </div>
          <div class="course-body">
            <h3>${escapeHtml(course.title)}</h3>
            <p>${escapeHtml(course.text)}</p>
            <div class="course-meta">
              <span>${escapeHtml(course.level)}</span>
              <span>${escapeHtml(course.duration)}</span>
              <span>${escapeHtml(course.status)}</span>
            </div>
            <div class="course-price">${escapeHtml(course.price)}</div>
            <p class="bonus">🎁 ${escapeHtml(course.bonus)}</p>
            <a href="#contact" data-need="Cours en ligne - ${escapeHtml(course.title)}" class="btn primary full">Accéder à la formation</a>
          </div>
        </article>
      `)
      .join('');

    setupScrollReveal(elements.courseGrid.querySelectorAll('.reveal'));
  }

  function renderTestimonials() {
    if (!elements.testimonialTrack) return;

    elements.testimonialTrack.innerHTML = testimonials
      .map((testimonial) => `
        <article class="testimonial-card">
          <img src="${escapeHtml(testimonial.image)}" alt="${escapeHtml(testimonial.name)}" class="testimonial-image" loading="lazy" referrerpolicy="no-referrer" />
          <div class="testimonial-content">
            <div class="testimonial-author">
              <strong>${escapeHtml(testimonial.name)}</strong>
              <span>${escapeHtml(testimonial.role)}</span>
            </div>
            <div class="testimonial-stars" aria-label="5 étoiles">★★★★★</div>
            <p class="testimonial-text">${escapeHtml(testimonial.text)}</p>
          </div>
        </article>
      `)
      .join('');
  }

  function populateSelect() {
    if (!elements.needSelect) return;

    const serviceOptions = services
      .map((service) => `<option value="${escapeHtml(service.title)}">${escapeHtml(service.title)}</option>`)
      .join('');

    const courseOptions = courses
      .map((course) => `<option value="Cours en ligne - ${escapeHtml(course.title)}">Cours en ligne - ${escapeHtml(course.title)}</option>`)
      .join('');

    elements.needSelect.innerHTML = `<option value="">Sélectionnez un domaine</option>${serviceOptions}${courseOptions}`;
  }

  function updateCarousel() {
    if (!elements.testimonialTrack) return;
    elements.testimonialTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
  }

  function goNext() {
    currentIndex = (currentIndex + 1) % testimonials.length;
    updateCarousel();
  }

  function goPrev() {
    currentIndex = (currentIndex - 1 + testimonials.length) % testimonials.length;
    updateCarousel();
  }

  function startCarousel() {
    if (carouselTimer || testimonials.length <= 1) return;
    carouselTimer = window.setInterval(goNext, CONFIG.carouselDelay);
  }

  function stopCarousel() {
    if (!carouselTimer) return;
    window.clearInterval(carouselTimer);
    carouselTimer = null;
  }

  function setupCarousel() {
    if (!elements.testimonialTrack || !elements.prevBtn || !elements.nextBtn || !testimonials.length) return;

    elements.nextBtn.addEventListener('click', () => {
      stopCarousel();
      goNext();
      startCarousel();
    });

    elements.prevBtn.addEventListener('click', () => {
      stopCarousel();
      goPrev();
      startCarousel();
    });

    const carousel = elements.testimonialTrack.closest('.testimonial-carousel');
    if (carousel) {
      carousel.addEventListener('mouseenter', stopCarousel);
      carousel.addEventListener('mouseleave', startCarousel);
      carousel.addEventListener('focusin', stopCarousel);
      carousel.addEventListener('focusout', startCarousel);
    }

    startCarousel();
  }

  function setupEvents() {
    if (elements.filters) {
      elements.filters.addEventListener('click', (event) => {
        const button = event.target.closest('.filter-btn');
        if (!button) return;

        document.querySelectorAll('.filter-btn').forEach((item) => item.classList.remove('active'));
        button.classList.add('active');
        renderServices(button.dataset.category);
      });
    }

    document.addEventListener('click', (event) => {
      const link = event.target.closest('[data-need]');
      if (!link || !elements.needSelect) return;
      elements.needSelect.value = link.dataset.need;
    });

    if (elements.menuBtn && elements.navLinks) {
      elements.menuBtn.addEventListener('click', () => {
        const isOpen = elements.navLinks.classList.toggle('open');
        elements.menuBtn.setAttribute('aria-expanded', String(isOpen));
      });

      elements.navLinks.addEventListener('click', (event) => {
        if (!event.target.closest('a')) return;
        elements.navLinks.classList.remove('open');
        elements.menuBtn.setAttribute('aria-expanded', 'false');
      });
    }

    if (elements.form) {
      elements.form.addEventListener('submit', (event) => {
        event.preventDefault();

        const name = elements.nameInput?.value.trim() || '';
        const phone = sanitizePhone(elements.phoneInput?.value || '');
        const need = elements.needSelect?.value || '';
        const message = elements.messageInput?.value.trim() || '';

        if (!name || !phone || !need || !message) {
          alert('Veuillez remplir tous les champs avant d’envoyer.');
          return;
        }

        const text = [
          'Bonjour Agri-Tech, je souhaite une consultation.',
          '',
          `Nom: ${name}`,
          `Téléphone: ${phone}`,
          `Domaine: ${need}`,
          `Projet: ${message}`
        ].join('\n');

        window.open(`https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(text)}`, '_blank', 'noopener,noreferrer');
      });
    }
  }

  function runSmokeTests() {
    console.assert(services.length === 12, 'Test échoué : 12 services attendus.');
    console.assert(courses.length === 3, 'Test échoué : 3 cours attendus.');
    console.assert(testimonials.length === 3, 'Test échoué : 3 témoignages attendus.');
    console.assert(courses.every((course) => course.image), 'Test échoué : chaque formation doit avoir une image.');
    console.assert(escapeHtml('<test>') === '&lt;test&gt;', 'Test échoué : escapeHtml doit protéger les caractères HTML.');
    console.assert(sanitizePhone('+509 34AB') === '+509 34', 'Test échoué : sanitizePhone doit supprimer les caractères invalides.');
    console.assert(typeof renderCourses === 'function', 'Test échoué : renderCourses doit exister.');
    console.assert(typeof renderTestimonials === 'function', 'Test échoué : renderTestimonials doit exister.');
    console.assert(elements.courseGrid === null || elements.courseGrid.children.length === courses.length, 'Test échoué : les cours doivent être rendus.');
    console.assert(document.querySelectorAll('.course-header img').length === courses.length, 'Test échoué : chaque entête de formation doit contenir une image.');
  }

  renderFilters();
  renderServices();
  renderCourses();
  renderTestimonials();
  populateSelect();
  setupEvents();
  setupCarousel();
  setupScrollReveal();
  runSmokeTests();
});
