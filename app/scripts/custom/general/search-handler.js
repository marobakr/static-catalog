jQuery(function () {
  // Add to any owl slide item class search-item to unified all slides
  $.each($('.owl-item'), function (i, item) {
    $(item).addClass('search-item');
  });

  let submitBTn = $('#submit-btn');
  let searchInput = $('#search');
  let categoryDropdown = $('#category');
  let sectionContext;
  let isSectionContextMatched;
  let sectionsIDArr = [];
  let sectionID;
  let slideContext;
  let isSlideContextMatched;

  if (!categoryDropdown.val()) {
    searchInput.prop('disabled', 'disabled');
  }

  categoryDropdown.on('change', function () {
    let value = $(this).find('option:selected').text();
    if (value) {
      return searchInput.prop('disabled', '')
    }
  })

  searchInput.keyup(function () {
    if ($(this).val() !== '') {
      submitBTn.prop('disabled', false).removeClass('btn-disabled border')
    } else {
      submitBTn.prop('disabled', true).addClass('btn-disabled border')
    }
  })

  submitBTn.on('click', function (e) {
    e.preventDefault();

    let searchInputValue = searchInput.val().toLowerCase().replace(/\s+/g, '');
    let selectedCategory = $('#category option:selected').val();

    $('section.searchable').each(function () {
      sectionsIDArr.push(this.id)
    })

    // console.log(sectionsIDArr);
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
          // console.log(isSlideContextMatched)
          if (isSlideContextMatched >= 0) {
            $(this).addClass('active')
            $(this).removeClass('d-none')
            $(this).parent('.widget.d-none').removeClass('d-none')

            $('html, body').stop(true, false).animate({
              scrollTop: $(`#${selectedCategory}`).offset().top
            }, 1000, 'linear')

          } else {
            
            let children = $(this).parent('.widget').children('.search-item').length;
            let hiddenChildren = $(this).parent('.widget').children('.search-item.d-none').length;

            if (children == hiddenChildren) {
              $(this).parent('.widget').addClass('d-none')
            } else {
              $(this).parent('.widget').removeClass('d-none')
            }
          }

        } else {
          $(this).addClass('active')
          $(this).removeClass('d-none')
        }
      })
    }
  })
});