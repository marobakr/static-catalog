import { initAccordion } from './components/accordion/accordion.js';
import { initCarousel } from './components/carousel/carousel.js';
import { initMegaMenu } from './components/mega-menu/mega-menu.js';
import { initSegmentedTabs } from './components/segmented-tabs/segmented-tabs.js';
import { initTopNavigation } from './components/top-navigation/top-navigation.js';

export { initAccordion, initCarousel, initMegaMenu, initSegmentedTabs, initTopNavigation };

/**
 * Initializes every interactive component inside `root`.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function
 */
export function initAll(root = document) {
  const cleanups = [
    initAccordion(root),
    initSegmentedTabs(root),
    initCarousel(root),
    initMegaMenu(root),
    initTopNavigation(root),
  ];
  return () => cleanups.forEach((fn) => fn());
}
