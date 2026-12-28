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


var removedEl1 = null;
var parent1 = null;

var removedEl2 = null;
var parent2 = null;
function handleElement() {
  var el1 = document.getElementById('js-remove-mobile');
  var el2 = document.getElementById('js-remove-desktop');

  if (window.innerWidth < 992) {
    if (el1) {
      parent1 = el1.parentNode;
      removedEl1 = el1;
      el1.remove();
    }
    if (!document.getElementById('js-remove-desktop') && removedEl2 && parent2) {
      parent2.appendChild(removedEl2);
    }
  } else {
    if (el2) {
      parent2 = el2.parentNode;
      removedEl2 = el2;
      el2.remove();
    }
    if (!document.getElementById('js-remove-mobile') && removedEl1 && parent1) {
      parent1.appendChild(removedEl1);
    }
  }
}

handleElement();
window.addEventListener('resize', handleElement);