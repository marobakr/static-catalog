function sitemapAccordion() {
  const headers = document.querySelectorAll('.sitemap-accordion-header');
  const allContents = document.querySelectorAll('.sitemap-accordion-content');

  // عند الضغط على منيو رئيسية
  headers.forEach(header => {
    header.addEventListener('click', function (e) {
      const next = this.nextElementSibling;

      // لو مفيش منيو وراه (يعني مجرد لينك)، نخرج
      if (!next || !next.classList.contains('sitemap-accordion-content')) {
        return;
      }

      e.preventDefault(); // إلغاء تنقل الرابط اللي بيفتح منيو

      // اقفل كل القوائم المفتوحة الأخرى
      allContents.forEach(content => {
        content.style.display = 'none';
        const nestedOpen = content.querySelectorAll('.nested-content');
        nestedOpen.forEach(nested => nested.style.display = 'none');

        // شيل اللون الأحمر من كل روابط الفرعية
        const subLinks = content.querySelectorAll('.sub-link a');
        subLinks.forEach(a => a.classList.remove('active-link'));
      });

      // شيل اللون الأحمر من جميع روابط العناوين الرئيسية
      headers.forEach(h => {
        const a = h.querySelector('a');
        if (a) a.classList.remove('active-link');
      });

      // افتح القائمة اللي اتضغط عليها
      next.style.display = 'block';

      // ✅ افتح أول قائمة فرعية تلقائيًا لو موجودة
      const firstToggleNested = next.querySelector('.toggle-nested');
      if (firstToggleNested) {
        const firstNested = firstToggleNested.nextElementSibling;
        if (firstNested && firstNested.classList.contains('nested-content')) {
          const allNested = next.querySelectorAll('.nested-content');
          allNested.forEach(n => n.style.display = 'none');

          // شيل اللون الأحمر من كل روابط الفرعية
          const allSubLinks = next.querySelectorAll('.toggle-nested a');
          allSubLinks.forEach(a => a.classList.remove('active-link'));

          firstNested.style.display = 'block';

          // ✅ لون الرابط الخاص بها بالأحمر
          const nestedLink = firstToggleNested.querySelector('a');
          if (nestedLink) nestedLink.classList.add('active-link');
        }
      }

      // ✅ تمييز رابط العنوان المفتوح بالأحمر
      const link = header.querySelector('a');
      if (link) {
        link.classList.add('active-link');
      }
    });
  });

  // منيو الفرعية (nested)
  const nestedToggles = document.querySelectorAll('.toggle-nested');
  nestedToggles.forEach(el => {
    el.addEventListener('click', function (e) {
      e.stopPropagation();
      e.preventDefault(); // إلغاء تنقل الرابط

      const nested = this.nextElementSibling;
      if (!nested || !nested.classList.contains('nested-content')) {
        return;
      }

      const parentContent = this.closest('.sitemap-accordion-content');
      if (parentContent) {
        const otherNested = parentContent.querySelectorAll('.nested-content');
        otherNested.forEach(n => n.style.display = 'none');

        // شيل اللون الأحمر من روابط الفروع الأخرى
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

  // تمييز العناوين اللي عندها منيو رئيسية بخط عريض
  document.querySelectorAll('.sitemap-accordion-header').forEach(header => {
    const next = header.nextElementSibling;
    if (next && next.classList.contains('sitemap-accordion-content')) {
      header.classList.add('has-content');
    }
  });

  // تمييز الروابط اللي عندها منيو فرعية بخط عريض
  document.querySelectorAll('.toggle-nested').forEach(el => {
    const nested = el.nextElementSibling;
    if (nested && nested.classList.contains('nested-content')) {
      el.classList.add('has-nested');
    }
  });

  // ✅ افتح أول منيو رئيسية تلقائيًا عند تحميل الصفحة
  const firstHeader = document.querySelector('.sitemap-accordion-header');
  if (firstHeader) {
    const firstContent = firstHeader.nextElementSibling;
    if (firstContent && firstContent.classList.contains('sitemap-accordion-content')) {
      firstContent.style.display = 'block';

      const firstToggleNested = firstContent.querySelector('.toggle-nested');
      if (firstToggleNested) {
        const firstNested = firstToggleNested.nextElementSibling;
        if (firstNested && firstNested.classList.contains('nested-content')) {
          firstNested.style.display = 'block';

          const nestedLink = firstToggleNested.querySelector('a');
          if (nestedLink) nestedLink.classList.add('active-link');
        }
      }

      const firstLink = firstHeader.querySelector('a');
      if (firstLink) {
        firstLink.classList.add('active-link');
      }
    }
  }
}