/* ===========================
   DROPDOWN LANGUAGE BUTTON
=========================== */
const btn = document.getElementById('langBtn');
const menu = document.getElementById('langMenu');

btn.addEventListener('click', () => {
  menu.classList.toggle('hidden');
});

// Close dropdown when clicking outside
document.addEventListener('click', (e) => {
  if (!btn.contains(e.target) && !menu.contains(e.target)) {
    menu.classList.add('hidden');
  }
});

/* ===========================
   NAVBAR ACTIVE ON SCROLL
=========================== */
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

const options = {
  threshold: 0.6,
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');

      navLinks.forEach((link) => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${id}`) {
          link.classList.add('active');
        }
      });
    }
  });
}, options);

sections.forEach((section) => observer.observe(section));

/* ===========================
   NAVBAR SHRINK WHEN SCROLL
=========================== */
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', () => {
  if (window.scrollY > 70) {
    navbar.classList.add('shrink');
  } else {
    navbar.classList.remove('shrink');
  }
});

/* ===========================
   MULTI-LANGUAGE SYSTEM
=========================== */

const translations = {
  id: {
    home: 'Beranda',
    product: 'Produk',
    portfolio: 'Portofolio',
    aboutus: 'Tentang Kami',

    hero_title: 'Digital Twin',
    hero_sub: 'Optimasi Digital Twin AI Real-Time untuk Manufaktur Berkelanjutan',
    contact_now: 'Hubungi Sekarang',

    product_title: 'Produk',
    p1_title: 'Dashboard Digital Twin Interaktif',
    p2_title: 'Optimasi & Simulasi Energi Berbasis AI',
    p3_title: 'Analisis Prediktif & Preskriptif',
    p4_title: 'AI Agent untuk Insight Cepat',

    portfolio_title: 'Portofolio',
    portfolio_desc:
      'MINERVA meraih Juara 1 Hackathon 2025 yang diselenggarakan Ericsson, Qualcomm, Komdigi, dan Kemenperin dengan fokus pada teknologi 5G dan AI. Tim Future of Tech berhasil memenangkan kompetisi melalui solusi AI-Powered Optimization Digital Twin. MINERVA mampu menjawab tantangan industri seperti biaya operasional tinggi, proses manual, keterlambatan monitoring, dan pemborosan energi. Dengan Digital Twin real-time, predictive AI, dan smart energy intelligence, MINERVA menghadirkan operasional yang lebih efisien, cerdas, dan berkelanjutan.',
    button_porto: 'Lihat Selengkapnya',

    about_title: 'Tentang Kami',
    visi: 'Visi',
    misi: 'Misi',

    home_footer: 'Beranda',
    product_footer: 'Produk',
    portfolio_footer: 'Portofolio',
    about_footer: 'Tentang Kami',

    button_try: 'Coba Produk Kami',
  },

  en: {
    home: 'Home',
    product: 'Product',
    portfolio: 'Portfolio',
    aboutus: 'About Us',

    hero_title: 'Digital Twin',
    hero_sub: 'Real-Time Digital Twin AI Optimization for Sustainable Manufacturing',
    contact_now: 'Contact Now',

    product_title: 'Product',
    p1_title: 'Interactive Digital Twin Dashboard',
    p2_title: 'AI Energy Optimization & Simulation',
    p3_title: 'Predictive & Prescriptive Analysis',
    p4_title: 'Ask AI Agent for Quick Insight',

    portfolio_title: 'Portfolio',
    portfolio_desc:
      'MINERVA won 1st place in the 2025 Hackathon organized by Ericsson, Qualcomm, Komdigi, and the Ministry of Industry with a focus on 5G and AI technology. The Future of Tech team won the competition through its AI-Powered Optimization Digital Twin solution. MINERVA is able to address industrial challenges such as high operational costs, manual processes, monitoring delays, and energy waste. With a real-time Digital Twin, predictive AI, and smart energy intelligence, MINERVA delivers more efficient, intelligent, and sustainable operations.',
    button_porto: 'See More',

    about_title: 'About Us',
    visi: 'Vision',
    misi: 'Mission',

    home_footer: 'home',
    product_footer: 'Product',
    portfolio_footer: 'Portfolio',
    about_footer: 'About Us',

    button_try: 'Try Our Product',
  },
};

// Toggle language
document.querySelectorAll('#langMenu button').forEach((btn) => {
  btn.addEventListener('click', () => {
    const lang = btn.innerText.trim().toLowerCase().includes('indo') ? 'id' : 'en';
    applyLanguage(lang);
    menu.classList.add('hidden');
  });
});

function applyLanguage(lang) {
  document.querySelector("[data-i18n='home']").innerText = translations[lang].home;
  document.querySelector("[data-i18n='product']").innerText = translations[lang].product;
  document.querySelector("[data-i18n='portfolio']").innerText = translations[lang].portfolio;
  document.querySelector("[data-i18n='aboutus']").innerText = translations[lang].aboutus;

  document.getElementById('heroTitle').innerText = translations[lang].hero_title;
  document.getElementById('heroSub').innerText = translations[lang].hero_sub;
  document.getElementById('contactBtn').innerText = translations[lang].contact_now;

  document.getElementById('productTitle').innerText = translations[lang].product_title;

  document.getElementById('p1Title').innerText = translations[lang].p1_title;
  document.getElementById('p2Title').innerText = translations[lang].p2_title;
  document.getElementById('p3Title').innerText = translations[lang].p3_title;
  document.getElementById('p4Title').innerText = translations[lang].p4_title;

  document.getElementById('portfolioTitle').innerText = translations[lang].portfolio_title;
  document.getElementById('portfolioDesc').innerText = translations[lang].portfolio_desc;
  document.getElementById('buttonPortfolio').innerText = translations[lang].button_porto;

  document.getElementById('TryOur').innerText = translations[lang].button_try;

  document.getElementById('aboutTitle').innerText = translations[lang].about_title;
  document.getElementById('visiTitle').innerText = translations[lang].visi;
  document.getElementById('misiTitle').innerText = translations[lang].misi;

  document.getElementById('homeFooter').innerText = translations[lang].home_footer;
  document.getElementById('productFooter').innerText = translations[lang].product_footer;
  document.getElementById('portfolioFooter').innerText = translations[lang].portfolio_footer;
  document.getElementById('aboutusFooter').innerText = translations[lang].about_footer;

  const flag = document.getElementById('langFlag');
  flag.src = lang === 'id' ? 'https://flagcdn.com/w20/id.png' : 'https://flagcdn.com/w20/gb.png';
}

const menuBtn = document.getElementById('menuBtn');
const mobileMenu = document.getElementById('mobileMenu');
const closeMenu = document.getElementById('closeMenu');

menuBtn.addEventListener('click', () => {
  mobileMenu.style.right = '0';
});

closeMenu.addEventListener('click', () => {
  mobileMenu.style.right = '-260px';
});

// Tutup sidebar kalau klik link
document.querySelectorAll('#mobileMenu a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.style.right = '-260px';
  });
});
