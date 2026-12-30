const ORBIT_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

const drawOrbit = (variant) => {
  const isDark = variant === 'dark';
  const idPrefix = isDark ? 'ui-orbit-dark' : 'ui-orbit-light';
  const primary = isDark ? '#7DD3FC' : '#1D4ED8';
  const bright = isDark ? '#E0F2FE' : '#0B1E5B';
  const mid = isDark ? '#38BDF8' : '#2563EB';
  const indigo = isDark ? '#818CF8' : '#4338CA';
  const tickColor = isDark ? '#BAE6FD' : '#1E3A8A';
  const coreFill = isDark ? '#081E42' : `url(#${idPrefix}-core-grad)`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      width="476"
      height="432"
      viewBox="772 153 476 432"
      className={`theme-art theme-art--${variant} orbit-art`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient
          id={`${idPrefix}-core-grad`}
          x1="864"
          y1="369"
          x2="1156"
          y2="369"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={isDark ? '#0B244D' : '#C2D8FF'} />
          <stop offset="0.5" stopColor={isDark ? '#0A2B5E' : '#D4E4FF'} />
          <stop offset="1" stopColor={isDark ? '#0B244D' : '#C2D8FF'} />
        </linearGradient>

        {/* Symmetrical Volumetric Aura */}
        <radialGradient
          id={`${idPrefix}-halo`}
          cx="1010"
          cy="369"
          r="218"
          gradientUnits="userSpaceOnUse"
        >
          <stop
            offset="0.48"
            stopColor={isDark ? '#1D62A8' : '#93C5FD'}
            stopOpacity={isDark ? 0.36 : 0.42}
          />
          <stop
            offset="0.74"
            stopColor={isDark ? '#1E3A8A' : '#60A5FA'}
            stopOpacity={isDark ? 0.2 : 0.22}
          />
          <stop offset="1" stopColor={isDark ? '#071936' : '#EAF1FF'} stopOpacity="0" />
        </radialGradient>

        {/* Symmetrical Bezel Gradient */}
        <linearGradient
          id={`${idPrefix}-bezel`}
          x1="864"
          y1="223"
          x2="1156"
          y2="515"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={bright} stopOpacity={isDark ? 0.85 : 0.78} />
          <stop offset="0.5" stopColor={primary} stopOpacity={isDark ? 0.45 : 0.52} />
          <stop offset="1" stopColor={bright} stopOpacity={isDark ? 0.85 : 0.78} />
        </linearGradient>

        {/* Symmetrical Circular Ring Gradient */}
        <linearGradient
          id={`${idPrefix}-ring-grad`}
          x1="816"
          y1="175"
          x2="1204"
          y2="563"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={bright} stopOpacity={isDark ? 0.78 : 0.86} />
          <stop offset="0.5" stopColor={mid} stopOpacity={isDark ? 0.34 : 0.48} />
          <stop offset="1" stopColor={bright} stopOpacity={isDark ? 0.78 : 0.86} />
        </linearGradient>

        {/* Symmetrical Elliptical Plane A Gradient */}
        <linearGradient
          id={`${idPrefix}-gyro-a`}
          x1="782"
          y1="369"
          x2="1238"
          y2="369"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={bright} stopOpacity={isDark ? 0.92 : 0.94} />
          <stop offset="0.3" stopColor={primary} stopOpacity={isDark ? 0.58 : 0.68} />
          <stop offset="0.5" stopColor={mid} stopOpacity={isDark ? 0.24 : 0.38} />
          <stop offset="0.7" stopColor={primary} stopOpacity={isDark ? 0.58 : 0.68} />
          <stop offset="1" stopColor={bright} stopOpacity={isDark ? 0.92 : 0.94} />
        </linearGradient>

        {/* Symmetrical Elliptical Plane B Gradient */}
        <linearGradient
          id={`${idPrefix}-gyro-b`}
          x1="782"
          y1="369"
          x2="1238"
          y2="369"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={primary} stopOpacity={isDark ? 0.84 : 0.88} />
          <stop offset="0.5" stopColor={indigo} stopOpacity={isDark ? 0.34 : 0.46} />
          <stop offset="1" stopColor={primary} stopOpacity={isDark ? 0.84 : 0.88} />
        </linearGradient>

        {/* Symmetrical Meridian Plane C Gradient (Subtle Indigo-Cyan Chromatic Depth) */}
        <linearGradient
          id={`${idPrefix}-meridian`}
          x1="804"
          y1="369"
          x2="1216"
          y2="369"
          gradientUnits="userSpaceOnUse"
        >
          <stop offset="0" stopColor={indigo} stopOpacity={isDark ? 0.82 : 0.86} />
          <stop offset="0.5" stopColor={primary} stopOpacity={isDark ? 0.26 : 0.42} />
          <stop offset="1" stopColor={indigo} stopOpacity={isDark ? 0.82 : 0.86} />
        </linearGradient>
      </defs>

      <g>
        {/* 0. Volumetric Celestial Aura */}
        <circle cx="1010" cy="369" r="218" fill={`url(#${idPrefix}-halo)`} />

        {/* 1. Third Steep Meridian Gyroscopic Plane (+64deg) — Chromatic Indigo Depth */}
        <g transform="rotate(64 1010 369)">
          <ellipse
            cx="1010"
            cy="369"
            rx="206"
            ry="94"
            stroke={indigo}
            strokeOpacity={isDark ? 0.22 : 0.38}
            strokeWidth={isDark ? '1' : '1.15'}
            strokeDasharray="3 7"
          />
          <ellipse
            className="orbit-meridian-stream"
            cx="1010"
            cy="369"
            rx="206"
            ry="94"
            stroke={`url(#${idPrefix}-meridian)`}
            strokeWidth={isDark ? '1.6' : '1.85'}
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="110 890"
          />
          <circle cx="1216" cy="369" r="6" fill={indigo} fillOpacity={isDark ? 0.22 : 0.26} />
          <circle cx="1216" cy="369" r="2.6" fill={isDark ? bright : indigo} />
          <circle cx="804" cy="369" r="6" fill={indigo} fillOpacity={isDark ? 0.22 : 0.26} />
          <circle cx="804" cy="369" r="2.6" fill={isDark ? bright : indigo} />
        </g>

        {/* 2. Primary 3D Inclined Gyroscopic Elliptical Plane (-24deg) */}
        <g transform="rotate(-24 1010 369)">
          <ellipse
            cx="1010"
            cy="369"
            rx="228"
            ry="116"
            stroke={primary}
            strokeOpacity={isDark ? 0.26 : 0.42}
            strokeWidth={isDark ? '1.15' : '1.25'}
          />
          <ellipse
            className="orbit-outer-arc-stream"
            cx="1010"
            cy="369"
            rx="228"
            ry="116"
            stroke={`url(#${idPrefix}-gyro-a)`}
            strokeWidth={isDark ? '2.1' : '2.25'}
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="145 355 145 355"
          />
          {/* Balanced Twin Orbital Moons */}
          <circle cx="1238" cy="369" r="9" fill={primary} fillOpacity={isDark ? 0.18 : 0.24} />
          <circle cx="1238" cy="369" r="3.6" fill={bright} />
          <circle cx="782" cy="369" r="9" fill={primary} fillOpacity={isDark ? 0.18 : 0.24} />
          <circle cx="782" cy="369" r="3.6" fill={bright} />
        </g>

        {/* 3. Mirror Counter-Inclined Gyroscopic Elliptical Plane (+24deg) */}
        <g transform="rotate(24 1010 369)">
          <ellipse
            cx="1010"
            cy="369"
            rx="222"
            ry="112"
            stroke={primary}
            strokeOpacity={isDark ? 0.2 : 0.38}
            strokeWidth={isDark ? '1.05' : '1.15'}
            strokeDasharray="5 8"
          />
          <ellipse
            className="orbit-outer-arc-stream-reverse"
            cx="1010"
            cy="369"
            rx="222"
            ry="112"
            stroke={`url(#${idPrefix}-gyro-b)`}
            strokeWidth={isDark ? '1.8' : '1.95'}
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="120 380 120 380"
          />
          <circle cx="788" cy="369" r="6.8" fill={primary} fillOpacity={isDark ? 0.2 : 0.24} />
          <circle cx="788" cy="369" r="3" fill={isDark ? bright : primary} />
          <circle cx="1232" cy="369" r="6.8" fill={primary} fillOpacity={isDark ? 0.2 : 0.24} />
          <circle cx="1232" cy="369" r="3" fill={isDark ? bright : primary} />
        </g>

        {/* 4. Precision Astrolabe Degree Ticks Ring (r=190, 36 radial observatory ticks) */}
        <g className="orbit-astrolabe-ticks">
          <circle
            cx="1010"
            cy="369"
            r="190"
            stroke={tickColor}
            strokeOpacity={isDark ? 0.14 : 0.3}
            strokeWidth={isDark ? '0.9' : '1.05'}
          />
          {ORBIT_TICKS.map((deg) => {
            const isCardinal = deg % 90 === 0;
            const isMajor = deg % 30 === 0;
            const innerR = isCardinal ? 182 : isMajor ? 185 : 187.5;
            const outerR = isCardinal ? 196 : 192;
            return (
              <line
                key={deg}
                x1="1010"
                y1={369 - outerR}
                x2="1010"
                y2={369 - innerR}
                stroke={tickColor}
                strokeOpacity={
                  isCardinal
                    ? isDark
                      ? 0.65
                      : 0.88
                    : isMajor
                      ? isDark
                        ? 0.42
                        : 0.62
                      : isDark
                        ? 0.22
                        : 0.38
                }
                strokeWidth={isCardinal ? 1.6 : isDark ? 1 : 1.15}
                strokeLinecap="round"
                transform={`rotate(${deg} 1010 369)`}
              />
            );
          })}
        </g>

        {/* 5. Outer Revolving Celestial Arc Ring (r=196) with Twin Symmetrical Beacons */}
        <g className="orbit-outermost-spin">
          <circle
            cx="1010"
            cy="369"
            r="196"
            stroke={`url(#${idPrefix}-ring-grad)`}
            strokeWidth={isDark ? '1.6' : '1.75'}
            strokeLinecap="round"
            pathLength={1000}
            strokeDasharray="130 370 130 370"
          />
          <g className="orbit-satellite-pulse">
            <circle cx="1180" cy="271" r="10.5" fill={primary} fillOpacity={isDark ? 0.16 : 0.22} />
            <circle
              cx="1180"
              cy="271"
              r="5.8"
              fill={isDark ? bright : primary}
              fillOpacity={isDark ? 0.28 : 0.34}
            />
            <circle cx="1180" cy="271" r="3.4" fill={bright} />
          </g>
          <g>
            <circle cx="840" cy="467" r="10.5" fill={primary} fillOpacity={isDark ? 0.16 : 0.22} />
            <circle
              cx="840"
              cy="467"
              r="5.8"
              fill={isDark ? bright : primary}
              fillOpacity={isDark ? 0.28 : 0.34}
            />
            <circle cx="840" cy="467" r="3.4" fill={bright} />
          </g>
        </g>

        {/* 6. Counter-Rotating Precision Telemetry Ring (r=172) */}
        <g className="orbit-ring-spin-reverse">
          <circle
            cx="1010"
            cy="369"
            r="172"
            stroke={primary}
            strokeOpacity={isDark ? 0.3 : 0.48}
            strokeWidth={isDark ? '1.1' : '1.25'}
            strokeDasharray="2 9 14 9"
          />
          <circle cx="1010" cy="197" r="2.8" fill={bright} opacity="0.92" />
          <circle cx="1010" cy="541" r="2.8" fill={bright} opacity="0.92" />
        </g>

        {/* 7. Inner Portal Energy Collar (r=156) & Cardinal Alignment Verniers */}
        <g className="orbit-ring-spin-slow">
          <circle
            cx="1010"
            cy="369"
            r="156"
            stroke={`url(#${idPrefix}-ring-grad)`}
            strokeWidth={isDark ? '1.5' : '1.65'}
            pathLength={1000}
            strokeDasharray="95 155 45 205 95 155 45 205"
            strokeLinecap="round"
          />
          <circle cx="1166" cy="369" r="2.7" fill={bright} />
          <circle cx="854" cy="369" r="2.7" fill={bright} />
        </g>

        {/* Static Cardinal Precision Crosshairs */}
        <path
          d="M1010 207V216M1010 522V531M848 369H857M1163 369H1172"
          stroke={bright}
          strokeOpacity={isDark ? 0.68 : 0.82}
          strokeWidth="1.5"
          strokeLinecap="round"
        />

        {/* Core Portal Backdrop (r=146 -> 61.34% of stage width) */}
        <circle className="orbit-core-sphere" cx="1010" cy="369" r="146" fill={coreFill} />
        <circle
          cx="1010"
          cy="369"
          r="147.2"
          stroke={`url(#${idPrefix}-bezel)`}
          strokeWidth="1.75"
        />
      </g>
    </svg>
  );
};

export const OrbitIllustration = () => (
  <>
    {drawOrbit('dark')}
    {drawOrbit('light')}
  </>
);
