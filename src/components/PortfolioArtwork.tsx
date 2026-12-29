import React from 'react';

export const SunIcon: React.FC = () => (
  <>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      width="15"
      height="15"
      viewBox="1183.5 32.5 15 15"
      className="theme-art theme-art--dark"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        <path
          d="M1191 33.7495V34.9996M1191 45.0004V46.2505M1186.58 35.5807L1187.46 36.462M1194.54 43.5379L1195.42 44.4192M1184.75 40H1186M1196 40H1197.25M1187.46 43.5379L1186.58 44.4192M1195.42 35.5807L1194.54 36.462M1193.5 40C1193.5 41.3808 1192.38 42.5002 1191 42.5002C1189.62 42.5002 1188.5 41.3808 1188.5 40C1188.5 38.6192 1189.62 37.4998 1191 37.4998C1192.38 37.4998 1193.5 38.6192 1193.5 40Z"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="white"
        />
      </g>
    </svg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      width="15"
      height="15"
      viewBox="1183.5 32.5 15 15"
      className="theme-art theme-art--light"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        <path
          d="M1191 33.7495V34.9996M1191 45.0004V46.2505M1186.58 35.5807L1187.46 36.462M1194.54 43.5379L1195.42 44.4192M1184.75 40H1186M1196 40H1197.25M1187.46 43.5379L1186.58 44.4192M1195.42 35.5807L1194.54 36.462M1193.5 40C1193.5 41.3808 1192.38 42.5002 1191 42.5002C1189.62 42.5002 1188.5 41.3808 1188.5 40C1188.5 38.6192 1189.62 37.4998 1191 37.4998C1192.38 37.4998 1193.5 38.6192 1193.5 40Z"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="#060421"
        />
      </g>
    </svg>
  </>
);

export const MoonIcon: React.FC = () => (
  <>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      width="15"
      height="15"
      viewBox="1217.5 32.5 15 15"
      className="theme-art theme-art--dark"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        <path
          d="M1230.62 40.3038C1230.56 41.3888 1230.19 42.4335 1229.55 43.3118C1228.91 44.1901 1228.03 44.8643 1227.01 45.253C1226 45.6416 1224.89 45.728 1223.83 45.5017C1222.76 45.2754 1221.79 44.7461 1221.02 43.9779C1220.25 43.2096 1219.72 42.2352 1219.5 41.1725C1219.27 40.1098 1219.36 39.0043 1219.75 37.9896C1220.13 36.9748 1220.81 36.0944 1221.69 35.4546C1222.56 34.8148 1223.61 34.4431 1224.69 34.3845C1224.95 34.3707 1225.08 34.6719 1224.95 34.8863C1224.5 35.6053 1224.3 36.4554 1224.4 37.2978C1224.5 38.1403 1224.87 38.9254 1225.47 39.5249C1226.07 40.1245 1226.86 40.5031 1227.7 40.5991C1228.54 40.695 1229.39 40.5026 1230.11 40.0532C1230.33 39.9188 1230.63 40.0507 1230.62 40.3038Z"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="white"
        />
      </g>
    </svg>
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      width="15"
      height="15"
      viewBox="1217.5 32.5 15 15"
      className="theme-art theme-art--light"
      aria-hidden="true"
      focusable="false"
    >
      <g>
        <path
          d="M1230.62 40.3038C1230.56 41.3888 1230.19 42.4335 1229.55 43.3118C1228.91 44.1901 1228.03 44.8643 1227.01 45.253C1226 45.6416 1224.89 45.728 1223.83 45.5017C1222.76 45.2754 1221.79 44.7461 1221.02 43.9779C1220.25 43.2096 1219.72 42.2352 1219.5 41.1725C1219.27 40.1098 1219.36 39.0043 1219.75 37.9896C1220.13 36.9748 1220.81 36.0944 1221.69 35.4546C1222.56 34.8148 1223.61 34.4431 1224.69 34.3845C1224.95 34.3707 1225.08 34.6719 1224.95 34.8863C1224.5 35.6053 1224.3 36.4554 1224.4 37.2978C1224.5 38.1403 1224.87 38.9254 1225.47 39.5249C1226.07 40.1245 1226.86 40.5031 1227.7 40.5991C1228.54 40.695 1229.39 40.5026 1230.11 40.0532C1230.33 39.9188 1230.63 40.0507 1230.62 40.3038Z"
          strokeWidth="1.5"
          strokeLinecap="round"
          stroke="#060421"
        />
      </g>
    </svg>
  </>
);

