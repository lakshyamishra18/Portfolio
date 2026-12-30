export function getCursorTarget(el) {
  const pushedEl = el.closest('[data-cursor-pushed="true"]');
  if (pushedEl) {
    return { element: pushedEl, mode: 'default', label: '' };
  }

  const labeledEl = el.closest('[data-cursor-label]');
  if (labeledEl) {
    const label = labeledEl.getAttribute('data-cursor-label') || '';
    if (label) {
      return { element: labeledEl, mode: 'label', label };
    }
  }

  const controlEl = el.closest('button, a, [role="tab"], [role="button"]');
  if (controlEl) {
    return {
      element: controlEl,
      mode: 'label',
      label: controlEl.tagName === 'A' ? 'Open' : 'Click',
    };
  }

  const inputEl = el.closest('input, textarea');
  if (inputEl) {
    return { element: inputEl, mode: 'pointer', label: '' };
  }

  return { element: null, mode: 'default', label: '' };
}
