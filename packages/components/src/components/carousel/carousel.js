const INITIALIZED = 'vfCarouselInit';

/**
 * Enhances every `.vf-carousel` inside `root` (or `root` itself).
 * Slides: the arrows and indicators switch between `.vf-carousel__slide` elements (the others get `hidden`).
 * Track: `.vf-carousel__track` slides its children one item at a time.
 * Centered track: `.vf-carousel__track--centered` keeps the active child in the middle with its neighbours on both sides.
 * With a `.vf-carousel__count` label, or with arrows only, the carousel stops at both ends and disables the matching arrow.
 * Dispatches a bubbling `vf-carousel-change` event with `detail: { index }`.
 * Safe to call multiple times; already-initialized carousels are skipped.
 * @param {ParentNode} [root=document]
 * @returns {() => void} cleanup function that removes the listeners
 */
export function initCarousel(root = document) {
  const cleanups = [];
  const carousels =
    root instanceof Element && root.matches('.vf-carousel')
      ? [root]
      : root.querySelectorAll('.vf-carousel');

  carousels.forEach((carousel) => {
    if (carousel.dataset[INITIALIZED]) return;
    carousel.dataset[INITIALIZED] = 'true';

    const track = carousel.querySelector('.vf-carousel__track');
    const isCentered = Boolean(track?.classList.contains('vf-carousel__track--centered'));
    const slides = [...carousel.querySelectorAll('.vf-carousel__slide')];
    const indicators = [...carousel.querySelectorAll('.vf-carousel__indicator')];
    const count = carousel.querySelector('.vf-carousel__count');
    const prev = carousel.querySelector('.vf-carousel__arrow--prev');
    const next = carousel.querySelector('.vf-carousel__arrow--next');
    const isClamped = Boolean(count) || !indicators.length;
    let index = track ? 0 : Math.max(0, slides.findIndex((slide) => !slide.hidden));

    const trackMetrics = () => {
      const items = [...track.children];
      const viewport = track.parentElement.clientWidth;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const step = (items[0]?.offsetWidth || 0) + gap;
      const maxOffset = Math.max(0, items.length * step - gap - viewport);
      const total = step ? Math.ceil(maxOffset / step - 0.01) + 1 : 1;
      return { step, maxOffset, total };
    };

    const total = () => {
      if (isCentered) return track.children.length;
      return track ? trackMetrics().total : slides.length;
    };

    const renderCentered = (length) => {
      [...track.children].forEach((item, i) => {
        let offset = (i - index + length) % length;
        if (offset > length / 2) offset -= length;
        const previous = Number(item.style.getPropertyValue('--_offset') || 0);
        // A card looping to the other side jumps there instead of sliding across.
        if (Math.abs(offset - previous) > length / 2) {
          item.setAttribute('data-wrapping', '');
          requestAnimationFrame(() => requestAnimationFrame(() => item.removeAttribute('data-wrapping')));
        }
        item.style.setProperty('--_offset', offset);
        item.toggleAttribute('data-active', offset === 0);
      });
    };

    const render = () => {
      const length = total();
      index = Math.min(index, length - 1);
      if (isCentered) {
        renderCentered(length);
      } else if (track) {
        const { step, maxOffset } = trackMetrics();
        track.style.transform = `translateX(${-Math.min(index * step, maxOffset)}px)`;
      } else {
        slides.forEach((slide, i) => (slide.hidden = i !== index));
      }
      indicators.forEach((dot, i) => {
        dot.setAttribute('aria-current', String(i === index));
        dot.hidden = i >= length;
      });
      if (count) count.textContent = `${index + 1}/${length}`;
      if (isClamped) {
        if (prev) prev.disabled = index === 0;
        if (next) next.disabled = index >= length - 1;
      }
    };

    const show = (target, direction = target < index ? 'prev' : 'next') => {
      const length = total();
      carousel.dataset.direction = direction;
      index = isClamped ? Math.min(Math.max(target, 0), length - 1) : (target + length) % length;
      render();
      carousel.dispatchEvent(new CustomEvent('vf-carousel-change', { bubbles: true, detail: { index } }));
    };

    const onClick = (event) => {
      if (event.target.closest('.vf-carousel__arrow--prev')) show(index - 1, 'prev');
      else if (event.target.closest('.vf-carousel__arrow--next')) show(index + 1, 'next');
      else {
        const dot = event.target.closest('.vf-carousel__indicator');
        if (dot) show(indicators.indexOf(dot));
      }
    };

    // Keep keyboard focus on off-screen cards in view.
    const onFocus = (event) => {
      if (!track) return;
      const item = [...track.children].find((child) => child.contains(event.target));
      if (!item) return;
      const box = item.getBoundingClientRect();
      const view = track.parentElement.getBoundingClientRect();
      if (box.left < view.left || box.right > view.right) show([...track.children].indexOf(item));
    };

    const observer = track && !isCentered ? new ResizeObserver(render) : null;
    observer?.observe(track.parentElement);
    render();

    carousel.addEventListener('click', onClick);
    carousel.addEventListener('focusin', onFocus);
    cleanups.push(() => {
      observer?.disconnect();
      carousel.removeEventListener('click', onClick);
      carousel.removeEventListener('focusin', onFocus);
      delete carousel.dataset[INITIALIZED];
    });
  });

  return () => cleanups.forEach((fn) => fn());
}