const ASTROLABE_TICKS = Array.from({ length: 36 }, (_, i) => i * 10);

const renderAstrolabeLayer = (variant: 'dark' | 'light') => {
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
          <stop offset="0.48" stopColor={isDark ? '#1D62A8' : '#93C5FD'} stopOpacity={isDark ? 0.36 : 0.42} />
          <stop offset="0.74" stopColor={isDark ? '#1E3A8A' : '#60A5FA'} stopOpacity={isDark ? 0.2 : 0.22} />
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
          {ASTROLABE_TICKS.map((deg) => {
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
            <circle cx="1180" cy="271" r="5.8" fill={isDark ? bright : primary} fillOpacity={isDark ? 0.28 : 0.34} />
            <circle cx="1180" cy="271" r="3.4" fill={bright} />
          </g>
          <g>
            <circle cx="840" cy="467" r="10.5" fill={primary} fillOpacity={isDark ? 0.16 : 0.22} />
            <circle cx="840" cy="467" r="5.8" fill={isDark ? bright : primary} fillOpacity={isDark ? 0.28 : 0.34} />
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
        <circle
          className="orbit-core-sphere"
          cx="1010"
          cy="369"
          r="146"
          fill={coreFill}
        />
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

export const OrbitIllustration: React.FC = () => (
  <>
    {renderAstrolabeLayer('dark')}
    {renderAstrolabeLayer('light')}
  </>
);

export const LearningIcon01: React.FC = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M25 7H12a3 3 0 0 0-3 3v27a3 3 0 0 0 3 3h12M25 7l9 9v6M25 7v9h9M15 17h5M15 24h9M15 31h5" />
    <circle cx="31" cy="31" r="7.5" />
    <path d="m36.5 36.5 6 6" />
  </svg>
);

export const LearningIcon02: React.FC = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="8" width="38" height="31" rx="4" />
    <path d="M5 17h38M11 12.5h.1M16 12.5h.1m0 10-5 5 5 5m16-10 5 5-5 5m-5-12-6 16" />
  </svg>
);

export const LearningIcon03: React.FC = () => (
  <svg width="48" height="48" viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M27 8H12a3 3 0 0 0-3 3v27a3 3 0 0 0 3 3h13M16 18l3 3 5-6M16 29l3 3 5-6" />
    <path d="M30 25a8 8 0 1 1-1 12m1-12v6m0-6h6" />
  </svg>
);

export const SkillWebIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="4" width="18" height="16" rx="2" />
    <path d="M3 9h18m-13 4-2 2 2 2m8-4 2 2-2 2m-3-5-2 6" />
  </svg>
);

export const SkillProgrammingIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="9" y="3" width="6" height="5" rx="1" />
    <rect x="3" y="16" width="6" height="5" rx="1" />
    <rect x="15" y="16" width="6" height="5" rx="1" />
    <path d="M12 8v4m-6 4v-4h12v4" />
  </svg>
);

export const SkillDesignIcon: React.FC = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="4" y="4" width="16" height="16" rx="2" />
    <path d="M4 10h16m-10 0v10M8 7h.01M11 7h.01" />
  </svg>
);

export const PlaceholderImageIcon: React.FC = () => (
  <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
    <rect x="1" y="1" width="24" height="24" rx="2" stroke="currentColor" />
    <circle cx="18" cy="8" r="2" stroke="currentColor" />
    <path d="m2 20 7-8 6 7 4-4 6 6" stroke="currentColor" />
  </svg>
);

