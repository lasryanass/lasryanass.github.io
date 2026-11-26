function setLang(lang) {
  // Hide both, show selected
  document.getElementById('content-en').style.display = lang === 'en' ? 'block' : 'none';
  document.getElementById('content-fr').style.display = lang === 'fr' ? 'block' : 'none';

  // Update button states
  document.getElementById('btn-en').classList.toggle('active', lang === 'en');
  document.getElementById('btn-fr').classList.toggle('active', lang === 'fr');

  // Swap shared text (hero, location) that has per-language variants
  document.querySelectorAll('.i18n').forEach(el => {
    el.textContent = el.dataset[lang];
  });

  // Swap shared links that depend on language (e.g. Download CV)
  document.querySelectorAll('[data-href-en]').forEach(el => {
    el.href = lang === 'fr' ? el.dataset.hrefFr : el.dataset.hrefEn;
  });

  // Update page language attribute for accessibility/SEO
  document.documentElement.lang = lang;
}

// Initialize language based on browser preference or default to EN
document.addEventListener('DOMContentLoaded', () => {
  const browserLang = navigator.language || navigator.userLanguage;
  setLang(browserLang.startsWith('fr') ? 'fr' : 'en');
});
