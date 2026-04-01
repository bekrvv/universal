class Slider {

    constructor(config) {
        this.slider = document.querySelector(config.el);
        this.sliderBox = this.slider.querySelector('.slider__box');
        this.sliderItem = this.sliderBox.children
        this.next = this.slider.querySelector('.slider__next');
        this.prev = this.slider.querySelector('.slider__prev');
        this.timeMove = config.time == undefined ? 500 : config.time
        
        this.autoplay = config.autoplay
        this.interval = isNaN(config.interval) == true ? this.timeMove + 1000 : config.interval < this.timeMove + 1000 ? console.error(`Interval "timedan"dan kichkina bo'lishi keremas!!!`) : config.interval;

        this.width = this.slider.clientWidth
        this.height = this.slider.clientHeight

        this.moveSize = this.width;

        this.activeSlide = 0;

        this.sliderBox.style = `position: relative;
                                height: ${this.height}px;
                                overflow: hidden;
                                `

        for (let i = 0; i < this.sliderItem.length; i++) {
            const slides = this.sliderItem[i];

            slides.style = `position: absolute;
                            width: ${this.width}px;
                            height: ${this.height}px;
                            `
            if (i != this.activeSlide) {
                slides.style.transform = `translateX(${this.moveSize}px)`
            }
            if (i == this.sliderItem.length - 1) {
                slides.style.transform = `translateX(-${this.moveSize}px)`
            }
        }
        
        if (this.autoplay == true) {
            let interval = setInterval(() => {
                
                this.clickBtn(this.next)
                
            }, this.interval);
            
            this.sliderBox.addEventListener('mouseenter', () => {
                
                clearInterval(interval)
                
            })
            this.sliderBox.addEventListener('mouseleave', () => {
                
                interval = setInterval(() => {
                
                    this.clickBtn(this.next)
                    
                }, this.interval);
                
            })
        }
        
        this.next.addEventListener('click', () => this.clickBtn(this.next))
        this.prev.addEventListener('click', () => this.clickBtn(this.prev))
    }
    clickBtn(btn) {

        this.next.disabled = true;
        this.prev.disabled = true;
        setTimeout(() => {
            this.next.disabled = false;
            this.prev.disabled = false;
        }, this.timeMove);

        const nextOrPrev = btn == this.next ? this.moveSize * -1 : this.moveSize

        for (let i = 0; i < this.sliderItem.length; i++) {
            const sliders = this.sliderItem[i];
            sliders.style.transition = '0ms';

            if (i != this.activeSlide) {
                sliders.style.transform = `translateX(${nextOrPrev * -1}px)`;
            }

        }
        this.sliderItem[this.activeSlide].style.transform = `translateX(${nextOrPrev}px)`
        this.sliderItem[this.activeSlide].style.transition = this.timeMove + 'ms'

        if (btn == this.next) {
            this.activeSlide++
            if (this.activeSlide >= this.sliderItem.length) {
                this.activeSlide = 0
            }

        } else if (btn == this.prev) {
            this.activeSlide--

            if (this.activeSlide < 0) {
                this.activeSlide = this.sliderItem.length - 1
            }
        }
        
        this.sliderItem[this.activeSlide].style.transform = `translateX(0px)`
        this.sliderItem[this.activeSlide].style.transition = this.timeMove + 'ms'
    }

}

const slider = new Slider({
    el: '#carousel',
    time: 1000,
    autoplay: true,
    interval: 2000
})




let navbarList = document.querySelector('.navbar__list');
let navClose = document.querySelector('.nav-close');
let navOpen = document.querySelector('.nav-open');

navOpen.addEventListener('click', function () {
    navbarList.style.left = '0'
    navOpen.style.transform = `rotate(90deg)`
})
navClose.addEventListener('click', function () {
    navbarList.style.left = '-100%'
    navOpen.style.transform = `rotate(180deg)`
})

