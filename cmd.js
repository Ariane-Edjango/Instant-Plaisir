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

/*=============== MESSAGE D ALERTE ===============*/

document.getElementById("formCommande").addEventListener("submit", function(e){
    e.preventDefault(); // Empêcher le rechargement de la page
    let form = this;
    let formData = new FormData(form);
    fetch("cmd.php", {
        method: "POST",
        body: formData
    })
    .then(response => response.json())
    .then(data => {
        if (data.success) {
            document.getElementById("message").innerText = data.message;
            form.reset();
        } else {
            document.getElementById("message").innerText = data.message;
        }
    })
    .catch(error => {
        document.getElementById("message").innerText = "Erreur lors de la commande.";
    });
});

/*=============== GSAP ANIMATION ===============*/
gsap.from('.commande', 1.5, {opacity: 0, y: 150, delay: .1})
gsap.from('.toggle-container', 1.2, {opacity: 0, y: 100, delay: .8})
gsap.from('.cmd-title', 1.6, {opacity: 0, x: -100, delay: .8})
gsap.from('.commande button', 1.8, {opacity: 0, y: 100, delay: .1})