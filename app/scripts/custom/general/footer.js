function footerHandler() {
  const windowWidth = document.body.offsetWidth;
  let footerCollapse = $('.footer-accordion .collapse');

  if (windowWidth > 991) {
    footerCollapse.addClass('show');
    $('.js-btn-accordion').attr('data-toggle', '');
  } else {
    footerCollapse.removeClass('show');
    $('.js-btn-accordion').attr('data-toggle', 'collapse');
  }
}

// Handling Footer Copyrights year
function setFooterYear() {
  let myYear = new Date().getFullYear();
  $('.js-year').text(myYear)
}