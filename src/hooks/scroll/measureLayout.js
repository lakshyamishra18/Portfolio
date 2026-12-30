const SECTION_IDS = ['about', 'approach', 'skills', 'roadmap', 'projects', 'connect'];

function measureElement(element, scrollY) {
  const { top, height } = element.getBoundingClientRect();
  return { element, top: top + scrollY, height };
}

export function measureLayout() {
  const scrollY = window.scrollY;
  const root = document.documentElement;
  const measure = (element) => measureElement(element, scrollY);
  const measureAll = (selector) => Array.from(document.querySelectorAll(selector), measure);

  const sections = SECTION_IDS.map((id) => document.getElementById(id))
    .filter(Boolean)
    .map((element) => ({
      ...measure(element),
      id: element.id,
      rail: element.querySelector('.section-scroll-rail-fill'),
    }));

  return {
    width: window.innerWidth,
    height: window.innerHeight,
    scrollHeight: root.scrollHeight,
    clientHeight: root.clientHeight,
    sections,
    facts: measureAll('.student-facts > div'),
    steps: measureAll('.learning-step'),
    skills: measureAll('.skill-card'),
    roadmap: measureAll('.roadmap-card'),
    projects: measureAll('.project-card'),
    contact: measureAll('.contact-form'),
    footer: measureAll('.footer-callout'),
    mobileCards: measureAll(
      '.student-facts > div, .skill-card, .project-card, .contact-form, .footer-callout',
    ),
    storyLine: document.querySelector('.about-story-spine-fill'),
    pipeline: document.querySelector('.approach-pipeline-fill'),
    nodes: document.querySelectorAll('.approach-pipeline-node'),
    meters: document.querySelectorAll('.skill-meter-fill[data-meter-target]'),
  };
}
