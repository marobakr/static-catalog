(function() {
	// packages/components/src/components/accordion/accordion.js
	var INITIALIZED$4 = "vfAccordionInit";
	/**
	* Enhances every `.vf-accordion__item` or `[data-vf-accordion-item]` inside `root` (or `root` itself):
	* clicking the trigger toggles `aria-expanded` and the panel's `hidden` attribute.
	* Safe to call multiple times; already-initialized items are skipped.
	* @param {ParentNode} [root=document]
	* @returns {() => void} cleanup function that removes the listeners
	*/
	function initAccordion(root = document) {
		const cleanups = [];
		const itemSelector = ".vf-accordion__item, [data-vf-accordion-item]";
		(root instanceof Element && root.matches(itemSelector) ? [root] : root.querySelectorAll(itemSelector)).forEach((item) => {
			if (item.dataset[INITIALIZED$4]) return;
			item.dataset[INITIALIZED$4] = "true";
			const trigger = item.querySelector(".vf-accordion__trigger, [data-vf-accordion-trigger]");
			if (!trigger) return;
			const onClick = () => {
				const expanded = trigger.getAttribute("aria-expanded") === "true";
				trigger.setAttribute("aria-expanded", String(!expanded));
				const panelId = trigger.getAttribute("aria-controls");
				const panel = panelId && item.querySelector(`#${CSS.escape(panelId)}`);
				if (panel) panel.hidden = expanded;
			};
			trigger.addEventListener("click", onClick);
			cleanups.push(() => {
				trigger.removeEventListener("click", onClick);
				delete item.dataset[INITIALIZED$4];
			});
		});
		return () => cleanups.forEach((fn) => fn());
	}
	// packages/components/src/components/carousel/carousel.js
	var INITIALIZED$3 = "vfCarouselInit";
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
	function initCarousel(root = document) {
		const cleanups = [];
		(root instanceof Element && root.matches(".vf-carousel") ? [root] : root.querySelectorAll(".vf-carousel")).forEach((carousel) => {
			if (carousel.dataset[INITIALIZED$3]) return;
			carousel.dataset[INITIALIZED$3] = "true";
			const track = carousel.querySelector(".vf-carousel__track");
			const isCentered = Boolean(track?.classList.contains("vf-carousel__track--centered"));
			const slides = [...carousel.querySelectorAll(".vf-carousel__slide")];
			const indicators = [...carousel.querySelectorAll(".vf-carousel__indicator")];
			const count = carousel.querySelector(".vf-carousel__count");
			const prev = carousel.querySelector(".vf-carousel__arrow--prev");
			const next = carousel.querySelector(".vf-carousel__arrow--next");
			const isClamped = Boolean(count) || !indicators.length;
			let index = track ? 0 : Math.max(0, slides.findIndex((slide) => !slide.hidden));
			const trackMetrics = () => {
				const items = [...track.children];
				const viewport = track.parentElement.clientWidth;
				const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
				const step = (items[0]?.offsetWidth || 0) + gap;
				const maxOffset = Math.max(0, items.length * step - gap - viewport);
				return {
					step,
					maxOffset,
					total: step ? Math.ceil(maxOffset / step - .01) + 1 : 1
				};
			};
			const total = () => {
				if (isCentered) return track.children.length;
				return track ? trackMetrics().total : slides.length;
			};
			const renderCentered = (length) => {
				[...track.children].forEach((item, i) => {
					let offset = (i - index + length) % length;
					if (offset > length / 2) offset -= length;
					const previous = Number(item.style.getPropertyValue("--_offset") || 0);
					if (Math.abs(offset - previous) > length / 2) {
						item.setAttribute("data-wrapping", "");
						requestAnimationFrame(() => requestAnimationFrame(() => item.removeAttribute("data-wrapping")));
					}
					item.style.setProperty("--_offset", offset);
					item.toggleAttribute("data-active", offset === 0);
				});
			};
			const render = () => {
				const length = total();
				index = Math.min(index, length - 1);
				if (isCentered) renderCentered(length);
				else if (track) {
					const { step, maxOffset } = trackMetrics();
					track.style.transform = `translateX(${-Math.min(index * step, maxOffset)}px)`;
				} else slides.forEach((slide, i) => slide.hidden = i !== index);
				indicators.forEach((dot, i) => {
					dot.setAttribute("aria-current", String(i === index));
					dot.hidden = i >= length;
				});
				if (count) count.textContent = `${index + 1}/${length}`;
				if (isClamped) {
					if (prev) prev.disabled = index === 0;
					if (next) next.disabled = index >= length - 1;
				}
			};
			const show = (target, direction = target < index ? "prev" : "next") => {
				const length = total();
				carousel.dataset.direction = direction;
				index = isClamped ? Math.min(Math.max(target, 0), length - 1) : (target + length) % length;
				render();
				carousel.dispatchEvent(new CustomEvent("vf-carousel-change", {
					bubbles: true,
					detail: { index }
				}));
			};
			const onClick = (event) => {
				if (event.target.closest(".vf-carousel__arrow--prev")) show(index - 1, "prev");
				else if (event.target.closest(".vf-carousel__arrow--next")) show(index + 1, "next");
				else {
					const dot = event.target.closest(".vf-carousel__indicator");
					if (dot) show(indicators.indexOf(dot));
				}
			};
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
			carousel.addEventListener("click", onClick);
			carousel.addEventListener("focusin", onFocus);
			cleanups.push(() => {
				observer?.disconnect();
				carousel.removeEventListener("click", onClick);
				carousel.removeEventListener("focusin", onFocus);
				delete carousel.dataset[INITIALIZED$3];
			});
		});
		return () => cleanups.forEach((fn) => fn());
	}
	// packages/components/src/components/mega-menu/mega-menu.js
	var INITIALIZED$2 = "vfMegaMenuInit";
	/**
	* Enhances every `.vf-mega-menu` inside `root` (or `root` itself).
	* Selecting a `.vf-mega-menu__primary` item with `aria-controls` shows the matching `.vf-mega-menu__secondary` panel.
	* Safe to call multiple times; already-initialized menus are skipped.
	* @param {ParentNode} [root=document]
	* @returns {() => void} cleanup function that removes the listeners
	*/
	function initMegaMenu(root = document) {
		const cleanups = [];
		(root instanceof Element && root.matches(".vf-mega-menu") ? [root] : root.querySelectorAll(".vf-mega-menu")).forEach((menu) => {
			if (menu.dataset[INITIALIZED$2]) return;
			menu.dataset[INITIALIZED$2] = "true";
			const tabs = [...menu.querySelectorAll(".vf-mega-menu__primary [aria-controls]")];
			const panels = [...menu.querySelectorAll(".vf-mega-menu__secondary")];
			const select = (tab) => {
				const target = tab.getAttribute("aria-controls");
				tabs.forEach((item) => item.setAttribute("aria-expanded", String(item === tab)));
				panels.forEach((panel) => panel.hidden = panel.id !== target);
			};
			const onSelect = (event) => {
				const tab = event.target.closest(".vf-mega-menu__primary [aria-controls]");
				if (tab && tab.getAttribute("aria-expanded") !== "true") select(tab);
			};
			menu.addEventListener("click", onSelect);
			menu.addEventListener("mouseover", onSelect);
			cleanups.push(() => {
				menu.removeEventListener("click", onSelect);
				menu.removeEventListener("mouseover", onSelect);
				delete menu.dataset[INITIALIZED$2];
			});
		});
		return () => cleanups.forEach((fn) => fn());
	}
	// packages/components/src/components/segmented-tabs/segmented-tabs.js
	var INITIALIZED$1 = "vfSegmentedTabsInit";
	/**
	* Enhances every `.vf-segmented-tabs` or `[data-vf-segmented-tabs]` inside `root` (or `root` itself):
	* click / Arrow / Home / End select a tab (roving tabindex) and dispatch a
	* bubbling `vf-tabs-change` event with `detail: { index, tab }`.
	* Safe to call multiple times; already-initialized controls are skipped.
	* @param {ParentNode} [root=document]
	* @returns {() => void} cleanup function that removes the listeners
	*/
	function initSegmentedTabs(root = document) {
		const cleanups = [];
		(root instanceof Element && root.matches(".vf-segmented-tabs, [data-vf-segmented-tabs]") ? [root] : root.querySelectorAll(".vf-segmented-tabs, [data-vf-segmented-tabs]")).forEach((control) => {
			if (control.dataset[INITIALIZED$1]) return;
			control.dataset[INITIALIZED$1] = "true";
			const tabs = () => [...control.querySelectorAll(".vf-segmented-tabs__tab, [data-vf-segmented-tab]")];
			const select = (tab, focus = false) => {
				const all = tabs();
				all.forEach((t) => {
					const on = t === tab;
					t.setAttribute("aria-selected", String(on));
					t.tabIndex = on ? 0 : -1;
				});
				if (focus) tab.focus();
				control.dispatchEvent(new CustomEvent("vf-tabs-change", {
					bubbles: true,
					detail: {
						index: all.indexOf(tab),
						tab
					}
				}));
			};
			const onClick = (event) => {
				const tab = event.target.closest(".vf-segmented-tabs__tab, [data-vf-segmented-tab]");
				if (tab && tab.getAttribute("aria-selected") !== "true") select(tab);
			};
			const onKeydown = (event) => {
				const tab = event.target.closest(".vf-segmented-tabs__tab, [data-vf-segmented-tab]");
				if (!tab) return;
				const all = tabs();
				const i = all.indexOf(tab);
				const next = {
					ArrowRight: all[(i + 1) % all.length],
					ArrowLeft: all[(i - 1 + all.length) % all.length],
					Home: all[0],
					End: all[all.length - 1]
				}[event.key];
				if (!next) return;
				event.preventDefault();
				select(next, true);
			};
			tabs().forEach((t) => t.tabIndex = t.getAttribute("aria-selected") === "true" ? 0 : -1);
			control.addEventListener("click", onClick);
			control.addEventListener("keydown", onKeydown);
			cleanups.push(() => {
				control.removeEventListener("click", onClick);
				control.removeEventListener("keydown", onKeydown);
				delete control.dataset[INITIALIZED$1];
			});
		});
		return () => cleanups.forEach((fn) => fn());
	}
	// packages/components/src/components/top-navigation/top-navigation.js
	var INITIALIZED = "vfTopNavigationInit";
	/**
	* Enhances every `.vf-top-navigation` or `[data-vf-top-navigation]` inside `root` (or `root` itself).
	* Each menu trigger toggles its `.vf-mega-menu`; Escape or a click outside closes it.
	* Safe to call multiple times; already-initialized navigations are skipped.
	* @param {ParentNode} [root=document]
	* @returns {() => void} cleanup function that removes the listeners
	*/
	function initTopNavigation(root = document) {
		const cleanups = [];
		const navSelector = ".vf-top-navigation, [data-vf-top-navigation]";
		(root instanceof Element && root.matches(navSelector) ? [root] : root.querySelectorAll(navSelector)).forEach((navigation) => {
			if (navigation.dataset[INITIALIZED]) return;
			navigation.dataset[INITIALIZED] = "true";
			const triggers = [...navigation.querySelectorAll(".vf-top-navigation__link[aria-controls], [data-vf-top-navigation-link][aria-controls]")];
			const menus = [...navigation.querySelectorAll(":scope > .vf-mega-menu")];
			const doc = navigation.ownerDocument;
			const open = (trigger) => {
				const target = trigger?.getAttribute("aria-controls");
				triggers.forEach((item) => item.setAttribute("aria-expanded", String(item === trigger)));
				menus.forEach((menu) => menu.hidden = menu.id !== target);
			};
			const current = () => triggers.find((item) => item.getAttribute("aria-expanded") === "true");
			const onClick = (event) => {
				const trigger = event.target.closest(".vf-top-navigation__link[aria-controls], [data-vf-top-navigation-link][aria-controls]");
				if (trigger) open(trigger === current() ? null : trigger);
			};
			const onKeydown = (event) => {
				const trigger = current();
				if (event.key !== "Escape" || !trigger) return;
				open(null);
				trigger.focus();
			};
			const onOutside = (event) => {
				if (!navigation.isConnected) return doc.removeEventListener("click", onOutside);
				if (!navigation.contains(event.target)) open(null);
			};
			open(current() ?? null);
			navigation.addEventListener("click", onClick);
			navigation.addEventListener("keydown", onKeydown);
			doc.addEventListener("click", onOutside);
			cleanups.push(() => {
				navigation.removeEventListener("click", onClick);
				navigation.removeEventListener("keydown", onKeydown);
				doc.removeEventListener("click", onOutside);
				delete navigation.dataset[INITIALIZED];
			});
		});
		return () => cleanups.forEach((fn) => fn());
	}
	// packages/components/src/index.js
	/**
	* Initializes every interactive component inside `root`.
	* @param {ParentNode} [root=document]
	* @returns {() => void} cleanup function
	*/
	function initAll(root = document) {
		const cleanups = [
			initAccordion(root),
			initSegmentedTabs(root),
			initCarousel(root),
			initMegaMenu(root),
			initTopNavigation(root)
		];
		return () => cleanups.forEach((fn) => fn());
	}
	// packages/components/src/theme/liferay-theme.js
	/**
	* Liferay global theme JS source.
	* Compile with: npm run theme:js
	* Output: packages/liferay/theme/theme.js  (upload this file as the Liferay theme JS)
	*
	* Initializes every interactive catalog component on the page:
	* accordion, carousel, segmented-tabs, mega-menu, top-navigation.
	*/
	function boot(root = document) {
		initAll(root);
	}
	function start() {
		boot(document);
		if (window.Liferay?.on) {
			window.Liferay.on("allPortletsReady", () => boot(document));
			window.Liferay.on("endNavigate", () => boot(document));
		}
	}
	if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
	else start();
	window.VFTheme = {
		initAll,
		boot
	};
})();
