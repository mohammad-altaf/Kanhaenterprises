// Function to check if element is in viewport
function isInViewport(element) {
  const rect = element.getBoundingClientRect();
  return (
    rect.top <= (window.innerHeight || document.documentElement.clientHeight) * 0.8 &&
    rect.bottom >= 0
  );
}

// Function to handle scroll animations
function handleScrollAnimations() {
  const animatableElements = document.querySelectorAll('[data-animate]');
  
  animatableElements.forEach(element => {
    if (isInViewport(element) && !element.classList.contains('animated')) {
      const animationType = element.getAttribute('data-animate');
      element.style.animation = `${animationType} 1s ease-out forwards`;
      element.classList.add('animated');
    }
  });
}

// Add scroll event listener
let isScrolling = false;
window.addEventListener('scroll', () => {
  if (!isScrolling) {
    window.requestAnimationFrame(() => {
      handleScrollAnimations();
      isScrolling = false;
    });
    isScrolling = true;
  }
});

// Initial check on page load
document.addEventListener('DOMContentLoaded', () => {
  handleScrollAnimations();
  
  // Reset animations when user resizes the window
  let resizeTimer;
  window.addEventListener('resize', () => {
    document.body.classList.add('resize-animation-stopper');
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => {
      document.body.classList.remove('resize-animation-stopper');
    }, 400);
  });
});
