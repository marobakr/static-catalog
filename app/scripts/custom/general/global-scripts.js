// Get page language
function lang() {
  const pageDir = $('body').attr('dir');
  if (pageDir === 'rtl') {
    return 'AR';
  } else {
    return 'EN';
  }
}

// Image lazy loading - Initialize 
// $(function () {
  // $('.lazy').lazy();
  // $('.lazy').loadScroll(500);
// });

// Accordion - Dynamic settings
$('.js-accordion-item .js-collapser').on('click', function() {
  $(this).toggleClass('collapsed');
  $(this).closest('.js-accordion-item').find('.js-collapsing').collapse('toggle');
});

// Accordion - Dynamic settings
$('.js-card-collapse .js-collapse-btn').on('click', function() {
  $(this).toggleClass('collapsed');
  $(this).closest('.js-card-collapse').find('.js-collapse-content').collapse('toggle');
});


// If Smart mobile 
function isMobile() {
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent) ? true : false;
}