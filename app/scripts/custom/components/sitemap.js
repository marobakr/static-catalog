function sitemapAccordion() {
  const headers = document.querySelectorAll('.sitemap-accordion-header');
  const allContents = document.querySelectorAll('.sitemap-accordion-content');

  // عند الضغط على العنصر الرئيسي
  headers.forEach(header => {
    header.addEventListener('click', function (e) {
      const next = this.nextElementSibling;

      // لو مفيش submenu يبقى لينك مباشر
      if (!next || !next.classList.contains('sitemap-accordion-content')) {
        return;
      }

      e.preventDefault();

      // إغلاق باقي العناصر المفتوحة
      allContents.forEach(content => {
        content.style.display = 'none';
        const nestedOpen = content.querySelectorAll('.nested-content');
        nestedOpen.forEach(nested => nested.style.display = 'none');

        const subLinks = content.querySelectorAll('.sub-link a');
        subLinks.forEach(a => a.classList.remove('active-link'));
      });

      headers.forEach(h => {
        const a = h.querySelector('a');
        if (a) a.classList.remove('active-link');
      });

      // فتح القسم الحالي
      next.style.display = 'block';

      // فتح أول قائمة فرعية تلقائيًا
      const firstToggleNested = next.querySelector('.toggle-nested.has-nested');
      if (firstToggleNested) {
        const firstNested = firstToggleNested.nextElementSibling;
        if (firstNested && firstNested.classList.contains('nested-content')) {
          const allNested = next.querySelectorAll('.nested-content');
          allNested.forEach(n => n.style.display = 'none');

          const allSubLinks = next.querySelectorAll('.toggle-nested a');
          allSubLinks.forEach(a => a.classList.remove('active-link'));

          firstNested.style.display = 'block';

          const nestedLink = firstToggleNested.querySelector('a');
          if (nestedLink) nestedLink.classList.add('active-link');
        }
      }

      const link = header.querySelector('a');
      if (link) {
        link.classList.add('active-link');
      }
    });
  });

  // عند الضغط على sub-link فرعي
  const nestedToggles = document.querySelectorAll('.toggle-nested');
  nestedToggles.forEach(el => {
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      e.preventDefault();

      const nested = this.nextElementSibling;
      if (!nested || !nested.classList.contains('nested-content')) {
        return;
      }

      const parentContent = this.closest('.sitemap-accordion-content');
      if (parentContent) {
        const otherNested = parentContent.querySelectorAll('.nested-content');
        otherNested.forEach(n => n.style.display = 'none');

        const allSubLinks = parentContent.querySelectorAll('.toggle-nested a');
        allSubLinks.forEach(a => a.classList.remove('active-link'));
      }

      nested.style.display = 'block';

      const link = this.querySelector('a');
      if (link) {
        link.classList.add('active-link');
      }
    });
  });

  // إضافة class has-content حسب وجود sub-content
  document.querySelectorAll('.sitemap-accordion-header').forEach(header => {
    const next = header.nextElementSibling;
    if (next && next.classList.contains('sitemap-accordion-content')) {
      header.classList.add('has-content');
    }
  });

  // إضافة has-nested إذا فيه عناصر nested
  document.querySelectorAll('.toggle-nested').forEach(el => {
    const nested = el.nextElementSibling;
    if (nested && nested.classList.contains('nested-content')) {
      el.classList.add('has-nested');
    }
  });

  // فتح أول عنصر تلقائيًا
  const allHeaders = document.querySelectorAll('.sitemap-accordion-header');
  if (allHeaders.length > 0) {
    const firstHeader = allHeaders[0];
    const firstContent = firstHeader.nextElementSibling;

    if (firstContent && firstContent.classList.contains('sitemap-accordion-content')) {
      firstContent.style.display = 'block';
      firstHeader.classList.add('has-content');

      const firstLink = firstHeader.querySelector('a');
      if (firstLink) {
        firstLink.classList.add('active-link');
      }

      const firstToggleNested = firstContent.querySelector('.toggle-nested.has-nested');
      if (firstToggleNested) {
        const firstNested = firstToggleNested.nextElementSibling;

        if (firstNested && firstNested.classList.contains('nested-content')) {
          const allNested = firstContent.querySelectorAll('.nested-content');
          allNested.forEach(n => n.style.display = 'none');

          firstNested.style.display = 'block';

          const nestedLink = firstToggleNested.querySelector('a');
          if (nestedLink) {
            nestedLink.classList.add('active-link');
          }
        }
      }
    }
  }
}
