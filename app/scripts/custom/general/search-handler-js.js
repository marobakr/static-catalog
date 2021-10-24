document.addEventListener('DOMContentLoaded', () => {
  // add class search-item after owl slider render so  we need to put in inside setTimeout
  setTimeout(() => {
    let owlItems = document.querySelectorAll('.owl-item');
    if (isElementFound(owlItems)) {
      addClassSearchItem(owlItems)
    }
  }, 10)

  // search input element
  let searchInput = document.querySelector('#search');
  // search input Value
  let searchInputValue;
  // detect value of searchInput on keyup event
  let searchInputOnKeyUp;
  // submit button selector
  let submitBTn = document.querySelector('#submit-btn');
  // drop down selector
  let dropDownSelect = document.querySelector('#category');
  // detect value of dropDownSelect on keyup event
  let dropDownSelectOnChange;
  // dropDwon selected value
  //section with searchable class only
  let searchableSections = document.querySelectorAll('.searchable');
  // Section content as text
  let sectionContext;
  // variable to compare the section context match the value from input search
  let isSectionContextMatched;
  // array of sections ID's
  let searchableSectionsIDs = []
  // the ID of every section
  let selectedSection;
  // the context of each slide which is search-item
  let slideContext;
  // variable to compare the value from search input to show it only and hide the other slides
  let isSlideContextMatched;

  /**
   * isElementFound description
   * @param element which is any DOM selecotr to check if it is found or not to avoid andy blocking erro
   * @returns element when it is not null
   */
  function isElementFound(element) {
    if (element) {
      return true;
    } else {
      return false;
    }
  }

  /**
   * addClassSearch description
   * @param elements must be section from searchableSections NodeList to add to any slide inside it search-item class which i need to trigger show and hide for it
   */
  function addClassSearchItem(elements) {
    if (isElementFound(elements)) {
      elements.forEach(element => {
        element.classList.add('search-item');
      })
    }

  }

  function searchInputState(dropdwonSelector, searchInputSelector, state) {
    let value;
    if (isElementFound(dropdwonSelector)) {
      value = dropdwonSelector.value;
    }
    if (value === '' && state === 'disabled') {
      if (isElementFound(searchInputSelector)) {
        searchInputSelector.setAttribute('disabled', 'disabled');
      }
    } else if (value && state === 'enabled') {
      if (isElementFound(searchInputSelector)) {
        searchInputSelector.removeAttribute('disabled');
      }
    }

  }

  function isValidInput(inputSelector, value) {
    return value.length >= 3;
  }

  function inputState(inputSelector) {
    if (isValidInput(inputSelector, inputSelector.value)) {
      inputSelector.classList.remove('is-invalid');
      return 'valid'
    } else {
      inputSelector.classList.add('is-invalid');
      return 'invalid'
    }
  }

  function btnState(buttonSelector, state) {
    if (state === 'disabled' && isElementFound(buttonSelector)) {
      buttonSelector.setAttribute('disabled', 'disabled');
      buttonSelector.classList.add('btn-disabled', 'border');
    } else if (state === 'enabled' && isElementFound(buttonSelector)) {
      buttonSelector.removeAttribute('disabled');
      buttonSelector.classList.remove('btn-disabled', 'border')
    }
  }

  function getIDsValue(sections) {
    sections.forEach(section => {
      let searchableSectionID = section.id;
      searchableSectionsIDs.push(searchableSectionID)
    })
  }

  function getSelectedSection(selectedDropDwonOption) {
    let selectedSection = searchableSectionsIDs.find(id => id === selectedDropDwonOption);
    return selectedSection;
  }

  // searchInputDisabledOnDropDwonChange(categoryDropdown, searchInput)
  searchInputState(dropDownSelect, searchInput, 'disabled');

  btnState(submitBTn, 'disabled');

  if (isElementFound(searchInput)) {
    searchInputOnKeyUp = searchInput.addEventListener('keyup', () => {
      searchInputValue = searchInput.value;
      if (inputState(searchInput) === 'valid') {
        btnState(submitBTn, 'enabled')
      } else {
        btnState(submitBTn, 'disabled')
      }

    })
  }

  if (isElementFound(searchableSections)) {
    getIDsValue(searchableSections);
  }

  if (isElementFound(dropDownSelect)) {
    dropDownSelectOnChange = dropDownSelect.addEventListener('change', () => {
      searchInputState(dropDownSelect, searchInput, 'enabled');
      let dropDwonSelectedOption = dropDownSelect.value;
      getSelectedSection(dropDwonSelectedOption);
      console.log(selectedSection)
    }, false);

  }

}, true);


