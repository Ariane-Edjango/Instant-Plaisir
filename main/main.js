/*=============== SHOW MENU ===============*/
const navMenu = document.getElementById('nav-menu'),
    navToggle = document.getElementById('nav-toggle'),
    navClose = document.getElementById('nav-close')

/* Menu show */
if(navToggle){
    navToggle.addEventListener('click', () =>{
        navMenu.classList.add('show-menu')
    })
}

/* Menu hidden */
if(navClose){
    navClose.addEventListener('click', () =>{
        navMenu.classList.remove('show-menu')
    })
}

/*=============== REMOVE MENU MOBILE ===============*/
const navLink = document.querySelectorAll('.nav__link')

const LinkAction = () =>{
    const navMenu = document.getElementById('nav-menu')
    //When me click on each nav__link, me remove the show-menu click
    navMenu.classList.remove('show-menu')
}
navLink.forEach(n => n.addEventListener('click', LinkAction))

/*=============== SWIPER INSTANT PLAISIR ===============*/
const swiperPlaisir = new Swiper('.home__swiper', {
  loop: true,
  spaceBetween: 32,
  grabCursor: true,
  effect: 'creative',
  creativeEffect: {
    prev: {
        translate: [-100, 0, -500],
        rotate: [0, 0, 15],
        opacity: 0
    },

    next: {
        translate: [100, 0, -500],
        rotate: [0, 0, -15],
        opacity: 0
    },
  },

  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

})

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2000,
    delay: 300,
    reset: false, //Ne pas repéter l'animation à chaque scroll
})

/*=============== GSAP ANIMATION ===============*/
gsap.from('.home__images', 1.5, {opacity: 0, y: 150, delay: .1})
gsap.from('.home__data', 1.8, {opacity: 0, x: -100, delay: .8})
gsap.from('.home__info', 1.8, {opacity: 0, y: 100, delay: .1})

sr.reveal('.about__img-1', {delay: 600, origin: 'right'})
sr.reveal('.about__img-2', {delay: 800, origin: 'left'})