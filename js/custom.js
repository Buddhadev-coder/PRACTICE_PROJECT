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