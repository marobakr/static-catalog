$(window).on('load', function () {
  footerLoad();
  sitemap()
  // Nudge top - Initialize 
  let nudgeComponent = $('.nudge.nudge-top');
  if (nudgeComponent.hasClass('nudge-top')) {
    handleNudge(nudgeComponent);
  }
  
  // Animation startup
  setTimeout(function () {
    $('.animation-startup').removeClass('animation-startup');
  }, 800);

  // Dropdown startup settings
  dropdownSetting();

  // Image lazy loading - Initialize  
  var lazyLoader = new LazyLoad({
    elements_selector: '.lazy'
  });
});



function sitemap() {
  const col1Links = document.querySelectorAll('.sitemap-list .column-1 li');
  const col2Lists = document.querySelectorAll('.sitemap-list .column-2');
  const col3Lists = document.querySelectorAll('.sitemap-list .column-3');

  // إضافة سهم للعناصر اللي عندها data-target غير فاضية
  document.querySelectorAll('.sitemap-list li[data-target]').forEach(li => {
    const target = li.dataset.target;
    if (target && target.trim() !== '') {
      li.classList.add('has-submenu');
    }
  });

  function clearColumnLists(lists) {
    lists.forEach(list => {
      list.classList.add('d-none');
      list.classList.remove('d-block'); // مهم حتى لا تتراكم العناصر
    });
  }

  function showListByParent(lists, parentAttr, target) {
    lists.forEach(list => {
      if (list.dataset[parentAttr] === target) {
        list.classList.remove('d-none');   // إظهار العنصر
        list.classList.add('d-block');     // مع نمط العرض
      }
    });
  }

  // العمود الأول (Parent)
  col1Links.forEach(item => {
    item.addEventListener('click', (e) => {
      const target = item.dataset.target;
      if (target && target.trim() !== '') {
        e.preventDefault();
        clearColumnLists(col2Lists);
        clearColumnLists(col3Lists);
        showListByParent(col2Lists, 'parent', target);
      }
    });
  });

  // العمود الثاني (Child)
  col2Lists.forEach(list => {
    list.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', (e) => {
        const target = li.dataset.target;
        if (target && target.trim() !== '') {
          e.preventDefault();
          clearColumnLists(col3Lists);
          showListByParent(col3Lists, 'parent', target);
        }
      });
    });
  });

  // إخفاء الأعمدة في البداية
  clearColumnLists(col2Lists);
  clearColumnLists(col3Lists);
}