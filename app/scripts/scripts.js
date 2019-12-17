$(document).ready(function() {
  // Check page lang 
  const currentLang = lang();
  // init the home carousel
  OwlInit(currentLang); 
  //Footer
  // Handling Footer through Desktop window
  const windowDesktop = document.body.offsetWidth;
  if (windowDesktop > 991) {
    $('.collapse').addClass('show');
    $('.js-btn-accordion').attr('data-toggle', '');
  } else {
    $('.collapse').removeClass('show');
    $('.js-btn-accordion').attr('data-toggle', 'collapse');
  }
  // Handling Footer through resizing window
  window.onresize = () => {
    const windowResize = document.body.offsetWidth;
    if (windowResize > 991) {
      $('.collapse').addClass('show');
      $('.js-btn-accordion').attr('data-toggle', '');
    } else {
      $('.collapse').removeClass('show');
      $('.js-btn-accordion').attr('data-toggle', 'collapse');
    }
  };
});

// Get page language 
function lang(){
  const pageDir = $('body').attr('dir');
  if (pageDir === 'rtl'){
    return 'AR';
  }else{
    return 'EN';
  }
}

  // Owl Carousel
  function OwlInit(lang) {
    let homeCarousel = $('.owl-carousel');
    if (lang === 'AR'){
      homeCarousel.owlCarousel({
        items: 1,
        nav: false,
        lazyLoad: true,
        loop: true,
        rtl:true
      });
    }else{
      homeCarousel.owlCarousel({
        items: 1,
        nav: false,
        lazyLoad: true,
        loop: true
      });
    }

    $('.nav-next').click(function() {
      homeCarousel.trigger('next.owl.carousel');
    });
    // Go to the previous item
    $('.nav-prev').click(function() {
      // With optional speed parameter
      // Parameters has to be in square bracket '[]'
      homeCarousel.trigger('prev.owl.carousel', [300]);
    });
  };

  
// HEADER

// Header settings
let windowWidth;
let navIsOpened;

$(document).on('click', function() {
  removeNavActive();
  // navUserToggling();
});

$(window).on('scroll', function() {
  removeNavActive();
  fixedHeader();
});

$(window).on('resize', function() {
  removeNavActive();
  navResize();
});

$('#bodyContainer').on('click', function() {
  navToggling();
});

$('#user-options').on('change', function() {
  let navOpened = $('#nav-header').hasClass('nav-opened');
  if (navOpened) {
    console.log('Has');
  } else {
    console.log(' Not Has');
  }
});
$('#nav-header').hasClass('nav-opened');

//  Navigation toggling
function navToggling() {
  navIsOpened = true;
  let userListOptions = $('#user-options');

  $('#nav-toggle').toggleClass('toggle-opened');
  $('#nav-header').toggleClass('nav-opened');
  $('body').toggleClass('overflow-hidden');
  $('html').toggleClass('overflow-hidden');
  $('#bodyContainer').toggleClass('nav-backdrop');

  // To Close navMenu when UserListOption is opened
  userListOptions.checked = false;
}

// To Close UserListOption when navMenu is opened
function navUserToggling() {
  const navToggle = $('#nav-toggle');
  if (navToggle.hasClass('toggle-opened')) {
    navToggling();
  }
}

// To remove Welcome list
function removeNavActive() {
  const WelcomeLogin = $('.nav-list > li');
  WelcomeLogin.removeClass('active');
}

function navFlagFunc(disabled, checked) {
  const navFlagCheckbox = document.querySelector('.nav-flag');
  navFlagCheckbox.disabled = disabled;
  navFlagCheckbox.checked = checked;
}

function hideNav() {
  navToggling();
}

// Handling navigation on page resize
function navResize() {
  windowWidth = document.body.offsetWidth;

  if (windowWidth > 991) {
    // Desktop Size
    navFlagFunc(true, false);

    $('body').removeClass('overflow-hidden');
    $('html').removeClass('overflow-hidden');
    $('#nav-toggle').removeClass('toggle-opened');
    $('#nav-header').removeClass('nav-opened');
    // Backdrop toggling
    $('#bodyContainer').removeClass('nav-backdrop');
  } else {
    navFlagFunc(false);
  }
}

// Handling fixed header
function fixedHeader() {
  // Get the nav-header & nav-switcher
  const navHeader = document.getElementById('nav-header');

  // Get the header-fixed-handling
  const headerFixedHandling = document.getElementById('header-fixed-handling');

  // Get the offset position of the nav-header
  const sticky = navHeader.offsetTop;

  const navHeaderHeight = document.getElementById('nav-header').offsetHeight;

  if (window.pageYOffset > sticky) {
    navHeader.classList.add('nav-fixed');
    headerFixedHandling.style.height = navHeaderHeight + 'px';
  } else {
    navHeader.classList.remove('nav-fixed');
    headerFixedHandling.style.height = '0';
  }
}
// Handle image lazy loading 
$(function() {
  $('.lazy').lazy();
});