var slideIndex = 1;
showDots();
showSlides(slideIndex);

function showDots() {
  var carouselNumber = document.querySelectorAll('.new-carousel-item').length;

  for (var i = 0; i < carouselNumber; i++) {
    var dot = document.createElement('span');
    dot.className = 'new-carousel-dots-item';
    dot.setAttribute('onclick','currentSlide' + '(' + (i+1) + ')');
    document.getElementById('new-carousel-dots').appendChild(dot);
  }
}

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
  var i;
  var slides = document.getElementsByClassName('new-carousel-mySlides');
  var dots = document.getElementsByClassName('new-carousel-dots-item');

  if (n > slides.length) {
    slideIndex = 1;
  }

  if (n < 1) {
    slideIndex = slides.length;
  }

  for (i = 0; i < slides.length; i++) {
    slides[i].style.display = 'none';
    slides[i].style.opacity = 0;
  }

  for (i = 0; i < dots.length; i++) {
    dots[i].className = dots[i].className.replace(' new-carousel-dots-item-active', '');
  }

  if(slides[slideIndex - 1]) {
    slides[slideIndex - 1].style.display = 'block';
    slides[slideIndex - 1].style.opacity = 1;
  }

  if(dots[slideIndex - 1]) {
    dots[slideIndex - 1].className += ' new-carousel-dots-item-active';
  }

  if(slides.length == 1) {
    document.getElementById('new-carousel-arrow').style.display = 'none'
    document.getElementById('new-carousel-dots').style.display = 'none'
  }
}

if(document.getElementById('new-carousel-container')) {
  document.getElementById('new-carousel-container').addEventListener('touchstart', handvarouchStart, false);
  document.getElementById('new-carousel-container').addEventListener('touchmove', handvarouchMove, false);
}

var xDown = null;
var yDown = null;

function getTouches(evt) {
  return evt.touches || // browser API
  evt.originalEvent.touches; // jQuery
}

function handvarouchStart(evt) {
  var firstTouch = getTouches(evt)[0];
  xDown = firstTouch.clientX;
  yDown = firstTouch.clientY;
}

;

function handvarouchMove(evt) {
  if (!xDown || !yDown) {
    return;
  }

  var xUp = evt.touches[0].clientX;
  var yUp = evt.touches[0].clientY;
  var xDiff = xDown - xUp;
  var yDiff = yDown - yUp;

  if (Math.abs(xDiff) > Math.abs(yDiff)) {
    if (document.getElementsByTagName('html')[0].dir === 'ltr'){
      /*most significant*/
    if (xDiff > 0) {
      /* right swipe */
      plusSlides(+1);
    } else {
      plusSlides(-1);
      /* left swipe */
    }
     }else{
      /*most significant*/
    if (xDiff > 0) {
      /* right swipe */
      plusSlides(-1);
    } else {
      plusSlides(+1);
      /* left swipe */
    }
     }
  } else {
    if (yDiff > 0) {
      /* down swipe */
    } else {
        /* up swipe */
      }
  }
  /* reset values */


  xDown = null;
  yDown = null;
}