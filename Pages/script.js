// Change header background on scroll (initialize on load too)
(function() {
  const header = document.getElementById("header");
  if (!header) return;

  const THRESHOLD = 10; // start fade after a tiny scroll

  function updateHeader() {
    const y = window.scrollY || document.documentElement.scrollTop || 0;
    if (y > THRESHOLD) header.classList.add("scrolled");
    else header.classList.remove("scrolled");
  }

  let ticking = false;
  function onScroll() {
    if (!ticking) {
      window.requestAnimationFrame(() => {
        updateHeader();
        ticking = false;
      });
      ticking = true;
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("load", updateHeader);
  window.addEventListener("resize", updateHeader);
  // Set initial state in case script loads after DOM is ready
  updateHeader();
})();

// FAQ Toggle
const faqItems = document.querySelectorAll('.faq-item');

faqItems.forEach(item => {
  const question = item.querySelector('.faq-question');
  const answer = item.querySelector('.faq-answer');
  const toggle = item.querySelector('.faq-toggle');

  question.addEventListener('click', () => {
    const isVisible = answer.style.display === 'block';
    answer.style.display = isVisible ? 'none' : 'block';
    toggle.textContent = isVisible ? '+' : '−';
  });
});
