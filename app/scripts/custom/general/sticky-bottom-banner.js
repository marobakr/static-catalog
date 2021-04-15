// Sticky banner
$('.js-close-sticky-banner, .js-sticky-bottom-banner-backdrop').on('click', function (){
  closeStickyBannerOverlay();
});


// Close Overlay Function
function closeStickyBannerOverlay() {
  var stickyBannerOverlay = $('.js-sticky-bottom-banner-overlay, .sticky-bottom-banner-backdrop');

  // Enable page scrolling
  $('html, body').removeClass('overflow-hidden');

  // Remove banner overlay
  stickyBannerOverlay.fadeOut(400, function() {
    stickyBannerOverlay.remove();
  });
}

// Page scrolling - Depends on Overlay availability
function stickyBannerOverlayAvailability() {
  var stickyOverlay = $('.js-sticky-bottom-banner-overlay'),
      stickyBackdrop = $('.js-sticky-bottom-banner-backdrop');
      
  if ( stickyOverlay.length > 0 && stickyBackdrop.length > 0 ) {
    if ( isMobile() ) {
      if ( ! (stickyOverlay.hasClass('d-none') && stickyBackdrop.hasClass('d-none')) ) {
        $('html, body').addClass('overflow-hidden');
      } else {
        $('html, body').removeClass('overflow-hidden');
      }
    }
  }
}


// Show Sticky Banner Overlay - Function
function showStickyBannerOverlay() {
  var stickyOverlay = $('.js-sticky-bottom-banner-overlay, .js-sticky-bottom-banner-backdrop');

  stickyOverlay.removeClass('d-none');
  stickyBannerOverlayAvailability();
}


// Sticky bottom banner footer - settings
function resetFooterheight() {
  var stickyBarHeight = $('.sticky-banner-bar').outerHeight();
  var footer = $('.footer');

  footer.css('marginBottom', stickyBarHeight + 'px')
}