import { useEffect, useRef, useState } from 'react';
import { ComparisonSliderIcon, PlaceholderImageIcon } from './PreviewIcons.jsx';
import { PREVIEWS } from '../../data/images.js';

export function ThemeComparison() {
  const [reveal, setReveal] = useState(50);
  const [preset, setPreset] = useState(false);
  const [keyboardActive, setKeyboardActive] = useState(false);
  const [edgeBounce, setEdgeBounce] = useState(null);
  const [lightLoaded, setLightLoaded] = useState(null);
  const [darkLoaded, setDarkLoaded] = useState(null);

  const bounceTimer = useRef(null);
  useEffect(() => () => clearTimeout(bounceTimer.current), []);

  function bounceAtEdge(value) {
    if (value !== 0 && value !== 100) return;
    setEdgeBounce(value === 0 ? 'left' : 'right');
    clearTimeout(bounceTimer.current);
    bounceTimer.current = setTimeout(() => setEdgeBounce(null), 260);
  }

  function handleSliderKeyDown(event) {
    const { key } = event;
    if (!['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(key)) return;
    setPreset(false);
    setKeyboardActive(true);
    if (key === 'ArrowLeft' || key === 'ArrowDown') {
      if (reveal === 0) bounceAtEdge(0);
    } else if (reveal === 100) {
      bounceAtEdge(100);
    }
  }

  function handleSliderChange(event) {
    const value = Number(event.target.value);
    setPreset(false);
    setReveal(value);
    if (!keyboardActive) bounceAtEdge(value);
  }

  function selectPreset(value) {
    setPreset(true);
    setKeyboardActive(false);
    setReveal(value);
  }

  const loading = lightLoaded === null || darkLoaded === null;
  const bothFailed = lightLoaded === false && darkLoaded === false;
  const singleTheme = !loading && !bothFailed && lightLoaded !== darkLoaded
    ? (lightLoaded ? 'light' : 'dark')
    : undefined;

  return (
    <div className="project-media" data-cursor-label={loading || singleTheme || bothFailed ? undefined : "Drag"}>
      <div className="project-placeholder" hidden={!bothFailed}>
        <PlaceholderImageIcon />
        <strong>Project preview</strong>
        <span>Preview image unavailable</span>
      </div>

      <div
        className="project-showcase"
        hidden={bothFailed}
        inert={loading}
        aria-busy={loading}
        data-single={singleTheme}
        data-preset={String(preset)}
        data-keyboard-active={String(keyboardActive)}
        data-edge-bounce={edgeBounce ?? undefined}
        style={{ '--reveal': `${reveal}%` }}
      >
        {loading && <div className="preview-skeleton" aria-hidden="true" />}
        <img
          className="project-image comparison-light"
          src={PREVIEWS.light}
          width="1280"
          height="720"
          loading="lazy"
          decoding="async"
          fetchPriority="low"
          data-preview-theme="light"
          alt="Lakshya Mishra portfolio in light theme"
          referrerPolicy="no-referrer"
          onLoad={() => setLightLoaded(true)}
          onError={() => setLightLoaded(false)}
        />
        <div className="comparison-dark">
          <img
            className="project-image"
            src={PREVIEWS.dark}
            width="1280"
            height="720"
            loading="lazy"
            decoding="async"
            fetchPriority="low"
            data-preview-theme="dark"
            alt="Lakshya Mishra portfolio in dark theme"
            referrerPolicy="no-referrer"
            onLoad={() => setDarkLoaded(true)}
            onError={() => setDarkLoaded(false)}
          />
        </div>

        <span className="comparison-divider" aria-hidden="true">
          <span>
            <ComparisonSliderIcon />
          </span>
        </span>

        <div hidden={Boolean(singleTheme)} className="showcase-preset-bar" role="group" aria-label="Theme split presets">
          <button
            type="button"
            data-cursor-label="View"
            aria-pressed={reveal >= 95}
            className={reveal >= 95 ? 'is-active' : ''}
            onClick={() => selectPreset(100)}
          >
            Dark
          </button>
          <button
            type="button"
            data-cursor-label="View"
            aria-pressed={reveal > 40 && reveal < 60}
            className={reveal > 40 && reveal < 60 ? 'is-active' : ''}
            onClick={() => selectPreset(50)}
          >
            50/50
          </button>
          <button
            type="button"
            data-cursor-label="View"
            aria-pressed={reveal <= 5}
            className={reveal <= 5 ? 'is-active' : ''}
            onClick={() => selectPreset(0)}
          >
            Light
          </button>
        </div>

        <input
          className="comparison-range"
          type="range"
          min={0}
          max={100}
          value={reveal}
          onPointerDown={() => {
            setPreset(false);
            setKeyboardActive(false);
          }}
          onKeyDown={handleSliderKeyDown}
          onBlur={() => setKeyboardActive(false)}
          onChange={handleSliderChange}
          aria-label="Compare dark and light portfolio themes"
          aria-valuetext={`${reveal}% dark, ${100 - reveal}% light`}
        />
      </div>
    </div>
  );
}
