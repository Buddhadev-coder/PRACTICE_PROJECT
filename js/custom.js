var swiper = new Swiper(".mySwiper", {
    slidesPerView: 1,
    spaceBetween: 30,
    loop: true,
    centeredSlides: false,  // ensures first/last are aligned
    // slidesOffsetBefore: 10,
    // slidesOffsetAfter: 10,
    loopedSlides: 6,

    navigation: {
        nextEl: '.swiper-button-next-custom',
        prevEl: '.swiper-button-prev-custom',
    },
    breakpoints: {
        0: {          // mobile
            slidesPerView: 1,
            spaceBetween: 30,
        },
        768: {        // small tablet
            slidesPerView: 2,
            spaceBetween: 30,
        },
        1024: {       // desktop
            slidesPerView: 3,
            spaceBetween: 40,
        },
        1440: {       // large desktop
            slidesPerView: 3,
            spaceBetween: 40,
        },
    },
});


const Buttons = document.querySelectorAll(".tab-btn")
const contents = document.querySelectorAll(".tab-content")
Buttons.forEach(button => {
    button.addEventListener("click", () => {
        Buttons.forEach(b => b.classList.remove("active"))


        contents.forEach(c => c.classList.remove("active"))
        button.classList.add("active")
        document.getElementById(button.dataset.target).classList.add("active")
    })

});const faqItems = document.querySelectorAll(".faq-item");

faqItems.forEach((item) => {
  const btn = item.querySelector(".faq-question");

  btn.addEventListener("click", () => {
    // close other items
    faqItems.forEach((i) => {
      if (i !== item) {
        i.classList.remove("active");
        i.querySelector(".icon").textContent = "+";
      }
    });

    // toggle current item
    item.classList.toggle("active");

    const icon = item.querySelector(".icon");
    icon.textContent = item.classList.contains("active") ? "–" : "+";
  });
});