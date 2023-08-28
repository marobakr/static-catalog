// Dinamic OWL Carousel
function owlInit(lang) {
  let carouselContainer = document.getElementsByClassName('owl-carousel');
  for (let i = 0; i < carouselContainer.length; i++) {

    let carouselName = carouselContainer[i].classList[1];

    // carousel items number
    let items = carouselContainer[i].getAttribute('items');
    let itemsMd = items;
    let itemsSm = items;
    let startPosition = 0;

    if (carouselContainer[i].hasAttribute('items-md')) {
      itemsMd = carouselContainer[i].getAttribute('items-md')
    }
    if (carouselContainer[i].hasAttribute('items-sm')) {
      itemsSm = carouselContainer[i].getAttribute('items-sm')
    }
    if (carouselContainer[i].hasAttribute('start-position-sm')) {
      startPosition = carouselContainer[i].getAttribute('start-position-sm')
    }

    // Carousel autoplay Timeout
    let autoplayTimeout = 4000;
    if (carouselContainer[i].hasAttribute('autoplayTimeout')) {
      autoplayTimeout = carouselContainer[i].getAttribute('autoplayTimeout')
    }

    // Carousel autoplay
    let autoplay = false;
    if (carouselContainer[i].hasAttribute('autoplay')) {
      autoplay = true;
    }

    // Carousel autoplayHoverPause
    let autoplayHoverPause = false;
    if (carouselContainer[i].hasAttribute('autoplayHoverPause')) {
      autoplayHoverPause = true;
    }

    // Carousel animateOut
    let animateOut = 'fadeOut';
    if (carouselContainer[i].hasAttribute('animateOut')) {
      animateOut = carouselContainer[i].getAttribute('animateOut');
    }

    // Carousel smartSpeed
    let smartSpeed = 1000;
    if (carouselContainer[i].hasAttribute('smartSpeed')) {
      smartSpeed = carouselContainer[i].getAttribute('smartSpeed');
    }

    // Carousel nav
    let nav = false;
    if (carouselContainer[i].hasAttribute('nav')) {
      nav = true;
    }

    // Carousel margin
    let margin = 0;
    if (carouselContainer[i].hasAttribute('margin')) {
      margin = parseInt(carouselContainer[i].getAttribute('margin'));
    }

    // Carousel navSm
    let navSm = nav;
    if (carouselContainer[i].hasAttribute('nav-sm')) {
      navSm = (carouselContainer[i].getAttribute('nav-sm') == 'true');
    }

    // Carousel navMd
    let navMd = nav;
    if (carouselContainer[i].hasAttribute('nav-md')) {
      navMd = (carouselContainer[i].getAttribute('nav-md') == 'true');
    }

    // Carousel lazyLoad
    let lazyLoad = false;
    if (carouselContainer[i].hasAttribute('lazyLoad')) {
      lazyLoad = true;
    }

    // Carousel loop
    let loop = false;
    if (carouselContainer[i].hasAttribute('loop')) {
      loop = true;
    }

    // Carousel dots
    let dots = false;
    if (carouselContainer[i].hasAttribute('dots')) {
      dots = true;
    }

    // Carousel dotsSm
    let dotsSm = dots;
    if (carouselContainer[i].hasAttribute('dots-sm')) {
      dotsSm = carouselContainer[i].getAttribute('dots-sm');
    }

    // Carousel dotsSm
    let mouseDrag = false;
    if (carouselContainer[i].hasAttribute('mouseDrag')) {
      mouseDrag = carouselContainer[i].getAttribute('mouseDrag');
    }

    // Carousel dotsMd
    let dotsMd = dots;
    if (carouselContainer[i].hasAttribute('dots-md')) {
      dotsMd = carouselContainer[i].getAttribute('dots-md');
    }

    // Carousel center
    let center = false;
    if (carouselContainer[i].hasAttribute('center')) {
      center = true;
    }

    // Carousel direction
    let rtl = false;
    if (lang === 'AR') {
      rtl = true;
    }

    // Init the carousel
    $('.' + carouselName + '').owlCarousel({
      items: items,
      autoplay: autoplay,
      autoplayTimeout: autoplayTimeout,
      autoplayHoverPause: autoplayHoverPause,
      smartSpeed: smartSpeed,
      animateOut: animateOut,
      nav: nav,
      margin: margin,
      lazyLoad: lazyLoad,
      loop: loop,
      dots: dots,
      center: center,
      mouseDrag: mouseDrag,
      rtl: rtl,

      responsive: {
        0: {
          items: itemsSm,
          nav: navSm,
          dots: dotsSm,
          startPosition: startPosition

        },
        576: {
          items: itemsMd,
          nav: navMd,
          dots: dotsMd
        },
        992: {
          items: items
        }
      }
    })
  }
}
