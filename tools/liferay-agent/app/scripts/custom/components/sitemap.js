function sitemapAccordion() {
  const headers = document.querySelectorAll('.sitemap-accordion-header');
  const allContents = document.querySelectorAll('.sitemap-accordion-content');

  function openFirstNestedRecursively(container) {
    const firstToggle = container.querySelector('.toggle-nested.has-nested');
    if (firstToggle) {
      const nested = firstToggle.nextElementSibling;
      if (nested && nested.classList.contains('nested-content')) {
        // Hide other nested contents at this level
        const siblingNested = container.querySelectorAll(':scope > .nested-content');
        siblingNested.forEach(n => n.style.display = 'none');

        // Remove active-link from other links
        const allLinks = container.querySelectorAll(':scope > .toggle-nested > a');
        allLinks.forEach(a => a.classList.remove('active-link'));

        nested.style.display = 'block';
        const link = firstToggle.querySelector('a');
        if (link) link.classList.add('active-link');
        document.querySelectorAll('.sitemap-accordion-header').forEach(header => {
          const next = header.nextElementSibling;
          if (next && next.classList.contains('sitemap-accordion-content')) {
            header.classList.add('has-content');
          }
        });
        // Recursively open next level
        openFirstNestedRecursively(nested);
      }
    }
  }

  headers.forEach(header => {
    header.addEventListener('click', function (e) {
      e.preventDefault();

      const next = this.nextElementSibling;

      if (!next || !next.classList.contains('sitemap-accordion-content')) return;

      // Close all content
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

      next.style.display = 'block';

      // Open first nested in all levels recursively
      openFirstNestedRecursively(next);

      const link = header.querySelector('a');
      if (link) link.classList.add('active-link');
    });
  });

  function handleNestedToggle(toggleEl) {
    toggleEl.addEventListener('click', function (e) {
      e.preventDefault();
      e.stopPropagation();

      const nested = this.nextElementSibling;
      if (!nested || !nested.classList.contains('nested-content')) return;

      const parentContent = this.closest('.nested-content') || this.closest('.sitemap-accordion-content');

      if (parentContent) {
        const otherNested = parentContent.querySelectorAll(':scope > .nested-content');
        otherNested.forEach(n => n.style.display = 'none');

        const allLinks = parentContent.querySelectorAll(':scope > .toggle-nested > a');
        allLinks.forEach(a => a.classList.remove('active-link'));
      }

      nested.style.display = 'block';
      const link = this.querySelector('a');
      if (link) link.classList.add('active-link');

      // Auto open deeper nested
      openFirstNestedRecursively(nested);
    });
  }

  document.querySelectorAll('.toggle-nested').forEach(el => {
    const nested = el.nextElementSibling;
    if (nested && nested.classList.contains('nested-content')) {
      el.classList.add('has-nested');
      handleNestedToggle(el);
    }
  });

  // Auto open first accordion + nested recursively on load
  const firstHeader = headers[0];
  if (firstHeader) {
    const firstContent = firstHeader.nextElementSibling;
    if (firstContent && firstContent.classList.contains('sitemap-accordion-content')) {
      firstContent.style.display = 'block';
      firstHeader.classList.add('has-content');

      const firstLink = firstHeader.querySelector('a');
      if (firstLink) firstLink.classList.add('active-link');

      openFirstNestedRecursively(firstContent);
    }
  }
}