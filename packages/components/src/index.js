import { initAccordion } from './components/accordion/accordion.js';
import { initCarousel } from './components/carousel/carousel.js';
import { initSegmentedTabs } from './components/segmented-tabs/segmented-tabs.js';

export { initAccordion, initCarousel, initSegmentedTabs };

/**
 * Initializes every interactive component inside `root`.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function
 */
export function initAll(root = document) {
  const cleanups = [initAccordion(root), initSegmentedTabs(root), initCarousel(root)];
  return () => cleanups.forEach((fn) => fn());
}
