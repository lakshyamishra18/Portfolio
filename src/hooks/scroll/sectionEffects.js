import {
  compute3DScrollStage,
  computeMobileCenterFocus,
  computePipelineStepEnergy,
  computeScrollParallax,
  computeSectionRevealProgress,
  computeViewportFocus,
} from '../../utils/scrollMath.js';

function isVisible(top, height, viewportHeight) {
  // Start the effect just before the element enters the viewport.
  return top + height > -140 && top < viewportHeight + 140;
}

function moveCard(card, offset, brightness) {
  card.style.setProperty('--s-ty', offset.toFixed(1) + 'px');
  if (brightness !== undefined) card.style.setProperty('--card-beam', brightness.toFixed(3));
}

export function resetCardMotion(layout) {
  const { facts, steps, skills, roadmap, projects, contact, footer, nodes } = layout;
  for (const { element } of [
    ...facts,
    ...steps,
    ...skills,
    ...roadmap,
    ...projects,
    ...contact,
    ...footer,
  ]) {
    moveCard(element, 0, 1);
  }
  nodes.forEach((node) => {
    node.style.transform = 'scale(1)';
  });
}

export function updateMobileFocus(cards, scrollY, height, enabled) {
  for (const card of cards) {
    const top = card.top - scrollY;
    const visible = top + card.height > 0 && top < height;
    const focused =
      enabled && visible && computeMobileCenterFocus(top, card.height, height) >= 0.56;
    if (focused) {
      if (card.element.dataset.mobileFocus !== 'true') card.element.dataset.mobileFocus = 'true';
    } else if (card.element.dataset.mobileFocus) {
      delete card.element.dataset.mobileFocus;
    }
  }
}

export function updateSections(layout, sections, scrollY, desktopMotion, reducedMotion) {
  const height = layout.height;

  function reveal(top, start, end) {
    if (reducedMotion) return 1;
    const progress = computeSectionRevealProgress(top, height, start, end);
    return progress * progress * (3 - 2 * progress);
  }

  function moveCards(cards, distance, brightness) {
    if (!desktopMotion) return;
    cards.forEach((card, index) => {
      const top = card.top - scrollY;
      const focus = computeViewportFocus(top, card.height, height);
      moveCard(card.element, computeScrollParallax(focus, distance(index)), brightness);
    });
  }

  for (const { id, top, height: sectionHeight, rail } of sections) {
    if (!isVisible(top, sectionHeight, height)) continue;
    if (rail) {
      const progress = reveal(top, 0.98, 0.52);
      rail.style.transform = 'scaleX(' + (0.2 + progress * 0.8).toFixed(3) + ')';
    }

    if (id === 'about') {
      if (layout.storyLine) {
        const progress = reveal(top, 0.9, 0.16);
        layout.storyLine.style.transform = 'scaleY(' + (0.18 + progress * 0.82).toFixed(3) + ')';
      }
      moveCards(layout.facts, (index) => (index % 2 === 0 ? 5 : 10));
    }

    if (id === 'approach') {
      const progress = reveal(top, 0.9, 0.24);
      if (layout.pipeline) {
        layout.pipeline.style.transform =
          'translateY(-50%) scaleX(' + (0.08 + progress * 0.92).toFixed(3) + ')';
      }
      if (desktopMotion) {
        layout.nodes.forEach((node, index) => {
          const energy = computePipelineStepEnergy(progress, index, layout.nodes.length);
          node.style.transform = 'scale(' + (0.88 + energy * 0.24).toFixed(3) + ')';
        });
      }
      moveCards(layout.steps, (index) => (index === 1 ? 9 : 4));
    }

    if (id === 'skills') {
      const progress = reveal(top, 0.98, 0.42);
      layout.meters.forEach((meter) => {
        const target = Number(meter.dataset.meterTarget || '0.8');
        const scale = 0.12 + (target - 0.12) * progress;
        meter.style.transform = 'scaleX(' + scale.toFixed(3) + ')';
      });
      moveCards(layout.skills, (index) => (index === 1 ? 10 : 4), progress);
    }

    if (desktopMotion && id === 'roadmap') {
      layout.roadmap.forEach((card, index) => {
        const cardTop = card.top - scrollY;
        const focus = computeViewportFocus(cardTop, card.height, height);
        const brightness = reveal(cardTop, 0.95, 0.44);
        moveCard(card.element, computeScrollParallax(focus, index < 2 ? 5 : 10), brightness);
      });
    }

    if (desktopMotion && id === 'projects') {
      for (const card of layout.projects) {
        const focus = computeViewportFocus(card.top - scrollY, card.height, height);
        const stage = compute3DScrollStage(focus, { maxTranslateY: 10 });
        moveCard(card.element, stage.translateY);
      }
    }
  }

  if (!desktopMotion) return;
  for (const card of [...layout.contact, ...layout.footer]) {
    const top = card.top - scrollY;
    if (!isVisible(top, card.height, height)) continue;
    const focus = computeViewportFocus(top, card.height, height);
    const brightness = card.element.matches('.contact-form') ? reveal(top, 0.95, 0.42) : undefined;
    moveCard(card.element, computeScrollParallax(focus, 8), brightness);
  }
}
