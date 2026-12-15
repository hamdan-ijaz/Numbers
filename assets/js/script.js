let navs = document.querySelectorAll('.nav-link');

navs.forEach(function (nav) {
  nav.addEventListener('click', function () {
    navs.forEach((n) => n.classList.remove('active'));
    nav.classList.add('active');
  });
});

document.addEventListener('DOMContentLoaded', function () {
  const cards = document.querySelectorAll('.card-area .col-lg-4');

  const colors = ['bg-1', 'bg-2', 'bg-3'];

  cards.forEach((card, index) => {
    const imgBox = card.querySelector('.img-box');

    if (imgBox) {
      let colorClass = colors[index % colors.length];
      imgBox.classList.add(colorClass);
    }
  });
});

function initTestimonials() {
  const sliders = document.querySelectorAll('.mySwiper');

  sliders.forEach((slider) => {
    const wrapper = slider.querySelector('.swiper-wrapper');
    let slides = slider.querySelectorAll('.swiper-slide');

    // 🔥 FIX: agar slides kam hain to infinite feel ke liye clone karo
    if (slides.length < 6) {
      slides.forEach((slide) => {
        const clone = slide.cloneNode(true);
        wrapper.appendChild(clone);
      });
    }

    const swiper = new Swiper(slider, {
      loop: true,
      slidesPerView: 3,
      spaceBetween: 20,

      speed: 5000, // 🔥 smooth continuous flow

      freeMode: true,
      freeModeMomentum: false,

      autoplay: {
        delay: 0,
        disableOnInteraction: false,
        reverseDirection: slider.classList.contains('row-2'),
      },

      allowTouchMove: false,

      breakpoints: {
        0: { slidesPerView: 1 },
        768: { slidesPerView: 2 },
        992: { slidesPerView: 3 },
      },

      on: {
        init(swiper) {
          updateSecondCard(swiper);
        },
        setTranslate(swiper) {
          updateSecondCard(swiper); // 🔥 REALTIME update (important)
        },
      },
    });

    // 🔥 PERFECT second visible card detection
    function updateSecondCard(swiper) {
      const slides = swiper.slides;

      slides.forEach((slide) => {
        slide.classList.remove('second-card');
      });

      let visibleSlides = [];

      slides.forEach((slide) => {
        const rect = slide.getBoundingClientRect();
        const containerRect = swiper.el.getBoundingClientRect();

        if (
          rect.left >= containerRect.left &&
          rect.right <= containerRect.right
        ) {
          visibleSlides.push(slide);
        }
      });

      // 🔥 always second visible card
      if (visibleSlides[1]) {
        visibleSlides[1].classList.add('second-card');
      }
    }
  });
}

initTestimonials();

const pagination = document.getElementById('pagination');
const pages = pagination.querySelectorAll(
  '.page-item:not(:first-child):not(:last-child)'
);
const prevBtn = pagination.querySelector('.prev').parentElement;
const nextBtn = pagination.querySelector('.next').parentElement;

let currentGroup = 0;
const perGroup = 3;

function updatePagination() {
  const isTablet = window.innerWidth <= 992;

  pages.forEach((page, index) => {
    if (!isTablet) {
      page.style.display = 'inline-block'; // show all on desktop
    } else {
      const start = currentGroup * perGroup;
      const end = start + perGroup;

      if (index >= start && index < end) {
        page.style.display = 'inline-block';
      } else {
        page.style.display = 'none';
      }
    }
  });
}

// Next click
nextBtn.addEventListener('click', function (e) {
  e.preventDefault();
  const maxGroup = Math.ceil(pages.length / perGroup) - 1;

  if (currentGroup < maxGroup) {
    currentGroup++;
    updatePagination();
  }
});

// Prev click
prevBtn.addEventListener('click', function (e) {
  e.preventDefault();

  if (currentGroup > 0) {
    currentGroup--;
    updatePagination();
  }
});

// On resize
window.addEventListener('resize', updatePagination);

// Init
updatePagination();
