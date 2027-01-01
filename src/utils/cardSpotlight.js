export const EASE_OUT = [0.16, 1, 0.3, 1];

let pendingFrame = 0;

// Read the pointer position once per frame, even during fast mouse movement.
export const handleCardPointerMove = (e) => {
  if (e.pointerType !== 'mouse' || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
  const target = e.currentTarget;
  const clientX = e.clientX;
  const clientY = e.clientY;
  if (pendingFrame) return;
  pendingFrame = requestAnimationFrame(() => {
    pendingFrame = 0;
    const rect = target.getBoundingClientRect();
    const localX = clientX - rect.left;
    const localY = clientY - rect.top;
    target.style.setProperty('--mouse-x', `${localX.toFixed(1)}px`);
    target.style.setProperty('--mouse-y', `${localY.toFixed(1)}px`);
  });
};
