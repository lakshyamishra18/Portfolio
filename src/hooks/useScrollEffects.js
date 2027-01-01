import { useEffect, useRef } from 'react';
import {
  computeScrollProgress,
  resolveActiveSectionId,
  resolveDeviceTier,
} from '../utils/scrollMath.js';
import { measureLayout } from './scroll/measureLayout.js';
import { resetCardMotion, updateMobileFocus, updateSections } from './scroll/sectionEffects.js';
import { updateProgress } from './scroll/updateProgress.js';

function updateNavigation(nav, activeId) {
  const currentId = activeId === 'approach' ? 'about' : activeId;
  if (!nav) return;
  nav.querySelectorAll('a[data-nav-id]').forEach((link) => {
    const active = link.dataset.navId === currentId;
    link.classList.toggle('is-active', active);
    if (active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });

  const pill = nav.querySelector('.navigation-pill');
  const selected = nav.querySelector('a.is-active');
  pill.hidden = !selected;
  if (!selected) return;
  pill.style.height = selected.offsetHeight + 'px';
  const position = 'translate3d(' + selected.offsetLeft + 'px, ' + selected.offsetTop + 'px, 0)';
  pill.style.transform = position + ' scaleX(' + selected.offsetWidth / 100 + ')';
}

function moveHero(copy, portrait, scrollY, height) {
  const progress = Math.min(1, Math.max(0, scrollY / Math.max(height * 0.9, 520)));
  if (copy) copy.style.transform = 'translate3d(0, ' + (-progress * 18).toFixed(1) + 'px, 0)';
  if (portrait) {
    const offset = (-progress * 28).toFixed(1);
    const scale = (1 - progress * 0.03).toFixed(4);
    portrait.style.transform = 'translate3d(0, ' + offset + 'px, 0) scale(' + scale + ')';
  }
}

export function useScrollEffects() {
  const headerRef = useRef(null);
  const navRef = useRef(null);
  const heroCopyRef = useRef(null);
  const heroParallaxRef = useRef(null);
  const progressBarRef = useRef(null);
  const ringCircleRef = useRef(null);
  const ringPctRef = useRef(null);
  const ringBtnRef = useRef(null);
  const isRingScrolledRef = useRef(false);

  useEffect(() => {
    const root = document.documentElement;
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)');
    const progressRefs = {
      progressBarRef,
      ringCircleRef,
      ringPctRef,
      ringBtnRef,
      isRingScrolledRef,
    };
    let layout;
    let needsMeasurement = true;
    let frameId = 0;
    let hashTimer;
    let lastSection;
    let wasDesktop;
    let wasOffscreen;

    // Measure only after layout changes. A normal scroll frame uses cached positions.
    function update() {
      frameId = 0;
      if (needsMeasurement) {
        layout = measureLayout();
        needsMeasurement = false;
      }

      const { width, height, scrollHeight, clientHeight } = layout;
      const scrollY = window.scrollY;
      const desktop = resolveDeviceTier(width, coarsePointer.matches) === 'desktop';
      const animate = desktop && !reducedMotion.matches;
      const sections = layout.sections.map((section) => ({
        ...section,
        top: section.top - scrollY,
      }));
      const about = sections.find((section) => section.id === 'about');
      const offscreen = about ? about.top <= 40 : scrollY > height;

      if (animate !== wasDesktop && !animate) {
        if (heroCopyRef.current) heroCopyRef.current.style.transform = 'none';
        if (heroParallaxRef.current) heroParallaxRef.current.style.transform = 'none';
        resetCardMotion(layout);
      }
      wasDesktop = animate;

      if (offscreen !== wasOffscreen) {
        if (offscreen) root.dataset.heroOffscreen = 'true';
        else delete root.dataset.heroOffscreen;
        wasOffscreen = offscreen;
      }
      if (animate && !offscreen)
        moveHero(heroCopyRef.current, heroParallaxRef.current, scrollY, height);

      const header = headerRef.current;
      const scrolled = String(scrollY > 20);
      if (header && header.dataset.scrolled !== scrolled) header.dataset.scrolled = scrolled;

      const activeId = resolveActiveSectionId(
        sections,
        height,
        scrollY,
        Math.max(0, scrollHeight - clientHeight),
      );
      if (activeId !== lastSection) {
        updateNavigation(navRef.current, activeId);
        lastSection = activeId;
      }

      updateSections(layout, sections, scrollY, animate, reducedMotion.matches);
      updateMobileFocus(layout.mobileCards, scrollY, height, !desktop && !reducedMotion.matches);
      updateProgress(computeScrollProgress(scrollY, scrollHeight, clientHeight), progressRefs);
    }

    function scheduleUpdate() {
      if (!frameId) frameId = requestAnimationFrame(update);
    }

    function onResize() {
      needsMeasurement = true;
      scheduleUpdate();
    }

    function onHashChange() {
      scheduleUpdate();
      clearTimeout(hashTimer);
      hashTimer = setTimeout(scheduleUpdate, 180);
    }

    const main = document.getElementById('main');
    const observer =
      main && typeof ResizeObserver !== 'undefined' ? new ResizeObserver(onResize) : null;
    observer?.observe(main);
    update();

    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    const navigation = navRef.current;
    const navObserver = navigation && typeof ResizeObserver !== 'undefined'
      ? new ResizeObserver(() => updateNavigation(navigation, lastSection))
      : null;
    navObserver?.observe(navigation);
    window.addEventListener('resize', onResize);
    window.addEventListener('hashchange', onHashChange);
    reducedMotion.addEventListener('change', onResize);
    coarsePointer.addEventListener('change', onResize);

    return () => {
      observer?.disconnect();
      navObserver?.disconnect();
      cancelAnimationFrame(frameId);
      clearTimeout(hashTimer);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', onHashChange);
      reducedMotion.removeEventListener('change', onResize);
      coarsePointer.removeEventListener('change', onResize);
      delete root.dataset.heroOffscreen;
    };
  }, []);

  return {
    headerRef,
    navRef,
    heroCopyRef,
    heroParallaxRef,
    progressBarRef,
    ringRefs: { ringCircleRef, ringPctRef, ringBtnRef, isRingScrolledRef },
  };
}
