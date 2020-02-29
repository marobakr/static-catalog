$(document).ready(()=>{
  let myBtn = $('.js-dropdown-item-selected');
  let myTxt = myBtn.closest('.btn-group').find('.dropdown-item:first-child').text();

  myBtn.text(myTxt);
});


function dropdownFunc() {
  let dropdownItem = $('.dropdown-item');
  
}

$('.dropdown-item').on('click', function () {
  let myTxt = $(this).text();
  let myBtnLink = $(this).attr('href');
  let dropdownSelected = $('.js-dropdown-item-selected');

  dropdownSelected.text(myTxt);
  $(`.nav-item > [href="${myBtnLink}"]`).click();
});