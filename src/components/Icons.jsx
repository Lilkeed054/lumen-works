const stroke = {
    width: 22,
    height: 22,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  
  export const Arrow = ({ size = 16 }) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 12h13M13 6l6 6-6 6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
  
  // --- NEW LOGO MARK EXTRACTED & CLEANED FROM YOUR IMAGE ---
  export const LogoMark = ({ size = 36 }) => (
    <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-hidden="true">
      <defs>
        {/* Main Gradient */}
        <linearGradient id="lw-grad-main" x1="10" y1="10" x2="90" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#38BDF8" />
          <stop offset="1" stopColor="#1261D6" />
        </linearGradient>
        {/* Secondary Gradient for depth */}
        <linearGradient id="lw-grad-sec" x1="90" y1="10" x2="10" y2="90" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1261D6" />
          <stop offset="1" stopColor="#38BDF8" stopOpacity="0.6" />
        </linearGradient>
        {/* Glow Filter */}
        <filter id="lw-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>
      
      {/* Outer Interlocking Rings */}
      <g filter="url(#lw-glow)">
        <path 
          d="M 50 15 C 80 15 85 50 50 85 C 15 50 20 15 50 15 Z" 
          stroke="url(#lw-grad-main)" 
          strokeWidth="8" 
          strokeLinecap="round" 
          strokeLinejoin="round"
        />
        <path 
          d="M 50 85 C 20 85 15 50 50 15 C 85 50 80 85 50 85 Z" 
          stroke="url(#lw-grad-sec)" 
          strokeWidth="8" 
          strokeLinecap="round" 
          strokeLinejoin="round"
          opacity="0.8"
        />
      </g>
      
      {/* Center Core */}
      <circle cx="50" cy="50" r="14" fill="#ffffff" fillOpacity="0.1" />
      <circle cx="50" cy="50" r="6" fill="#ffffff" />
    </svg>
  );
  // -------------------------------------------------------
  
  export const IconSpark = () => (
    <svg {...stroke}>
      <path d="M12 3l2.3 5.9 5.9 2.3-5.9 2.3L12 19.4l-2.3-5.9L3.8 11.2l5.9-2.3L12 3z" />
    </svg>
  );
  
  export const IconLayers = () => (
    <svg {...stroke}>
      <path d="M12 3l8.5 4.7L12 12.4 3.5 7.7 12 3z" />
      <path d="M3.5 12l8.5 4.7L20.5 12" />
      <path d="M3.5 16.3l8.5 4.7 8.5-4.7" />
    </svg>
  );
  
  export const IconPalette = () => (
    <svg {...stroke}>
      <path d="M12 3a9 9 0 100 18h1.6a2 2 0 001.6-3.2 2 2 0 011.6-3.2H19a2 2 0 002-2A9 9 0 0012 3z" />
      <circle cx="8" cy="10" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="12" cy="7.6" r="1.1" fill="currentColor" stroke="none" />
      <circle cx="16" cy="10" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
  
  export const IconTarget = () => (
    <svg {...stroke}>
      <circle cx="12" cy="12" r="8.5" />
      <circle cx="12" cy="12" r="4.6" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
  
  export const IconUsers = () => (
    <svg {...stroke}>
      <circle cx="9.2" cy="8.4" r="3.4" />
      <path d="M3.4 20a5.8 5.8 0 0111.6 0" />
      <path d="M16.2 5.4a3.4 3.4 0 010 6.6" />
      <path d="M17.4 14.6a5.8 5.8 0 013.2 5.4" />
    </svg>
  );
  
  export const IconShield = () => (
    <svg {...stroke}>
      <path d="M12 3l7 2.6v5.6c0 4.4-2.9 7.9-7 9.8-4.1-1.9-7-5.4-7-9.8V5.6L12 3z" />
      <path d="M9 12l2.1 2.1L15.4 10" />
    </svg>
  );
  
  export const IconMail = () => (
    <svg {...stroke}>
      <rect x="3" y="5.5" width="18" height="13" rx="3" />
      <path d="M4.5 8l7.5 5 7.5-5" />
    </svg>
  );
  
  export const IconPin = () => (
    <svg {...stroke}>
      <path d="M12 21s7-5.6 7-11a7 7 0 10-14 0c0 5.4 7 11 7 11z" />
      <circle cx="12" cy="10" r="2.6" />
    </svg>
  );