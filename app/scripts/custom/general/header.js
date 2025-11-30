// HEADER
// Header settings
let windowWidth;
let navIsOpened;

$(document).on('click', function () {
  removeloginMenu();
  // navUserToggling();
});

$(window).on('scroll', function () {
  removeloginMenu();
  fixedHeader();
});

$(window).on('resize', function () {
  removeloginMenu();
  navResize();
});

$('.nav-list > .js-login-avatar').on('click', function (event) {
  toggleLoginMenu(this);
  event.stopPropagation();
});

$('#bodyContainer').on('click', function () {
  navToggling();
});

$('#user-options').on('change', function () {
  let navOpened = $('#nav-header').hasClass('nav-opened');
  if (navOpened) {
  } else {
  }
});
$('#nav-header').hasClass('nav-opened');

//  Navigation toggling
function navToggling(){
  let burgerCheck = $('.js-burger-toggle [type="checkbox"]');
  burgerCheck.prop('checked', !burgerCheck.prop('checked'));

  // NEW → aria-expanded handling
  let navToggle = document.getElementById('nav-toggle');
  const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', String(!isExpanded));

  let headerPosition = document.getElementById('header-fixed-handling').offsetTop;
  let nudge = $('.nudge.nudge-top');

  if ( nudge.length > 0) {
    if (window.pageYOffset < headerPosition) {
      $('html, body').animate({
        scrollTop: $('#header-fixed-handling').offset().top
      }, 850);
    }
  }

  navActions();
}

function navActions() {
  navIsOpened = true;
  let userListOptions = $('#user-options');

  $('#nav-toggle').toggleClass('toggle-opened');
  $('#nav-header').toggleClass('nav-opened');
  $('body').toggleClass('overflow-hidden');
  $('html').toggleClass('overflow-hidden');
  $('#bodyContainer').toggleClass('nav-backdrop');

  // To Close navMenu when UserListOption is opened
  userListOptions.prop('checked', false)
}

// To Close UserListOption when navMenu is opened
function navUserToggling() {
  const navToggle = $('#nav-toggle');
  if (navToggle.hasClass('toggle-opened')) {
    navToggling();
  }

    // NEW → aria-expanded handling for user menu
    let userToggle = document.querySelector('.__nav-item-link[aria-controls="user-menu"]');
    if (userToggle) {
      const isExpanded = userToggle.getAttribute('aria-expanded') === 'true';
      userToggle.setAttribute('aria-expanded', String(!isExpanded));
    }
}

// To remove Welcome list
function removeloginMenu() {
  const loginMenu = $('.nav-list > .js-login-avatar');
  loginMenu.removeClass('active');
}

function toggleLoginMenu(element) {
  if (element) {
    element.classList.toggle('active');
  }
}

function navFlagFunc(disabled, checked) {
  const navFlagCheckbox = document.querySelector('.nav-flag');
  if(navFlagCheckbox) {
    navFlagCheckbox.disabled = disabled;
    navFlagCheckbox.checked = checked;
  }
}

function hideNav() {
  navToggling();
}

// Handling navigation on page resize
function navResize() {
  windowWidth = document.body.offsetWidth;

  if (windowWidth > 991) {
    // Desktop Size
    let burgerCheck = $('.js-burger-toggle [type="checkbox"]');
    burgerCheck.prop('checked', false);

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
  let sticky = headerFixedHandling.offsetTop;

  const navHeaderHeight = document.getElementById('nav-header').offsetHeight;

  if (window.pageYOffset > sticky) {
    navHeader.classList.add('nav-fixed');
    headerFixedHandling.style.height = navHeaderHeight + 'px';
  } else {
    navHeader.classList.remove('nav-fixed');
    headerFixedHandling.style.height = '0';
  }
}

// Toggle the aria-expanded attribute for any element that controls a menu.
$('[aria-controls]').on('click', function () {
  const isExpanded = $(this).attr('aria-expanded') === 'true';
  $(this).attr('aria-expanded', String(!isExpanded));
});


document.addEventListener("DOMContentLoaded", function () {
  const skipLink = document.querySelector(".skip-link");
  const mainAnchor = document.getElementById('main-content-start');

  skipLink.addEventListener('click', function(e) {
    e.preventDefault(); // prevent default jump

    // Update URL hash
    history.pushState(null, null, '#main-content-start');

    // Focus on the main content anchor
    mainAnchor.focus({ preventScroll: false });

    // Optional: smooth scroll
    mainAnchor.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
});