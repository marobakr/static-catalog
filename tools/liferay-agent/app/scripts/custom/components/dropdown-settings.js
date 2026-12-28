function dropdownSetting() {
  let dropdownActive = $('.js-dropdown-item-selected'),
      dropdownActiveText = dropdownActive.closest('.btn-group').find('.dropdown-item:first-child').text();

  dropdownActive.text(dropdownActiveText);
}

$('.dropdown-item').on('click', function () {
  let myTxt = $(this).text(),
      myBtnLink = $(this).attr('href'),
      dropdownSelected = $('.js-dropdown-item-selected');


  dropdownSelected.text(myTxt);

  $(`.nav-item > [href="${myBtnLink}"]`).trigger('click');
});

$('.js-sub-tabs-controllers [data-toggle="tab"]').on('click', function (){
  let myBtnHref = $(this).attr('href'),
      myBtn = $(`.dropdown-item[href="${myBtnHref}"]`).text(),
      myDropdown = $(this).closest('.js-sub-tabs-controllers').find('.js-dropdown-item-selected');
  
  myDropdown.text(myBtn);
});

   $('.js-dropdown-tab').on('click', function (e) {
      e.preventDefault();

      // تحديث اسم الزر
      const tabText = $(this).text();
      $('#currentTabText').text(tabText);

      // إظهار التاب المختار
      const targetTab = $(this).attr('href');
      $('.tab-pane').removeClass('show active');
      $(targetTab).addClass('show active');
    });