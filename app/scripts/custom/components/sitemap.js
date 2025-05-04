function sitemap() {
  const col1Links = document.querySelectorAll('.sitemap-list .column-1 li');
  const col2Lists = document.querySelectorAll('.sitemap-list .column-2');
  const col3Lists = document.querySelectorAll('.sitemap-list .column-3');

  // add arrow if data target not empty
  document.querySelectorAll('.sitemap-list li[data-target]').forEach(li => {
    const target = li.dataset.target;
    if (target && target.trim() !== '') {
      li.classList.add('has-submenu');
    }
  });

  function clearColumnLists(lists) {
    lists.forEach(list => {
      list.classList.add('d-none');
      list.classList.remove('d-block');
    });
  }

  function showListByParent(lists, parentAttr, target) {
    lists.forEach(list => {
      if (list.dataset[parentAttr] === target) {
        list.classList.remove('d-none');
        list.classList.add('d-block');
      }
    });
  }

  function clearActive() {
    document.querySelectorAll('.sitemap-list li').forEach(li => li.classList.remove('active'));
  }

  // Column 1
  col1Links.forEach(item => {
    item.addEventListener('click', (e) => {
      const target = item.dataset.target;
      if (target && target.trim() !== '') {
        e.preventDefault();
        clearColumnLists(col2Lists);
        clearColumnLists(col3Lists);
        clearActive();

        item.classList.add('active');
        showListByParent(col2Lists, 'parent', target);

        const targetCol2 = document.querySelector(`.sitemap-list .column-2[data-parent="${target}"]`);
        if (targetCol2) {
          const firstChildWithTarget = targetCol2.querySelector('.sitemap-list li[data-target]:not([data-target=""])');
          if (firstChildWithTarget) {
            firstChildWithTarget.classList.add('active');
            const childTarget = firstChildWithTarget.dataset.target;
            if (childTarget) {
              showListByParent(col3Lists, 'parent', childTarget);
            }
          }
        }
      }
    });
  });

  // Column 2
  col2Lists.forEach(list => {
    list.querySelectorAll('li').forEach(li => {
      li.addEventListener('click', (e) => {
        const target = li.dataset.target;
        if (target && target.trim() !== '') {
          e.preventDefault();
          clearColumnLists(col3Lists);
          clearActive();
          li.classList.add('active');

          // active column 1
          const parentList = list.dataset.parent;
          document.querySelector(`.sitemap-list .column-1 li[data-target="${parentList}"]`).classList.add('active');

          showListByParent(col3Lists, 'parent', target);
        }
      });
    });
  });

  // hide column by default
  clearColumnLists(col2Lists);
  clearColumnLists(col3Lists);

  // active personal link and menu
  const defaultParent = document.querySelector('.sitemap-list .column-1 li[data-target="personalMenu"]');
  if (defaultParent) defaultParent.click();
}


function sitemapMobileAccordion() {
  const toggles = document.querySelectorAll('.sitemap-mobile .accordion-toggle');

  toggles.forEach(toggle => {
    toggle.addEventListener('click', function (e) {
      e.stopPropagation(); // يمنع التداخل في الأحداث

      const isOpen = toggle.classList.contains('active');
      const submenu = toggle.nextElementSibling;

      // لو كان مفتوح، اقفله
      if (isOpen) {
        toggle.classList.remove('active');
        if (submenu && submenu.classList.contains('submenu')) {
          submenu.style.display = 'none';
        }
      } else {
        // افتح الحالي فقط بدون ما تقفل الباقي
        toggle.classList.add('active');
        if (submenu && submenu.classList.contains('submenu')) {
          submenu.style.display = 'block';
        }
      }
    });
  });
}
