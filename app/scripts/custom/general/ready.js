$(document).ready(function () {

  // Nudge top replacement
  nudgeTopReplacement();


  // Page lang
  const currentLang = lang();

  // Set Footer year
  setFooterYear();

  // Init home carousel
  owlInit(currentLang);
  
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
      $('footer.footer .collapse').addClass('show');
      $('footer.footer .js-btn-accordion').attr('data-toggle', '');
    } else {
      $('footer.footer .collapse').removeClass('show');
      $('footer.footer .js-btn-accordion').attr('data-toggle', 'collapse');
    }
  };

  // Sticky bottom banner footer settings
  if($('.sticky-banner-bar').length > 0) {
    resetFooterheight();
  }

  // Sticky bottom banner overlay settings
  stickyBannerOverlayAvailability();
  // showStickyBannerOverlay();
});
