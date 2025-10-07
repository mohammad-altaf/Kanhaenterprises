document.addEventListener('DOMContentLoaded', function() {
    const animatedElements = document.querySelectorAll('.animate-on-scroll');
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
        }
      });
    }, { threshold: 0.1 });
  
    animatedElements.forEach(element => {
      observer.observe(element);
      if (element.classList.contains('philosophy-heading')) {
        element.classList.add('slide-in-bottom');
      } else if (element.classList.contains('contact-top')) {
        element.classList.add('slide-in-left');
      }
    });
  });
  