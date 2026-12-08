// I-header
const carouselSlide = document.querySelector('.carousel_slider');
const sliders = document.querySelectorAll('.carousel_slider .slider');

// btn
const prevBtn = document.querySelector('#prevBtn');
const nextBtn = document.querySelector('#nextBtn');
const headerContainer = document.querySelector('header');

// Counter 
let counter = 1;
let size = sliders[0].clientWidth;

carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
// timer
const slideNext = () => {
    if (counter >= sliders.length - 1) return;
    carouselSlide.style.transition = "transform 0.4s ease-in-out";
    counter++;
    carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    resetTimer();
};

const slidePrev = () => {
    if (counter <= 0) return;
    carouselSlide.style.transition = "transform 0.4s ease-in-out";
    counter--;
    carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    resetTimer();
};
// Btn Listeners
nextBtn.addEventListener('click', () => {
    slideNext();
});

prevBtn.addEventListener('click', () => {
    slidePrev();
});

let slideInterval = setInterval(slideNext, 5000);

const resetTimer = () => {
    clearInterval(slideInterval);
    slideInterval = setInterval(slideNext, 5000);
};
const dotsContainer = document.getElementById('dotsContainer');
const realSlidesCount = sliders.length - 2;
const dots = [];

for (let i = 0; i < realSlidesCount; i++) {
    const dot = document.createElement('button');
    dot.className = 'dot';
    if (i === 0) dot.classList.add('active');
    
    dot.addEventListener('click', () => {
        counter = i + 1;
        carouselSlide.style.transition = "transform 0.4s ease-in-out";
        carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
        updateDots();
        resetTimer();
    });

    dotsContainer.appendChild(dot);
    dots.push(dot);
}

const updateDots = () => {
    let activeIndex = counter - 1;
    if (activeIndex < 0) activeIndex = realSlidesCount - 1;
    if (activeIndex >= realSlidesCount) activeIndex = 0;
    
    dots.forEach((dot, index) => {
        if (index === activeIndex) {
            dot.classList.add('active');
        } else {
            dot.classList.remove('active');
        }
    });
};
carouselSlide.addEventListener('transitionend', () => {
    updateDots();
    if (sliders[counter].id === 'last-slider') {
        carouselSlide.style.transition = "none";
        counter = sliders.length - 2;
        carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    }
    if (sliders[counter].id === 'first-slider') {
        carouselSlide.style.transition = "none";
        counter = sliders.length - counter;
        carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
    }
    updateDots();
});

nextBtn.addEventListener('click', updateDots);
prevBtn.addEventListener('click', updateDots);

window.addEventListener('resize', () => {
    size = sliders[0].clientWidth;
    carouselSlide.style.transition = "none";
    carouselSlide.style.transform = 'translateX(' + (-size * counter) + 'px)';
});