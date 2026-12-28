$(document).ready(function () {
  // check if page has owl and if it is add class seaech-item
  let owlItem = $('.owl-item');
  if (owlItem) {
    owlItem.addClass('search-item');
  }
  let cardAction = $('.card-action');
  if (cardAction) {
    cardAction.addClass('search-item');
  }
  let searchInput = $('#search');
  let submitBTn = $('#submit-btn');
  let categoryDropdown = $('#category');
  let sectionContext;
  let isSectionContextMatched;
  let sectionsIDArr = [];
  let sectionID;
  let slideContext;
  let isSlideContextMatched;
// disable search input when the user not select from drop down
  if (!categoryDropdown.val()) {
    searchInput.prop('disabled', 'disabled');
  }
  // make the input enabled on select change by the user
  categoryDropdown.on('change', function () {
    // value from select
    let value = $(this).find('option:selected').text();
    // check the value of the select as the default value is undifned
    if (value) {
      return searchInput.prop('disabled', '')
    }
  })
// detect the value while the user write in the input
  searchInput.on('change', function () {
    let value = $(this).val()
    console.log('value =', value)
    if (value) {
      submitBTn.prop('disabled', false).removeClass('btn-disabled border')
    } else {
      submitBTn.prop('disabled', true).addClass('btn-disabled border')
      $('.searchable .search-item').each(function (index, item) {
        $(item).removeClass('d-none');
        $(item).addClass('active');
      })

    }
    console.log($(this).val())
  })

  submitBTn.on('click', function (e) {
    e.preventDefault();

    let searchInputValue = searchInput.val().toLowerCase().replace(/\s+/g, '');
    let selectedCategory = $('#category option:selected').val();

    $('section.searchable').each(function (index, section) {
      sectionsIDArr.push(section.id)
    })

    console.log(sectionsIDArr);
    sectionID = sectionsIDArr.find(id => id === selectedCategory);

    if (sectionID === selectedCategory) {
      sectionContext = $(`#${sectionID}`).text().toLowerCase().replace(/\s+/g, '');
      isSectionContextMatched = sectionContext.search(searchInputValue);
      $(`#${sectionID} .search-item`).each(function (index, slide) {
        slideContext = $(slide).text().toLowerCase().replace(/\s+/g, '')
        $(this).removeClass('active');
        $(this).addClass('d-none');
        if (isSectionContextMatched > 1) {
          isSlideContextMatched = slideContext.toLowerCase().search(searchInputValue);
          console.log(isSlideContextMatched)
          if (isSlideContextMatched >= 0) {
            $(this).addClass('active')
            $(this).removeClass('d-none')
            return $('html, body').animate({
              scrollTop: $(`#${selectedCategory}`).offset().top
            }, 1000, 'linear')
          }
        } else {
          $(this).addClass('active')
          $(this).removeClass('d-none')
        }
      })
    }

  })
});
