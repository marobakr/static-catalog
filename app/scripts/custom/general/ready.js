$(document).ready(function () {

  // Nudge top replacement
  nudgeTopReplacement();

  // Page lang
  const currentLang = lang();

  // Handling Footer through Desktop window
  footerHandler();

  // Init home carousel
  owlInit(currentLang);
  
  // Set Footer year
  setFooterYear();

  // Sticky bottom banner footer settings
  if($('.sticky-banner-bar').length > 0) {
    resetFooterheight();
  }

  // Sticky bottom banner overlay settings
  setTimeout(() => {
    showStickyBannerOverlay();
  }, 2000);

  // If Portal
  isPortal();

  // Tracking Buttons handling
  btnLink();
});