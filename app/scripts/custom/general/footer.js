setFooterYear();

function footerLoad() {
  var coll = document.getElementsByClassName('js-btn-accordion');
  if (document.body.offsetWidth < 991) {
    for (var i = 0; i < coll.length; i++) {
      coll[i].addEventListener('click', function () {

        var active = document.querySelector('.accordion-active');
        if(active && !this.classList.contains('accordion-active')) {
          active.classList.remove('accordion-active');
          active.nextElementSibling.style.maxHeight = null;
        }

        this.classList.toggle('accordion-active');
        var content = this.nextElementSibling;

        if (content.style.maxHeight) {
          content.style.maxHeight = null;
        } else {
          content.style.maxHeight = '100%';
        }
      });
    }
  }
}

function footerHandler(e) {
  if (document.body.offsetWidth < 991) {
    e.preventDefault();
  }
}

// Handling Footer Copyrights year
function setFooterYear() {
  var myYear = new Date().getFullYear();
  if(document.getElementById('js-year')) {
    document.getElementById('js-year').innerHTML = myYear;
  }
}