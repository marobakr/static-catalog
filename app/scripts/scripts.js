$(document).ready(function() {
  //Footer
  // Handling Footer through Desktop window
  const windowDesktop = document.body.offsetWidth;
  if (windowDesktop > 991) {
    $('.collapse').addClass('show');
    $('.btn-accordion:not(.footer-list-link)').attr('data-toggle', '');
    console.log('desktop');
  } else {
    $('.collapse').removeClass('show');
    $('.btn-accordion:not(.footer-list-link)').attr('data-toggle', '');
    $('.btn-accordion:not(.footer-list-link)').attr('data-toggle', 'collapse');
    console.log('mpobile');
  }
  // Handling Footer through resizing window
  window.onresize = () => {
    const windowResize = document.body.offsetWidth;
    if (windowResize > 991) {
      $('.collapse').addClass('show');
      $('.btn-accordion:not(.footer-list-link)').attr('data-toggle', '');
      console.log('desktop');
    } else {
      $('.collapse').removeClass('show');
      $('.btn-accordion:not(.footer-list-link)').attr('data-toggle', 'collapse');
      console.log('mpobile');
    }
  };

  //Home OWL Carousel
  $(document).ready(function(){
    $(".owl-carousel").owlCarousel({
      items:1,
      nav:true,
    });
  });

});