export const ComparisonSliderIcon: React.FC = () => (
  <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
    <path d="m6 5-4 4 4 4m6-8 4 4-4 4M9 3v12" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronUpIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="m3 9 4-4 4 4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const ChevronDownIcon: React.FC = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
    <path d="m3 5 4 4 4-4" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const SocialEmailIcon: React.FC = () => (
  <>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="200 3464 48 48" className="theme-art theme-art--dark social-icon" aria-hidden="true" focusable="false">
      <g>
        <path d="M224 3512C237.255 3512 248 3501.25 248 3488C248 3474.75 237.255 3464 224 3464C210.745 3464 200 3474.75 200 3488C200 3501.25 210.745 3512 224 3512Z" fill="#1A4A6D" />
        <g>
          <path d="M216.996 3481.5H231.004C232.109 3481.5 233.005 3482.4 233.005 3483.5V3492.5C233.005 3493.6 232.109 3494.5 231.004 3494.5H216.996C215.891 3494.5 214.995 3493.6 214.995 3492.5V3483.5C214.995 3482.4 215.891 3481.5 216.996 3481.5Z" strokeWidth="1.8" stroke="white" />
          <path d="M214.995 3482.5L224 3489.5L233.005 3482.5" strokeWidth="1.8" stroke="white" />
        </g>
      </g>
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="200 3464 48 48" className="theme-art theme-art--light social-icon" aria-hidden="true" focusable="false">
      <g>
        <path d="M224 3512C237.255 3512 248 3501.25 248 3488C248 3474.75 237.255 3464 224 3464C210.745 3464 200 3474.75 200 3488C200 3501.25 210.745 3512 224 3512Z" fill="transparent" />
        <g>
          <path d="M217 3481.5H231C232.105 3481.5 233 3482.4 233 3483.5V3492.5C233 3493.6 232.105 3494.5 231 3494.5H217C215.895 3494.5 215 3493.6 215 3492.5V3483.5C215 3482.4 215.895 3481.5 217 3481.5Z" strokeWidth="1.8" strokeLinejoin="round" stroke="#0B1C52" />
          <path d="M215 3482.5L224 3489.5L233 3482.5" strokeWidth="1.8" strokeLinejoin="round" stroke="#0B1C52" />
        </g>
      </g>
    </svg>
  </>
);

export const SocialGithubIcon: React.FC = () => (
  <>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="264 3464 48 48" className="theme-art theme-art--dark social-icon" aria-hidden="true" focusable="false">
      <g>
        <path d="M288 3512C301.255 3512 312 3501.25 312 3488C312 3474.75 301.255 3464 288 3464C274.745 3464 264 3474.75 264 3488C264 3501.25 274.745 3512 288 3512Z" fill="#1A4A6D" />
        <path d="M288.099 3476.29C285.241 3476.28 282.473 3477.29 280.292 3479.13C278.111 3480.98 276.661 3483.55 276.203 3486.37C275.745 3489.19 276.309 3492.08 277.793 3494.53C279.277 3496.97 281.585 3498.8 284.3 3499.69C284.899 3499.79 285.099 3499.39 285.099 3499.09V3496.89C281.8 3497.59 281.1 3495.49 281.1 3495.49C280.6 3494.09 279.801 3493.79 279.801 3493.79C278.701 3493.09 279.901 3493.09 279.901 3493.09C281.1 3493.19 281.7 3494.29 281.7 3494.29C282.7 3496.09 284.5 3495.59 285.199 3495.29C285.299 3494.49 285.599 3493.99 285.999 3493.69C283.3 3493.39 280.5 3492.39 280.5 3487.69C280.485 3486.51 280.913 3485.37 281.7 3484.49C281.6 3484.19 281.2 3482.89 281.8 3481.19C281.8 3481.19 282.8 3480.89 285.099 3482.39C287.064 3481.86 289.134 3481.86 291.098 3482.39C293.298 3480.99 294.297 3481.29 294.297 3481.29C294.897 3482.99 294.497 3484.29 294.397 3484.59C295.185 3485.47 295.613 3486.61 295.597 3487.79C295.597 3492.49 292.798 3493.49 290.098 3493.79C290.498 3494.19 290.898 3494.89 290.898 3495.99V3499.09C290.898 3499.39 291.098 3499.79 291.698 3499.69C294.397 3498.81 296.694 3496.99 298.18 3494.57C299.666 3492.15 300.244 3489.28 299.812 3486.47C299.38 3483.66 297.966 3481.09 295.821 3479.23C293.676 3477.37 290.94 3476.32 288.099 3476.29Z" fill="white" />
      </g>
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="264 3464 48 48" className="theme-art theme-art--light social-icon" aria-hidden="true" focusable="false">
      <g>
        <path d="M288 3512C301.255 3512 312 3501.25 312 3488C312 3474.75 301.255 3464 288 3464C274.745 3464 264 3474.75 264 3488C264 3501.25 274.745 3512 288 3512Z" fill="transparent" />
        <path d="M288.099 3476.29C285.241 3476.28 282.473 3477.29 280.292 3479.13C278.111 3480.98 276.661 3483.55 276.203 3486.37C275.745 3489.19 276.309 3492.08 277.793 3494.53C279.278 3496.97 281.585 3498.8 284.3 3499.69C284.9 3499.79 285.1 3499.39 285.1 3499.09V3496.89C281.8 3497.59 281.1 3495.49 281.1 3495.49C280.601 3494.09 279.801 3493.79 279.801 3493.79C278.701 3493.09 279.901 3493.09 279.901 3493.09C281.1 3493.19 281.7 3494.29 281.7 3494.29C282.7 3496.09 284.5 3495.59 285.2 3495.29C285.3 3494.49 285.599 3493.99 285.999 3493.69C283.3 3493.39 280.501 3492.39 280.501 3487.69C280.485 3486.51 280.913 3485.37 281.7 3484.49C281.6 3484.19 281.2 3482.89 281.8 3481.19C281.8 3481.19 282.8 3480.89 285.1 3482.39C287.064 3481.86 289.134 3481.86 291.098 3482.39C293.298 3480.99 294.298 3481.29 294.298 3481.29C294.897 3482.99 294.498 3484.29 294.398 3484.59C295.185 3485.47 295.613 3486.61 295.597 3487.79C295.597 3492.49 292.798 3493.49 290.099 3493.79C290.498 3494.19 290.898 3494.89 290.898 3495.99V3499.09C290.898 3499.39 291.098 3499.79 291.698 3499.69C294.397 3498.81 296.694 3496.99 298.18 3494.57C299.666 3492.15 300.245 3489.28 299.813 3486.47C299.381 3483.66 297.966 3481.09 295.821 3479.23C293.676 3477.37 290.94 3476.32 288.099 3476.29Z" fill="#0B1C52" />
      </g>
    </svg>
  </>
);

export const SocialLinkedinIcon: React.FC = () => (
  <>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="328 3464 48 48" className="theme-art theme-art--dark social-icon" aria-hidden="true" focusable="false">
      <g>
        <path d="M352 3512C365.255 3512 376 3501.25 376 3488C376 3474.75 365.255 3464 352 3464C338.745 3464 328 3474.75 328 3488C328 3501.25 338.745 3512 352 3512Z" fill="#1A4A6D" />
        <g>
          <path d="M343.146 3482.45C344.417 3482.45 345.447 3481.42 345.447 3480.15C345.447 3478.88 344.417 3477.85 343.146 3477.85C341.875 3477.85 340.845 3478.88 340.845 3480.15C340.845 3481.42 341.875 3482.45 343.146 3482.45Z" fill="white" />
          <path d="M349.149 3485.15H353.151V3487.15C354.151 3485.65 355.452 3484.85 357.352 3484.85C361.354 3484.85 363.155 3487.45 363.155 3491.25V3498.15H359.153V3492.05C359.153 3489.85 358.553 3488.55 356.652 3488.55C354.551 3488.55 353.151 3490.05 353.151 3492.35V3498.15H349.149V3485.15Z" fill="white" />
          <path d="M345.146 3485.15H341.146V3498.15H345.146V3485.15Z" fill="white" />
        </g>
      </g>
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="328 3464 48 48" className="theme-art theme-art--light social-icon" aria-hidden="true" focusable="false">
      <g>
        <path d="M352 3512C365.255 3512 376 3501.25 376 3488C376 3474.75 365.255 3464 352 3464C338.745 3464 328 3474.75 328 3488C328 3501.25 338.745 3512 352 3512Z" fill="transparent" />
        <g>
          <path d="M345.15 3485.15H341.15V3498.15H345.15V3485.15Z" fill="#0B1C52" />
          <path d="M343.15 3482.45C344.42 3482.45 345.45 3481.42 345.45 3480.15C345.45 3478.88 344.42 3477.85 343.15 3477.85C341.88 3477.85 340.85 3478.88 340.85 3480.15C340.85 3481.42 341.88 3482.45 343.15 3482.45Z" fill="#0B1C52" />
          <path d="M349.15 3485.15H353.15V3487.15C354.15 3485.65 355.45 3484.85 357.35 3484.85C361.35 3484.85 363.15 3487.45 363.15 3491.25V3498.15H359.15V3492.05C359.15 3489.85 358.55 3488.55 356.65 3488.55C354.55 3488.55 353.15 3490.05 353.15 3492.35V3498.15H349.15V3485.15Z" fill="#0B1C52" />
        </g>
      </g>
    </svg>
  </>
);

export const SocialLeetcodeIcon: React.FC = () => (
  <>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="392 3464 48 48" className="theme-art theme-art--dark social-icon" aria-hidden="true" focusable="false">
      <g>
        <rect x="392" y="3464" width="48" height="48" rx="24" fill="#1A4A6D" />
        <g>
          <path d="M419.1 3478.8L409.2 3488.7C408.067 3489.83 408.067 3490.97 409.2 3492.1L413 3495.9C414.2 3497.1 415.4 3497.1 416.6 3495.9L419.6 3492.9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
          <path d="M412.3 3485.6C413.967 3483.93 415.633 3483.93 417.3 3485.6L419.6 3487.9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="white" />
          <path d="M414.5 3490.4H424.2" strokeWidth="2.2" strokeLinecap="round" stroke="white" />
        </g>
      </g>
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="392 3464 48 48" className="theme-art theme-art--light social-icon" aria-hidden="true" focusable="false">
      <g>
        <rect x="392" y="3464" width="48" height="48" rx="24" fill="transparent" />
        <g>
          <path d="M419.1 3478.8L409.2 3488.7C408.067 3489.83 408.067 3490.97 409.2 3492.1L413 3495.9C414.2 3497.1 415.4 3497.1 416.6 3495.9L419.6 3492.9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="#0B1C52" />
          <path d="M412.3 3485.6C413.967 3483.93 415.633 3483.93 417.3 3485.6L419.6 3487.9" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" stroke="#0B1C52" />
          <path d="M414.5 3490.4H424.2" strokeWidth="2.2" strokeLinecap="round" stroke="#0B1C52" />
        </g>
      </g>
    </svg>
  </>
);

export const SocialCodeforcesIcon: React.FC = () => (
  <>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="456 3464 48 48" className="theme-art theme-art--dark social-icon" aria-hidden="true" focusable="false">
      <g>
        <rect x="456" y="3464" width="48" height="48" rx="24" fill="#1A4A6D" />
        <g>
          <path d="M472.2 3487H474.8C475.6 3487 476 3487.4 476 3488.2V3494.8C476 3495.6 475.6 3496 474.8 3496H472.2C471.4 3496 471 3495.6 471 3494.8V3488.2C471 3487.4 471.4 3487 472.2 3487Z" fill="white" />
          <path d="M478.7 3480H481.3C482.1 3480 482.5 3480.4 482.5 3481.2V3494.8C482.5 3495.6 482.1 3496 481.3 3496H478.7C477.9 3496 477.5 3495.6 477.5 3494.8V3481.2C477.5 3480.4 477.9 3480 478.7 3480Z" fill="white" />
          <path d="M485.2 3484H487.8C488.6 3484 489 3484.4 489 3485.2V3494.8C489 3495.6 488.6 3496 487.8 3496H485.2C484.4 3496 484 3495.6 484 3494.8V3485.2C484 3484.4 484.4 3484 485.2 3484Z" fill="white" />
        </g>
      </g>
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" width="48" height="48" viewBox="456 3464 48 48" className="theme-art theme-art--light social-icon" aria-hidden="true" focusable="false">
      <g>
        <rect x="456" y="3464" width="48" height="48" rx="24" fill="transparent" />
        <g>
          <path d="M472.2 3487H474.8C475.6 3487 476 3487.4 476 3488.2V3494.8C476 3495.6 475.6 3496 474.8 3496H472.2C471.4 3496 471 3495.6 471 3494.8V3488.2C471 3487.4 471.4 3487 472.2 3487Z" fill="#0B1C52" />
          <path d="M478.7 3480H481.3C482.1 3480 482.5 3480.4 482.5 3481.2V3494.8C482.5 3495.6 482.1 3496 481.3 3496H478.7C477.9 3496 477.5 3495.6 477.5 3494.8V3481.2C477.5 3480.4 477.9 3480 478.7 3480Z" fill="#0B1C52" />
          <path d="M485.2 3484H487.8C488.6 3484 489 3484.4 489 3485.2V3494.8C489 3495.6 488.6 3496 487.8 3496H485.2C484.4 3496 484 3495.6 484 3494.8V3485.2C484 3484.4 484.4 3484 485.2 3484Z" fill="#0B1C52" />
        </g>
      </g>
    </svg>
  </>
);

/* Crisp glyph-only icons (currentColor, zero clipPath) for the Mobile & Tablet Navigation Drawer */
export const DrawerEmailIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
    <path d="M3.5 6.5 12 13l8.5-6.5" />
  </svg>
);

