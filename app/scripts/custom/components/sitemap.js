function sitemapAccordion() {
  const headers = document.querySelectorAll('.sitemap-accordion-header');
  const allContents = document.querySelectorAll('.sitemap-accordion-content');

  // when click on main links
  headers.forEach(header => {
    header.addEventListener('click', function (e) {
      const next = this.nextElementSibling;

      // If there is no sub menu, it is direct link
      if (!next || !next.classList.contains('sitemap-accordion-content')) {
        return;
      }

      e.preventDefault();

      // Close other menus
      allContents.forEach(content => {
        content.style.display = 'none';
        const nestedOpen = content.querySelectorAll('.nested-content');
        nestedOpen.forEach(nested => nested.style.display = 'none');

        // remove red color from all sub menu
        const subLinks = content.querySelectorAll('.sub-link a');
        subLinks.forEach(a => a.classList.remove('active-link'));
      });

      // remove red color from all main links
      headers.forEach(h => {
        const a = h.querySelector('a');
        if (a) a.classList.remove('active-link');
      });

      next.style.display = 'block';

      // Open first dropdown menu on each main menu
      const firstToggleNested = next.querySelector('.toggle-nested');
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

  document.querySelectorAll('.sitemap-accordion-header').forEach(header => {
    const next = header.nextElementSibling;
    if (next && next.classList.contains('sitemap-accordion-content')) {
      header.classList.add('has-content');
    }
  });

  document.querySelectorAll('.toggle-nested').forEach(el => {
    const nested = el.nextElementSibling;
    if (nested && nested.classList.contains('nested-content')) {
      el.classList.add('has-nested');
    }
  });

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