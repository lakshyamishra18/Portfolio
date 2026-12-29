import type React from 'react';
import { useEffect } from 'react';
import {
  compute3DScrollStage,
  computeMobileCenterFocus,
  computePipelineStepEnergy,
  computeScrollParallax,
  computeScrollProgress,
  computeSectionRevealProgress,
  computeViewportFocus,
  resolveActiveSectionId,
  resolveDeviceTier,
} from '../utils/scrollMath';

interface ScrollChoreographyRefs {
  headerRef: React.RefObject<HTMLElement | null>;
  navRef: React.RefObject<HTMLElement | null>;
  progressBarRef: React.RefObject<HTMLDivElement | null>;
  ringCircleRef: React.RefObject<SVGCircleElement | null>;
  ringPctRef: React.RefObject<HTMLSpanElement | null>;
  ringBtnRef: React.RefObject<HTMLButtonElement | null>;
  isRingScrolledRef: React.MutableRefObject<boolean>;
  heroCopyRef: React.RefObject<HTMLDivElement | null>;
  heroParallaxRef: React.RefObject<HTMLDivElement | null>;
}

interface CachedBox {
  docTop: number;
  height: number;
}

/**
 * Zero-Reflow, Zero-Re-Render Scroll Choreography Engine:
 * - Caches all document-space geometry ONCE on mount / resize / ResizeObserver.
 * - Executes ZERO `getBoundingClientRect()` or `scrollHeight` DOM layout reads during scroll!
 * - Pure arithmetic (`docTop - scrollY`) + viewport-culled GPU transform writes = instant 120fps scrolling.
 */
