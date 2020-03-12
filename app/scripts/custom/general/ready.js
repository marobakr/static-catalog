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
      $('.collapse').addClass('show');
      $('.js-btn-accordion').attr('data-toggle', '');
    } else {
      $('.collapse').removeClass('show');
      $('.js-btn-accordion').attr('data-toggle', 'collapse');
    }
  };

  // // let nudgeComponent = document.getElementsByClassName('nudge')[0];
  // let nudgeComponent = $('.nudge.nudge-top');
  // if (nudgeComponent) {
  //   handleNudge(nudgeComponent);
  // }
});


function nudgeTopReplacement(){
  if (document.getElementById('js-nudge-top')){
    let nudgeTop = document.getElementById('js-nudge-top');
    document.getElementById('js-nudge-top-header').innerHTML = nudgeTop.innerHTML;
    nudgeTop.remove();
  }
}
