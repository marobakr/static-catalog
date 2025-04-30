const siteAreaLinks = document.querySelectorAll(".desktop-view .site-area-link");
const pageGroupsContainer = document.querySelectorAll(".page-groups");
const pageGroups = document.querySelectorAll(".page-group");
const pageGroupItems = document.querySelectorAll(".page-group-item");
const subgroupsContainer = document.querySelectorAll(".subgroups");
const subgroups = document.querySelectorAll(".subgroup");

window.addEventListener("DOMContentLoaded", () => {
    const activeSiteArea = document.querySelector(".site-area-link.active");
    if (activeSiteArea) {
      handleSiteAreaClick(activeSiteArea);
    } else {
      const defaultSiteArea = document.querySelector(
        '.site-area-link[data-target="personal"]'
      );
      handleSiteAreaClick(defaultSiteArea);
    }
  });

  
function clearActive(elements) {
  elements.forEach((el) => el.classList.remove("active"));
}

function setActive(elements) {
  elements.forEach((el) => el.classList.add("active"));
}

function clearActiveSubgroups() {
  clearActive(pageGroupItems);
  clearActive(subgroupsContainer);
  clearActive(subgroups);
}

function showSubgroup(subTarget) {
  let found = false;
  setActive(pageGroupsContainer);
  subgroups.forEach((sub) => {
    if (sub.dataset.sub === subTarget) {
      setActive(subgroupsContainer);
      sub.classList.add("active");
      found = true;
    } else {
      sub.classList.remove("active");
    }
  });
//   subgroupsContainer?.style.display = found ? "block" : "none";

}

function handleSiteAreaClick(siteAreaEl) {
  const target = siteAreaEl.dataset.target;

  clearActive(siteAreaLinks);
  clearActive(pageGroupsContainer);
  clearActive(pageGroups);
  clearActiveSubgroups();

  siteAreaEl.classList.add("active");

  pageGroups.forEach((group) => {
    if (group.dataset.area === target) {
        group.classList.add("active");
        const firstGroupItem = group.querySelector(".desktop-view .page-group-item");
        // clearActive(pageGroupItems);
      console.log(firstGroupItem)
      if (firstGroupItem) {
        firstGroupItem.classList.add("active");
        showSubgroup(firstGroupItem.dataset.target);
      }
    } else {
      group.classList.remove("active");
    }
  });
}

function handlePageGroupItemClick(item) {
  const target = item.dataset.target;

  clearActiveSubgroups();

  console.log('item',item);
  item.classList.add("active");

  showSubgroup(target);
}

siteAreaLinks.forEach((link) => {
  link.addEventListener("click", () => handleSiteAreaClick(link));
});

pageGroupItems.forEach((item) => {
  item.addEventListener("click", () => handlePageGroupItemClick(item));
});


