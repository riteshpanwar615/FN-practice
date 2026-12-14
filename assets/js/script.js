


$('.your-class').slick({
  centerMode: true,
  centerPadding: '0px',
  // spaceBetween : '20px', 
  slidesToShow: 3,
  slidesToScroll: 3,
  autoplay: true, 
  autoplaySpeed: 2000,
  speed: 1000,
  dots: true,
  responsive: [
    {
      breakpoint: 1024,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 1,
        infinite: true,
      }
    },
     {
      breakpoint: 992,
      settings: {
        slidesToShow: 2,
        slidesToScroll: 3,
        infinite: true,
      }
    },
    {
      breakpoint: 768,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 2,
       
      }
    },
    {
      breakpoint: 576,
      settings: {
        slidesToShow: 1,
        slidesToScroll: 1,
      }
      
    }
    
    
    // You can unslick at a given breakpoint now by adding:
    // settings: "unslick"
    // instead of a settings object
  ]
});
    
   

// JS CODE FOR CAREER TAB SWITCHING 
let navButton = document.querySelectorAll('.nav-button');
let positionTable = document.querySelectorAll('.position-table');

navButton.forEach((target, index)=>{
  target.addEventListener('click',()=>{

    navButton.forEach((removeClass)=>{
      removeClass.classList.remove('active');
    })
    positionTable.forEach((removeClass)=>{
      removeClass.classList.remove('active');
    })

    target.classList.add('active');
    positionTable[index].classList.add('active');
  })
})

// JS CODE FOR ADDING ACTIVE CLASS TO NAVBAR MENU 
let menu = document.querySelector('.menu');
let navUL = document.querySelector('.nav-ul');

menu.addEventListener('click',()=>{
  menu.classList.toggle('active');
  navUL.classList.toggle('active');
})