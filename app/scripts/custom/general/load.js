$(window).on('load', function () {
  footerLoad();
  sitemap()
  sitemapMobileAccordion();
  // Nudge top - Initialize 
  let nudgeComponent = $('.nudge.nudge-top');
  if (nudgeComponent.hasClass('nudge-top')) {
    handleNudge(nudgeComponent);
  }
  
  // Animation startup
  setTimeout(function () {
    $('.animation-startup').removeClass('animation-startup');
  }, 800);

  // Dropdown startup settings
  dropdownSetting();

  // Image lazy loading - Initialize  
  var lazyLoader = new LazyLoad({
    elements_selector: '.lazy'
  });
});