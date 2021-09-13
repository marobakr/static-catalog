// Sticky banner
$('.js-close-sticky-banner, .js-sticky-bottom-banner-backdrop').on('click', function (){
  closeStickyBannerOverlay();
});


// Close Overlay Function
function closeStickyBannerOverlay() {
  const stickyBannerOverlay = $('.js-sticky-bottom-banner-overlay, .sticky-bottom-banner-backdrop');

  // Enable page scrolling
  $('html, body').removeClass('overflow-hidden');

  // Remove banner overlay
  stickyBannerOverlay.fadeOut(400, function() {
    stickyBannerOverlay.remove();
  });
}

// Page scrolling - Depends on Overlay availability
function stickyBannerOverlayAvailability() {
  const stickyOverlay = $('.js-sticky-bottom-banner-overlay'),
        stickyBackdrop = $('.js-sticky-bottom-banner-backdrop');
  return  ( stickyOverlay.length > 0 && stickyBackdrop.length > 0 ) ? true : false;
}

// Show Sticky Banner Overlay - Function
function showStickyBannerOverlay() {
  if ( stickyBannerOverlayAvailability() && isMobile() ) {
    const stickyOverlay = $('.js-sticky-bottom-banner-overlay, .js-sticky-bottom-banner-backdrop');
    stickyOverlay.removeClass('d-none');
    $('html, body').addClass('overflow-hidden');
  } else { return }
}

// Sticky bottom banner footer - settings
function resetFooterheight() {
  const stickyBarHeight = $('.sticky-banner-bar').outerHeight();
  const footer = $('.footer');

  footer.css('marginBottom', stickyBarHeight + 'px')
}