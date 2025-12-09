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

/*=============== SWIPPER PLAISIR ===============*/
let swiperHome = new Swiper('.home__swiper', {
  loop: true,
  grabCursor: true,
  slidesPerView: 'auto',

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  breakpoints:{
    768:{
        slidesPerView: 3,
        centeredSlides: 'auto',
    },
    1152:{
        centeredSlides: 'auto',
        spceBetween: -64,
    }
  }
})

/*=============== FORMULAIRE DU PANIER ===============*/
document.getElementById("panier").addEventListener("click", function(){
    window.location.href = "commande.html"
})

/*=============== CHANGE BACKGROUND HEADER ===============*/
const bgHeader = () =>{
    const header = document.getElementById('header')
    this.scrollY >=50 ? header.classList.add('bg-header')
                      : header.classList.remove('bg-header')  
}
window.addEventListener('scroll', bgHeader)

/*=============== SCROLL REVEAL ANIMATION ===============*/
const sr = ScrollReveal({
    origin: 'top',
    distance: '60px',
    duration: 2500,

    //reset: true // Animation repeat
})

sr.reveal('.home__swiper, .home__footer')
sr.reveal('.home__circle', {delay: 300, scale: 1.5 })
sr.reveal('.home__subtitle', {delay: 500, scale: 1.5 })
sr.reveal('.swiper-button-prev, .swiper-button-next', {origin:'bottom'})