export const DrawerGithubIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M12 2C6.48 2 2 6.58 2 12.22c0 4.52 2.87 8.35 6.84 9.7.5.1.68-.22.68-.49 0-.24-.01-1.04-.01-1.88-2.78.62-3.37-1.21-3.37-1.21-.45-1.18-1.11-1.5-1.11-1.5-.91-.64.07-.63.07-.63 1 .07 1.53 1.06 1.53 1.06.9 1.57 2.35 1.12 2.92.85.09-.67.35-1.12.64-1.38-2.22-.26-4.56-1.14-4.56-5.07 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.28 2.75 1.05A9.38 9.38 0 0 1 12 6.84c.85 0 1.71.12 2.51.35 1.91-1.33 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.94-2.34 4.81-4.57 5.06.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.81 0 .27.18.6.69.49A10.22 10.22 0 0 0 22 12.22C22 6.58 17.52 2 12 2Z" />
  </svg>
);

export const DrawerLinkedinIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <path d="M5.1 8.5a2.1 2.1 0 1 0 0-4.2 2.1 2.1 0 0 0 0 4.2ZM3.3 10.2h3.6V20H3.3v-9.8Zm5.9 0h3.45v1.36h.05c.48-.91 1.66-1.87 3.42-1.87 3.66 0 4.33 2.41 4.33 5.54V20h-3.6v-4.26c0-1.02-.02-2.33-1.42-2.33-1.42 0-1.64 1.11-1.64 2.26V20H9.2v-9.8Z" />
  </svg>
);

export const DrawerLeetcodeIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
    <path d="M14.8 4.2 6.2 12.8c-1 1-1 2.1 0 3.1l3.2 3.2c1.1 1.1 2.2 1.1 3.3 0l2.6-2.6" />
    <path d="M9.1 10.1c1.4-1.4 2.9-1.4 4.3 0l2 2" />
    <path d="M11 14.3h8.4" />
  </svg>
);

export const DrawerCodeforcesIcon: React.FC = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
    <rect x="3" y="10.5" width="4.6" height="9.5" rx="1.3" />
    <rect x="9.7" y="4" width="4.6" height="16" rx="1.3" />
    <rect x="16.4" y="7.5" width="4.6" height="12.5" rx="1.3" />
  </svg>
);

