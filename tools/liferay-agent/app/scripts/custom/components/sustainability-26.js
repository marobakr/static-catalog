(function () {
  function initAll() {

    // Pillars drawer behavior
    (function () {
      const sections = document.querySelectorAll('.pillars-section');
      if (!sections.length) return;

      sections.forEach(section => {
        const pillars = section.querySelectorAll('.pillar-containerV');
        if (!pillars.length) return;

        pillars.forEach(pillar => {
          pillar.addEventListener('click', togglePillar);
          pillar.addEventListener('keypress', function (e) {
            if (e.key === 'Enter' || e.key === ' ') togglePillar.call(pillar, e);
          });
        });

        section.querySelectorAll('.pillar-text-containerV').forEach(pt => {
          if (!pt.querySelector('.pillar-inner')) {
            const inner = document.createElement('div');
            inner.className = 'pillar-inner';
            while (pt.firstChild) {
              inner.appendChild(pt.firstChild);
            }
            pt.appendChild(inner);
          }
          if (!pt.classList.contains('open')) pt.classList.add('collapsed');
        });

        function togglePillar() {
          const targetId = this.getAttribute('data-target');
          if (!targetId) return;

          const target = section.querySelector(`#${targetId}`);
          if (!target) return;

          const inner = target.querySelector('.pillar-inner');
          if (!inner) return;

          const isOpen = target.classList.contains('open');
          const currentlyOpen = section.querySelector('.pillar-text-containerV.open');

          function openTarget(tgt, triggerElem) {
            tgt.classList.remove('collapsed');
            tgt.classList.add('open');
            if (triggerElem) triggerElem.setAttribute('aria-expanded', 'true');
          }

          function closeTarget(tgt) {
            return new Promise(resolve => {
              const onTransition = function (ev) {
                if (ev.propertyName === 'width' || ev.propertyName === 'max-height') {
                  tgt.removeEventListener('transitionend', onTransition);
                  resolve();
                }
              };
              tgt.addEventListener('transitionend', onTransition);
              tgt.classList.remove('open');
              tgt.classList.add('collapsed');
              const trigger = section.querySelector(`[data-target="${tgt.id}"]`);
              if (trigger) trigger.setAttribute('aria-expanded', 'false');
              setTimeout(() => {
                tgt.removeEventListener('transitionend', onTransition);
                resolve();
              }, 520);
            });
          }

          if (isOpen) return;

          if (currentlyOpen && currentlyOpen !== target) {
            closeTarget(currentlyOpen).then(() => openTarget(target, this));
            return;
          }

          openTarget(target, this);
        }
      });
    })();

    // Pillar card navigation
    (function () {
      const arrows = document.querySelectorAll('#sustainability-pillars .sustainability-pillar-arrow');
      if (!arrows.length) return;

      arrows.forEach(arrow => {
        arrow.addEventListener('click', function (e) {
          const href = this.getAttribute('href');
          if (!href || !href.startsWith('#')) return;

          const targetId = href.slice(1);
          const target = document.getElementById(targetId);
          if (!target) return;

          const pillarSection = target.closest('.pillars-section');
          if (!pillarSection) return;

          const trigger = Array.from(pillarSection.querySelectorAll('[data-target]'))
            .find(item => item.getAttribute('data-target') === targetId);
          if (!trigger) return;

          e.preventDefault();
          trigger.click();
        });
      });
    })();

    // Stats glossy toggle behavior
    (function () {
      const sections = document.querySelectorAll('.stats-video-section');
      if (!sections.length) return;

      sections.forEach(section => {
        const toggle = section.querySelector('.glossy-toggle');
        if (!toggle) return;

        const buttons = Array.from(toggle.querySelectorAll('.glossy-btn'));
        const indicator = toggle.querySelector('.glossy-indicator');
        const panels = Array.from(section.querySelectorAll('.stats-grid'));

      function setActive(index) {
        buttons.forEach((b, i) => {
          b.classList.toggle('active', i === index);
          b.setAttribute('aria-selected', i === index ? 'true' : 'false');
        });
        panels.forEach((p, i) => p.classList.toggle('active', i === index));
        updateIndicator(index);
      }

      function updateIndicator(index, animate = true) {
        const button = buttons[index];
        if (!button) return;
        const rect = button.getBoundingClientRect();
        const parentRect = toggle.getBoundingClientRect();
        const offset = rect.left - parentRect.left + 6;
        indicator.style.width = (rect.width - 8) + 'px';
        indicator.style.transition = animate
          ? 'transform 300ms cubic-bezier(.2,.9,.2,1), width 300ms ease'
          : 'none';
        indicator.style.transform = `translateX(${offset}px)`;
      }

        buttons.forEach((btn, idx) => {
          btn.addEventListener('click', () => setActive(idx));
        });

        const activeIndex = buttons.findIndex(b => b.classList.contains('active'));
        setActive(activeIndex === -1 ? 0 : activeIndex);

        window.addEventListener('resize', () => {
          const idx = buttons.findIndex(b => b.classList.contains('active'));
          updateIndicator(idx === -1 ? 0 : idx, false);
        });
      });
    })();

    // Framework items toggle
    (function () {
      const sections = document.querySelectorAll('.frameworks-section');
      if (!sections.length) return;

      sections.forEach(section => {
        const container = section.querySelector('.framework-list');
        if (!container) return;
        const items = Array.from(container.querySelectorAll('.framework-item'));

      function setActive(index) {
        items.forEach((it, i) => {
          const btn = it.querySelector('.arrow-circle');
          const useEl = it.querySelector('svg use');
          if (i === index) {
            it.classList.add('active');
            if (btn) { btn.classList.remove('bg-white'); btn.classList.add('bg-red'); btn.setAttribute('aria-expanded', 'true'); }
            if (useEl) useEl.setAttribute('xlink:href', '#whit-up-arrow');
          } else {
            it.classList.remove('active');
            if (btn) { btn.classList.remove('bg-red'); btn.classList.add('bg-white'); btn.setAttribute('aria-expanded', 'false'); }
            if (useEl) useEl.setAttribute('xlink:href', '#gray-down-arrow');
          }
        });
      }

        items.forEach((it, idx) => {
          const header = it.querySelector('.framework-header');
          if (header) header.addEventListener('click', () => setActive(idx));
        });

        const initIndex = items.findIndex(i => i.classList.contains('active'));
        setActive(initIndex === -1 ? 0 : initIndex);
      });
    })();

  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initAll);
  } else {
    initAll();
  }
})();