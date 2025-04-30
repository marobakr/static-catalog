document.querySelectorAll('.site-area-link > .menu-column a').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      activateTopLevel(link);
    });
  });
  
  // Handle sub-menu item clicks (like "1 to 50 Employees")
  document.querySelectorAll('.page-group-item > .menu-column a ').forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      activateSubMenu(link);
    });
  });
  
  // Function to activate a top-level menu (Personal, Business, etc.)
  function activateTopLevel(linkElement) {
    // Remove active from all site-area-link elements
    document.querySelectorAll('.site-area-link').forEach(section => {
      section.classList.remove('active');
      section.querySelectorAll('.page-group-item').forEach(item => {
        item.classList.remove('active');
        const subgroup = item.querySelector('.subgroup');
        if (subgroup) subgroup.style.display = 'none';
      });
    });
  
    // Add active to clicked section
    const parent = linkElement.closest('.site-area-link');
    parent.classList.add('active');
  
    // Activate the first page-group-item
    const firstGroupItem = parent.querySelector('.page-group-item');
    if (firstGroupItem) {
      firstGroupItem.classList.add('active');
      const subgroup = firstGroupItem.querySelector('.subgroup');
      if (subgroup) subgroup.style.display = 'block';
    }
  }
  
  // Function to activate a submenu item
  function activateSubMenu(linkElement) {
    const parent = linkElement.closest('.page-group-item');
    const group = parent.closest('.page-groups');
  
    // Deactivate siblings
    group.querySelectorAll('.page-group-item').forEach(item => {
      item.classList.remove('active');
      const subgroup = item.querySelector('.subgroup');
      if (subgroup) subgroup.style.display = 'none';
    });
  
    // Activate selected item
    parent.classList.add('active');
    const subgroup = parent.querySelector('.subgroup');
    if (subgroup) subgroup.style.display = 'block';
  }
  
  // ✅ Automatically activate the first site-area-link and its first submenu
  window.addEventListener('DOMContentLoaded', () => {
    const firstTopLink = document.querySelector('.site-area-link > a.menu-column');
    if (firstTopLink) {
      activateTopLevel(firstTopLink);
    }
  });
  