export function useScrollChoreography({
  headerRef,
  navRef,
  progressBarRef,
  ringCircleRef,
  ringPctRef,
  ringBtnRef,
  isRingScrolledRef,
  heroCopyRef,
  heroParallaxRef,
}: ScrollChoreographyRefs) {
  useEffect(() => {
    const sectionIds = ['about', 'approach', 'skills', 'roadmap', 'projects', 'connect'];
    const circumference = 2 * Math.PI * 18;
    const reducedMql = window.matchMedia('(prefers-reduced-motion: reduce)');
    const coarseMql = window.matchMedia('(hover: none), (pointer: coarse)');
    let prefersReduced = reducedMql.matches;
    let isCoarse = coarseMql.matches;
    let scrollQueued = false;
    let measureQueued = false;

    let lastNavScrolled: boolean | null = null;
    let lastRingScrolled: boolean | null = null;
    let lastHeroOffscreen: boolean | null = null;
    let lastHighlightNav = '__init__';
    let lastPct = -1;
    let lastDesktopMotion: boolean | null = null;

    const docEl = document.documentElement;
    const mainEl = document.getElementById('main');

    const sectionHandles = sectionIds
      .map((id) => {
        const el = document.getElementById(id);
        if (!el) return null;
        return {
          id,
          el,
          railFill: el.querySelector<HTMLElement>('.section-scroll-rail-fill'),
          box: { docTop: 0, height: 0 } as CachedBox,
        };
      })
      .filter(
        (
          item
        ): item is {
          id: string;
          el: HTMLElement;
          railFill: HTMLElement | null;
          box: CachedBox;
        } => item !== null
      );

    const sectionById = new Map(sectionHandles.map((s) => [s.id, s]));

    const navLinkMap = new Map<string, HTMLAnchorElement>();
    navRef.current
      ?.querySelectorAll<HTMLAnchorElement>('a[data-nav-id]')
      .forEach((link) => {
        const navId = link.dataset.navId;
        if (navId) navLinkMap.set(navId, link);
      });

    const aboutEl = document.getElementById('about');
    const storySpine = aboutEl?.querySelector<HTMLElement>('.about-story-spine-fill') ?? null;
    const factCards = aboutEl
      ? Array.from(aboutEl.querySelectorAll<HTMLElement>('.student-facts > div'))
      : [];
    const approachEl = document.getElementById('approach');
    const pipelineFill =
      approachEl?.querySelector<HTMLElement>('.approach-pipeline-fill') ?? null;
    const pipelineNodes = approachEl
      ? Array.from(approachEl.querySelectorAll<HTMLElement>('.approach-pipeline-node'))
      : [];
    const learningSteps = approachEl
      ? Array.from(approachEl.querySelectorAll<HTMLElement>('.learning-step'))
      : [];
    const skillsEl = document.getElementById('skills');
    const skillFills = skillsEl
      ? Array.from(
          skillsEl.querySelectorAll<HTMLElement>('.skill-meter-fill[data-meter-target]')
        )
      : [];
    const skillCards = skillsEl
      ? Array.from(skillsEl.querySelectorAll<HTMLElement>('.skill-card'))
      : [];
    const roadmapEl = document.getElementById('roadmap');
    const roadmapCards = roadmapEl
      ? Array.from(roadmapEl.querySelectorAll<HTMLElement>('.roadmap-card'))
      : [];
    const projectsEl = document.getElementById('projects');
    const projectCards = projectsEl
      ? Array.from(projectsEl.querySelectorAll<HTMLElement>('.project-card'))
      : [];
    const connectEl = document.getElementById('connect');
    const contactFormEl = connectEl?.querySelector<HTMLElement>('.contact-form') ?? null;
    const footerCallout = document.querySelector<HTMLElement>('.footer-callout');
    const mobileFocusTargets = Array.from(
      document.querySelectorAll<HTMLElement>(
        '.student-facts > div, .skill-card, .project-card, .contact-form, .footer-callout'
      )
    );

    // Cached geometry state (updated ONLY on mount/resize/ResizeObserver — NEVER during scroll!)
    let cachedVw = window.innerWidth;
    let cachedVh = window.innerHeight;
    let cachedScrollHeight = docEl.scrollHeight;
    let cachedClientHeight = docEl.clientHeight;
    let factBoxes: CachedBox[] = [];
    let stepBoxes: CachedBox[] = [];
    let skillBoxes: CachedBox[] = [];
    let roadmapBoxes: CachedBox[] = [];
    let projectBoxes: CachedBox[] = [];
    let formBox: CachedBox | null = null;
    let footerBox: CachedBox | null = null;
    let mobileBoxes: CachedBox[] = [];

    const readBox = (el: HTMLElement, y: number): CachedBox => {
      const r = el.getBoundingClientRect();
      return { docTop: r.top + y, height: r.height };
    };

    const measureLayout = () => {
      measureQueued = false;
      const y = window.scrollY;
      cachedVw = window.innerWidth;
      cachedVh = window.innerHeight;
      cachedScrollHeight = docEl.scrollHeight;
      cachedClientHeight = docEl.clientHeight;

      for (const s of sectionHandles) {
        s.box = readBox(s.el, y);
      }
      factBoxes = factCards.map((el) => readBox(el, y));
      stepBoxes = learningSteps.map((el) => readBox(el, y));
      skillBoxes = skillCards.map((el) => readBox(el, y));
      roadmapBoxes = roadmapCards.map((el) => readBox(el, y));
      projectBoxes = projectCards.map((el) => readBox(el, y));
      formBox = contactFormEl ? readBox(contactFormEl, y) : null;
      footerBox = footerCallout ? readBox(footerCallout, y) : null;
      mobileBoxes = mobileFocusTargets.map((el) => readBox(el, y));
    };

    const setCardScrollY = (el: HTMLElement, ty: number, beam?: number) => {
      el.style.setProperty('--s-ty', `${ty.toFixed(1)}px`);
      if (beam !== undefined) {
        el.style.setProperty('--card-beam', beam.toFixed(3));
      }
    };

    const resetCardScrollY = (el: HTMLElement) => {
      el.style.setProperty('--s-ty', '0px');
      el.style.setProperty('--card-beam', '1');
    };

    const isNearViewport = (top: number, bottom: number, vh: number) =>
      bottom > -140 && top < vh + 140;

    const updateScrollChoreography = () => {
      scrollQueued = false;
      // ZERO DOM layout queries during scroll — pure cached math!
      const y = window.scrollY;
      const vh = cachedVh;
      const vw = cachedVw;
      const deviceTier = resolveDeviceTier(vw, isCoarse);
      const isDesktopMotion = deviceTier === 'desktop' && !prefersReduced;
      const isTouchLayout = deviceTier !== 'desktop';
      const maxScroll = Math.max(0, cachedScrollHeight - cachedClientHeight);
      const progress = computeScrollProgress(y, cachedScrollHeight, cachedClientHeight);

      if (lastDesktopMotion !== isDesktopMotion) {
        lastDesktopMotion = isDesktopMotion;
        if (!isDesktopMotion) {
          if (heroCopyRef.current) heroCopyRef.current.style.transform = 'none';
          if (heroParallaxRef.current) heroParallaxRef.current.style.transform = 'none';
          factCards.forEach(resetCardScrollY);
          learningSteps.forEach(resetCardScrollY);
          skillCards.forEach(resetCardScrollY);
          roadmapCards.forEach(resetCardScrollY);
          projectCards.forEach(resetCardScrollY);
          if (contactFormEl) resetCardScrollY(contactFormEl);
          if (footerCallout) resetCardScrollY(footerCallout);
          pipelineNodes.forEach((node) => {
            node.style.transform = 'scale(1)';
          });
        }
      }

      const nextNavScrolled = y > 20;
      if (nextNavScrolled !== lastNavScrolled) {
        lastNavScrolled = nextNavScrolled;
        if (headerRef.current) {
          headerRef.current.dataset.scrolled = String(nextNavScrolled);
        }
      }

      const aboutHandle = sectionById.get('about');
      const aboutTop = aboutHandle ? aboutHandle.box.docTop - y : vh - y;
      const heroOffscreen = aboutHandle ? aboutTop <= 40 : y > vh;
      if (heroOffscreen !== lastHeroOffscreen) {
        lastHeroOffscreen = heroOffscreen;
        if (heroOffscreen) {
          docEl.dataset.heroOffscreen = 'true';
        } else {
          delete docEl.dataset.heroOffscreen;
        }
      }

      const sectionMeasures = sectionHandles.map((s) => {
        const top = s.box.docTop - y;
        return {
          id: s.id,
          railFill: s.railFill,
          top,
          bottom: top + s.box.height,
        };
      });

      const rawActive = resolveActiveSectionId(sectionMeasures, vh, y, maxScroll);
      const nextHighlightNav = rawActive === 'approach' ? 'about' : rawActive;
      if (nextHighlightNav !== lastHighlightNav) {
        lastHighlightNav = nextHighlightNav;
        navLinkMap.forEach((link, navId) => {
          const isActive = navId === nextHighlightNav;
          link.classList.toggle('is-active', isActive);
          if (isActive) {
            link.setAttribute('aria-current', 'location');
          } else {
            link.removeAttribute('aria-current');
          }
        });
      }

      for (const item of sectionMeasures) {
        if (item.railFill && isNearViewport(item.top, item.bottom, vh)) {
          const railProgress = prefersReduced
            ? 1
            : computeSectionRevealProgress(item.top, vh, 0.96, 0.36);
          item.railFill.style.transform = `scaleX(${(0.2 + railProgress * 0.8).toFixed(3)})`;
        }
      }

      if (isDesktopMotion && !heroOffscreen) {
        const heroRatio = Math.min(1, Math.max(0, y / Math.max(vh * 0.9, 520)));
        if (heroCopyRef.current) {
          heroCopyRef.current.style.transform = `translate3d(0, ${(-heroRatio * 18).toFixed(1)}px, 0)`;
        }
        if (heroParallaxRef.current) {
          heroParallaxRef.current.style.transform = `translate3d(0, ${(-heroRatio * 28).toFixed(1)}px, 0) scale(${(1 - heroRatio * 0.03).toFixed(4)})`;
        }
      }

      if (aboutHandle) {
        const aTop = aboutHandle.box.docTop - y;
        const aBot = aTop + aboutHandle.box.height;
        if (isNearViewport(aTop, aBot, vh)) {
          if (storySpine) {
            const spineP = prefersReduced
              ? 1
              : computeSectionRevealProgress(aTop, vh, 0.9, 0.16);
            storySpine.style.transform = `scaleY(${(0.18 + spineP * 0.82).toFixed(3)})`;
          }
          if (isDesktopMotion) {
            factCards.forEach((card, idx) => {
              const box = factBoxes[idx];
              if (!box) return;
              const focus = computeViewportFocus(box.docTop - y, box.height, vh);
              setCardScrollY(card, computeScrollParallax(focus, idx % 2 === 0 ? 5 : 10));
            });
          }
        }
      }

      const approachHandle = sectionById.get('approach');
      if (approachHandle) {
        const pTop = approachHandle.box.docTop - y;
        const pBot = pTop + approachHandle.box.height;
        if (isNearViewport(pTop, pBot, vh)) {
          const pipeP = prefersReduced
            ? 1
            : computeSectionRevealProgress(pTop, vh, 0.9, 0.24);
          if (pipelineFill) {
            pipelineFill.style.transform = `translateY(-50%) scaleX(${(0.08 + pipeP * 0.92).toFixed(3)})`;
          }
          if (isDesktopMotion) {
            pipelineNodes.forEach((node, idx) => {
              const energy = computePipelineStepEnergy(pipeP, idx, pipelineNodes.length);
              node.style.transform = `scale(${(0.88 + energy * 0.24).toFixed(3)})`;
            });
            learningSteps.forEach((step, idx) => {
              const box = stepBoxes[idx];
              if (!box) return;
              const focus = computeViewportFocus(box.docTop - y, box.height, vh);
              setCardScrollY(step, computeScrollParallax(focus, idx === 1 ? 9 : 4));
            });
          }
        }
      }

      const skillsHandle = sectionById.get('skills');
      if (skillsHandle) {
        const sTop = skillsHandle.box.docTop - y;
        const sBot = sTop + skillsHandle.box.height;
        if (isNearViewport(sTop, sBot, vh)) {
          const skillP = prefersReduced
            ? 1
            : computeSectionRevealProgress(sTop, vh, 0.94, 0.34);
          skillFills.forEach((fill) => {
            const target = Number(fill.dataset.meterTarget || '0.8');
            const scale = 0.24 + (target - 0.24) * skillP;
            fill.style.transform = `scaleX(${scale.toFixed(3)})`;
          });
          if (isDesktopMotion) {
            skillCards.forEach((card, idx) => {
              const box = skillBoxes[idx];
              if (!box) return;
              const focus = computeViewportFocus(box.docTop - y, box.height, vh);
              setCardScrollY(card, computeScrollParallax(focus, idx === 1 ? 10 : 4), skillP);
            });
          }
        }
      }

      const roadmapHandle = sectionById.get('roadmap');
      if (isDesktopMotion && roadmapHandle) {
        const rTop = roadmapHandle.box.docTop - y;
        if (isNearViewport(rTop, rTop + roadmapHandle.box.height, vh)) {
          roadmapCards.forEach((card, idx) => {
            const box = roadmapBoxes[idx];
            if (!box) return;
            const cTop = box.docTop - y;
            const beamP = computeSectionRevealProgress(cTop, vh, 0.95, 0.44);
            const focus = computeViewportFocus(cTop, box.height, vh);
            setCardScrollY(card, computeScrollParallax(focus, idx < 2 ? 5 : 10), beamP);
          });
        }
      }

      const projectsHandle = sectionById.get('projects');
      if (isDesktopMotion && projectsHandle) {
        const prTop = projectsHandle.box.docTop - y;
        if (isNearViewport(prTop, prTop + projectsHandle.box.height, vh)) {
          projectCards.forEach((card, idx) => {
            const box = projectBoxes[idx];
            if (!box) return;
            const focus = computeViewportFocus(box.docTop - y, box.height, vh);
            const stage = compute3DScrollStage(focus, {
              maxRotateX: 0,
              maxRotateY: 0,
              maxTranslateX: 0,
              maxTranslateY: 10,
              minScale: 1,
            });
            setCardScrollY(card, stage.translateY);
          });
        }
      }

      if (isDesktopMotion && contactFormEl && formBox) {
        const fTop = formBox.docTop - y;
        if (isNearViewport(fTop, fTop + formBox.height, vh)) {
          const beamP = computeSectionRevealProgress(fTop, vh, 0.95, 0.42);
          const focus = computeViewportFocus(fTop, formBox.height, vh);
          setCardScrollY(contactFormEl, computeScrollParallax(focus, 8), beamP);
        }
      }

      if (isDesktopMotion && footerCallout && footerBox) {
        const ftTop = footerBox.docTop - y;
        if (isNearViewport(ftTop, ftTop + footerBox.height, vh)) {
          const focus = computeViewportFocus(ftTop, footerBox.height, vh);
          setCardScrollY(footerCallout, computeScrollParallax(focus, 8));
        }
      }

      if (isTouchLayout && !prefersReduced) {
        mobileFocusTargets.forEach((card, idx) => {
          const box = mobileBoxes[idx];
          if (!box) return;
          const cTop = box.docTop - y;
          const cBot = cTop + box.height;
          const shouldFocus =
            cBot > 0 && cTop < vh && computeMobileCenterFocus(cTop, box.height, vh) >= 0.56;
          const wasFocused = card.dataset.mobileFocus === 'true';
          if (shouldFocus !== wasFocused) {
            if (shouldFocus) {
              card.dataset.mobileFocus = 'true';
            } else {
              delete card.dataset.mobileFocus;
            }
          }
        });
      } else {
        mobileFocusTargets.forEach((card) => {
          if (card.dataset.mobileFocus) {
            delete card.dataset.mobileFocus;
          }
        });
      }

      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
      if (ringCircleRef.current) {
        ringCircleRef.current.style.strokeDashoffset = `${(circumference * (1 - progress)).toFixed(2)}`;
      }
      const nextPct = Math.round(progress * 100);
      if (nextPct !== lastPct) {
        lastPct = nextPct;
        const pctText = `${nextPct}%`;
        if (ringPctRef.current) {
          ringPctRef.current.textContent = pctText;
        }
        if (ringBtnRef.current) {
          ringBtnRef.current.title = pctText;
        }
      }

      const nextRingScrolled = progress > 0.08;
      if (nextRingScrolled !== lastRingScrolled) {
        lastRingScrolled = nextRingScrolled;
        isRingScrolledRef.current = nextRingScrolled;
        if (ringBtnRef.current) {
          ringBtnRef.current.classList.toggle('is-scrolled', nextRingScrolled);
          ringBtnRef.current.dataset.cursorLabel = nextRingScrolled ? 'Top' : 'Down';
          ringBtnRef.current.setAttribute(
            'aria-label',
            nextRingScrolled ? 'Scroll back to top' : 'Scroll to About section'
          );
        }
      }
    };

    const scheduleScrollUpdate = () => {
      if (!scrollQueued) {
        scrollQueued = true;
        requestAnimationFrame(updateScrollChoreography);
      }
    };

    const scheduleRemeasure = () => {
      if (!measureQueued) {
        measureQueued = true;
        requestAnimationFrame(() => {
          measureLayout();
          updateScrollChoreography();
        });
      }
    };

    const onResize = () => {
      prefersReduced = reducedMql.matches;
      isCoarse = coarseMql.matches;
      scheduleRemeasure();
    };

    const onHashChange = () => {
      scheduleScrollUpdate();
      window.setTimeout(scheduleScrollUpdate, 180);
    };

    let resizeObserver: ResizeObserver | null = null;
    if (mainEl && typeof ResizeObserver !== 'undefined') {
      resizeObserver = new ResizeObserver(() => {
        scheduleRemeasure();
      });
      resizeObserver.observe(mainEl);
    }

    measureLayout();
    updateScrollChoreography();

    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    window.addEventListener('hashchange', onHashChange, { passive: true });

    return () => {
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', scheduleScrollUpdate);
      window.removeEventListener('resize', onResize);
      window.removeEventListener('hashchange', onHashChange);
      delete docEl.dataset.heroOffscreen;
    };
  }, [
    headerRef,
    heroCopyRef,
    heroParallaxRef,
    isRingScrolledRef,
    navRef,
    progressBarRef,
    ringBtnRef,
    ringCircleRef,
    ringPctRef,
  ]);
}
