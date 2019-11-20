$(document).ready(function() {
  //Footer
  // Handling Footer through Desktop window
  const windowDesktop = document.body.offsetWidth;
  if (windowDesktop > 991) {
    $('.collapse').addClass('show');
    $('.btn-accordion').attr('data-toggle', '');
    console.log('desktop');
  } else {
    $('.collapse').removeClass('show');
    $('.btn-accordion').attr('data-toggle', 'collapse');
    console.log('mpobile');
  }
  // Handling Footer through resizing window
  window.onresize = () => {
    const windowResize = document.body.offsetWidth;
    if (windowResize > 991) {
      $('.collapse').addClass('show');
      $('.btn-accordion').attr('data-toggle', '');
      console.log('desktop');
    } else {
      $('.collapse').removeClass('show');
      $('.btn-accordion').attr('data-toggle', 'collapse');
      console.log('mpobile');
    }
  };
});
