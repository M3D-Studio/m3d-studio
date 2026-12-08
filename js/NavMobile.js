// II-NavMobile
const menuToggle = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
        const isOpen = navMenu.classList.toggle('active');
        menuToggle.classList.toggle('open');
        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            menuToggle.classList.remove('open');
            menuToggle.setAttribute('aria-expanded', 'false');
        });
    });
}
const navbar = document.querySelector('nav');
let isNavFixed = false;
let originalNavTop = 0;
let navEndPoint = 0;

const measureNav = () => {
    if (!navbar || isNavFixed) return;
    originalNavTop = navbar.offsetTop;
    navEndPoint = originalNavTop + navbar.offsetHeight;
};

measureNav();
window.addEventListener('load', measureNav);
window.addEventListener('resize', measureNav);

window.addEventListener('scroll', () => {
    if (!navbar) return;

    if (!isNavFixed && window.scrollY >= navEndPoint) {
        document.body.style.paddingTop = navbar.offsetHeight + 'px';
        navbar.classList.add('nav-fixed');
        isNavFixed = true;
    } else if (isNavFixed && window.scrollY <= originalNavTop) {
        navbar.classList.remove('nav-fixed');
        document.body.style.paddingTop = '0px';
        isNavFixed = false;
        measureNav();
    }
});