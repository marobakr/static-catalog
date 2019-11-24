$(document).ready(function() {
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

// HEADER

// Header settings
let windowWidth;
let navIsOpened;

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
// function navUserToggling() {
//   const navToggle = document.getElementById("nav-toggle");
//   if (navToggle.classList.contains("toggle-opened")) {
//     navToggling();
//   }
// }

function removeNavActive() {
  // const WelcomeLogin = document.querySelectorAll('.nav-list > li');
  // [].forEach.call(WelcomeLogin, e => {
  //   e.classList.remove('active');
  // });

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

function onResize() {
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
  onResize();
});

$('body').on('click', function() {
  // hideNav();
});
