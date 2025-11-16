const btnopen = document.querySelector('#open');
const btnclose = document.querySelector('#close');
const nav=document.querySelector('.navul');


btnopen.onclick=function(){

nav.classList.toggle("mobile-menu");
btnclose.style.display="block";

}

btnclose.onclick=function() {
 
nav.classList.remove("mobile-menu");
btnclose.style.display="none";

}


  

const swiper = new Swiper('.slider-wrapper',{
  // Optional parameters
 
  loop: true,
  grabCursor:true,
  spaceBetween:30,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
    clickable:true,
    dynamicBullets:true
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

   breakpoints:{
      0:{
          slidesPerView:1
      },
      620:{
          slidesPerView:2
      },
      1024:{
          slidesPerView:3
      },
  }


  
})
  