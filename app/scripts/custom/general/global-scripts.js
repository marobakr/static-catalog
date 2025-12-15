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
  return /Android|webOS|iPhone|iPad|iPod|BlackBerry/i.test(navigator.userAgent);
}

// If Portal 
function isPortal() {
  const urlQuery = window.location.search;
  const notPortal = $('[data-portal="notportal"]');

  if (!urlQuery.includes('isPortal')) {
    // Remove Note Portal Elements
    notPortal.addClass('d-block');
  }
};

// Buttons link redirection 
function btnLink() {
  const myBtn = $('.js-tagging-btn');
  const hrefType = isMobile() ? 'data-href-mobile': 'data-href-desktop';
  const trackingType = isMobile() ? 'data-tracking-mobile': 'data-tracking-desktop';
    
  myBtn.each( function () {
    $(this).attr({'data-href': $(this).attr(hrefType), 'data-tracking': $(this).attr(trackingType)})
    $(this).removeAttr('data-href-mobile data-href-desktop data-tracking-mobile data-tracking-desktop');
  });
}

// Scroll to specific target 
$(document).on('click', '[href^="#"]:not([role="tab"]), [data-href^="#"]:not([role="tab"])', function(e) {
  // target element id
  var id = $(this).attr('href');

  // target element
  var $id = $(id);
  if ($id.length === 0) {
    return;
  }

  // prevent standard hash navigation (avoid blinking in IE)
  e.preventDefault();

  // top position relative to the document
  var pos = $id.offset().top;

  // animated top scrolling
  $('body, html').animate({scrollTop: pos});
});


//handle accessibility aria for accordion 

// Accordion Accessibility (Global – works for all accordions)
$(document)
  .on('shown.bs.collapse', '.collapse', function () {
    const $content = $(this);

    const $btn = $content
      .closest('.js-accordion-item, .js-card-collapse')
      .find('.js-collapser, .js-collapse-btn')
      .first();

    if (!$btn.length) return;

    $btn.attr('aria-expanded', 'true');

    $content.attr({
      'aria-hidden': 'false',
      'aria-expanded': 'true'
    });
  })
  .on('hidden.bs.collapse', '.collapse', function () {
    const $content = $(this);
    const $btn = $content
      .closest('.js-accordion-item, .js-card-collapse')
      .find('.js-collapser, .js-collapse-btn')
      .first();

    if (!$btn.length) return;

    $btn.attr('aria-expanded', 'false');

    $content.attr({
      'aria-hidden': 'true',
      'aria-expanded': 'false'
    });
  });
