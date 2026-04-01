
// -----------------------------
window.onload = function () {
    const nextBtn = document.querySelector('#next');
    const prevBtn = document.querySelector('#prev');
    nextBtn.addEventListener('click', function () {
        nextSlide();
    })
    prevBtn.addEventListener('click', function () {
        prevSlide();
    })
}

let slideNumber = 0;
const nextSlide = () => {
    const sliders = document.querySelector('#slider');
    const slidess = sliders.getElementsByClassName('slides');
    const currentSlide = sliders.getElementsByClassName('current');
    
    currentSlide[0].classList.remove('current');
    
    if (slideNumber == (slidess.length - 1)) {
        slideNumber = 0;
    } else {
        slideNumber += 1;
    }
    slidess[slideNumber].classList.add('current')
}

const prevSlide = () => {
    const sliders = document.querySelector('#slider');
    const slidess = sliders.getElementsByClassName('slides');
    const currentSlide = sliders.getElementsByClassName('current');
    
    currentSlide[0].classList.remove('current');
    
    if (slideNumber == 0) {
        slideNumber = slidess.length - 1;
    } else {
        slideNumber -= 1;
    }
    slidess[slideNumber].classList.add('current')
}

// ---------------------------
let carouseItems = document.querySelector('.carousel__items').children;
let rightSlide = document.querySelector('.right-slide');
let leftSlide = document.querySelector('.left-slide');
let totalSlides = carouseItems.length;
let index = 0;

rightSlide.onclick = function () {
    next("next");
}
leftSlide.onclick = function () {
    next("prev");
}

function next(direction) {
    
    if (direction == 'next') {
        index++;
        if (index == totalSlides) {
            index = 0;
        }
    } else {
        if (index == 0) {
            index = totalSlides - 1;
        } else {
            index--
        }
    }
    
    for (let i = 0; i < carouseItems.length; i++) {
        carouseItems[i].classList.remove('active')
    }
    carouseItems[index].classList.add('active');
}
let navbarList = document.querySelector('.navbar__list');
let navClose = document.querySelector('.nav-close');
let navOpen = document.querySelector('.nav-open');

navOpen.addEventListener('click', function () {
    navbarList.style.left = '0'
    navOpen.style.transform = `rotate(90deg)`
})
navClose.addEventListener('click', function () {
    navbarList.style.left = '-100%'
    // navOpen.style.transform = `rotate(180deg)`
})



