

//  var swiper = new Swiper(".mySwiper", {
//       slidesPerView: 3,
//       spaceBetween: 30,
//       autoplay: {
//       delay: 1000,
//        disableOnInteraction: false,
//      },
//       pagination: {
//         el: ".swiper-pagination",
//         clickable: true,
//       },
//     });

var swiper = new Swiper(".mySwiper", {
  effect: "coverflow",
  grabCursor: true,
  centeredSlides: true,
  slidesPerView: "auto",
  coverflowEffect: {
    rotate: 60,
    stretch: 0,
    depth: 300,
    modifier: 1,
    slideShadows: true,
  },
  pagination: {
    el: ".swiper-pagination",
    clickable: true,
  },
  autoplay: {
    delay: 2700,
    disableOnInteraction: false,
  },
  loop: true
});




const toggleBtn = document.getElementById("theme-toggle");
const icon = toggleBtn.querySelector("i");

toggleBtn.addEventListener("click", function (e) {
  e.preventDefault();
  document.body.classList.toggle("dark-mode");

  
  if (document.body.classList.contains("dark-mode")) {
    icon.classList.remove("fa-moon");
    icon.classList.add("fa-sun");
  } else {
    icon.classList.remove("fa-sun");
    icon.classList.add("fa-moon");
  }
});









document.addEventListener("DOMContentLoaded", function() {
  let counters = document.querySelectorAll('.counter');
  let started = false; // عشان ميبدأش العد أكتر من مرة

  function startCount() {
    counters.forEach(counter => {
      let target = +counter.getAttribute('data-target');
      let count = 0;
      let step = Math.ceil(target / 200); // سرعة العد

      let interval = setInterval(() => {
        count += step;
        if (count >= target) {
          counter.textContent = target;
          clearInterval(interval);
        } else {
          counter.textContent = count;
        }
      }, 10);
    });
  }

  function checkScroll() {
    let section = document.querySelector('.numbers');
    let sectionTop = section.getBoundingClientRect().top;
    let screenHeight = window.innerHeight;

    if (sectionTop < screenHeight && !started) {
      started = true;
      startCount();
    }
  }

  // إعداد الأرقام للعد
  counters.forEach(counter => {
    counter.setAttribute('data-target', counter.textContent);
    counter.textContent = '0';
  });

  window.addEventListener('scroll', checkScroll);
});


$(document).ready(function(){
  $(".owl-carousel").owlCarousel({
    items: 1,
    loop: true,
    margin: 20,
    autoplay: true,
    autoplayTimeout: 3000,
    autoplayHoverPause: true,
    dots: true,
    nav: false
  });
});
