$(window).on('load', function () {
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
});