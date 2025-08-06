// Hero Image Slider
let currentSlide = 0;
const slides = document.querySelectorAll('.hero .slider img');

function showSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.remove('active');
    if (i === index) {
      slide.classList.add('active');
    }
  });
}

function nextSlide() {
  currentSlide = (currentSlide + 1) % slides.length;
  showSlide(currentSlide);
}

// Auto-rotate every 5 seconds
setInterval(nextSlide, 5000);

// Newsletter form (optional basic placeholder)
const newsletterForm = document.querySelector('.newsletter form');
if (newsletterForm) {
  newsletterForm.addEventListener('submit', function (e) {
    e.preventDefault();
    alert('Thank you for subscribing!');
    newsletterForm.reset();
  });
}
