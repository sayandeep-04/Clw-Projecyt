import React from "react";

interface HousekeepingLogoProps extends React.SVGProps<SVGSVGElement> {
  size?: number;
  showBorder?: boolean;
}

export const HousekeepingLogo: React.FC<HousekeepingLogoProps> = ({ 
  size = 120, 
  showBorder = true, 
  className = "",
  ...props 
}) => {
  return (
    <div 
      id="housekeeping-logo-container"
      className={`inline-flex items-center justify-center p-2 rounded-2xl bg-slate-50 transition-all ${showBorder ? "border border-slate-200/80 shadow-sm" : ""} ${className}`} 
      style={{ width: size, height: size }}
    >
      <svg 
        id="housekeeping-logo-svg"
        viewBox="0 0 200 200" 
        width="100%" 
        height="100%" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
        {...props}
      >
        <defs>
          {/* Main green gradients for roof and swooshes */}
          <linearGradient id="roofGrad" x1="40" y1="40" x2="160" y2="160" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#86efac" /> {/* Vibrant lime green */}
            <stop offset="50%" stopColor="#22c55e" /> {/* Middle vibrant green */}
            <stop offset="100%" stopColor="#15803d" /> {/* Dark forest green */}
          </linearGradient>

          {/* Leaf Gradients with shiny luster */}
          <linearGradient id="leafGrad" x1="40" y1="20" x2="120" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#bbf7d0" />
            <stop offset="40%" stopColor="#4ade80" />
            <stop offset="100%" stopColor="#16a34a" />
          </linearGradient>

          {/* Orbit Swoosh soft green trail */}
          <linearGradient id="swooshGrad" x1="0" y1="0" x2="200" y2="200" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4ade80" />
            <stop offset="50%" stopColor="#22c55e" />
            <stop offset="100%" stopColor="#166534" />
          </linearGradient>

          {/* Window Glass gradient */}
          <linearGradient id="glassGrad" x1="85" y1="110" x2="85" y2="152" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#e0f2fe" /> {/* Ice blue */}
            <stop offset="50%" stopColor="#93c5fd" />
            <stop offset="100%" stopColor="#60a5fa" /> {/* Standard sky glass */}
          </linearGradient>

          {/* Chimney 3D Gradients */}
          <linearGradient id="chimneySide" x1="75" y1="60" x2="92" y2="60" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#f8fafc" />
            <stop offset="100%" stopColor="#94a3b8" />
          </linearGradient>
          
          {/* Water Droplet gradient */}
          <radialGradient id="dewDrop" cx="30%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.5" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.05" />
          </radialGradient>

          <filter id="logoShadow" x="-10%" y="-10%" width="120%" height="120%">
            <feDropShadow dx="1" dy="2" stdDeviation="1.5" floodOpacity="0.1" />
          </filter>
        </defs>

        {/* 1. Surrounding Orbit/Swoosh Rings (Eco brush strokes) */}
        <path 
          d="M 125 174 C 45 190, 20 135, 30 100 C 38 72, 65 52, 92 48" 
          stroke="url(#swooshGrad)" 
          strokeWidth="3" 
          strokeLinecap="round" 
          fill="none" 
          opacity="0.8"
        />
        <path 
          d="M 98 45 C 155 40, 182 80, 175 115 C 166 148, 132 170, 92 176" 
          stroke="url(#swooshGrad)" 
          strokeWidth="2.8" 
          strokeLinecap="round" 
          fill="none" 
          opacity="0.85"
        />
        <path 
          d="M 50 135 C 32 155, 52 180, 98 183 C 145 185, 174 145, 179 115" 
          stroke="url(#swooshGrad)" 
          strokeWidth="1.2" 
          strokeLinecap="round" 
          fill="none" 
          opacity="0.5"
        />

        {/* 2. Chimney (Drawn behind the roof layer) */}
        <g id="logo-chimney" filter="url(#logoShadow)">
          {/* Chimney wall */}
          <polygon points="76,90 76,60 91,60 91,78" fill="url(#chimneySide)" stroke="#475569" strokeWidth="1" />
          {/* Chimney top overlay */}
          <polygon points="76,60 91,60 88,57 73,57" fill="#64748b" stroke="#475569" strokeWidth="0.8" />
          <ellipse cx="82.5" cy="58.5" rx="5" ry="1.2" fill="#1e293b" />
        </g>

        {/* 3. House Main Walls */}
        <polygon 
          points="63,165 143,165 143,110 103,75 63,110" 
          fill="#f8fafc" 
          stroke="#475569" 
          strokeWidth="1" 
          filter="url(#logoShadow)"
        />

        {/* 4. Windows (Vivid sky blue glassy with sparkles) */}
        <g id="logo-glass_window">
          {/* Main Window base rectangle */}
          <rect x="85" y="112" width="37" height="38" fill="url(#glassGrad)" stroke="#334155" strokeWidth="1.2" />
          {/* Grids */}
          <line x1="103.5" y1="112" x2="103.5" y2="150" stroke="#334155" strokeWidth="1" />
          <line x1="85" y1="131" x2="122" y2="131" stroke="#334155" strokeWidth="1" />
          {/* Glass glare light sheen */}
          <polygon points="86,113 112,113 86,139" fill="#ffffff" opacity="0.32" />
          {/* Sparkles on glass */}
          <g transform="translate(110, 119)">
            <path d="M 0,-3.5 L 1,-1 L 3.5,0 L 1,1 L 0,3.5 L -1,1 L -3.5,0 L -1,-1 Z" fill="#ffffff" />
          </g>
          <g transform="translate(93, 139)">
            <path d="M 0,-2.5 L 0.8,-0.8 L 2.5,0 L 0.8,0.8 L 0,2.5 L -0.8,0.8 L -2.5,0 L -0.8,-0.8 Z" fill="#ffffff" opacity="0.8" />
          </g>
        </g>

        {/* 5. Roof (Thick glossy green cover) */}
        <g id="logo-roof" filter="url(#logoShadow)">
          {/* Main Roof background */}
          <polygon points="52,114 103,68 154,114 144,121 103,84 62,121" fill="url(#roofGrad)" stroke="#166534" strokeWidth="1" />
          {/* Accent glaze reflection line on roof */}
          <path d="M 70 111 L 103 82" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
          {/* Highlight Star Sparkle on Roof edge */}
          <g transform="translate(73, 105)">
            <path d="M 0,-5 L 1.2,-1.2 L 5,0 L 1.2,1.2 L 0,5 L -1.2,1.2 L -5,0 L -1.2,-1.2 Z" fill="#ffffff" />
          </g>
        </g>

        {/* 6. Green Leaves (Top Left) */}
        <g id="logo-leaves" filter="url(#logoShadow)">
          {/* Leaf 2 (Back leaf) */}
          <g transform="translate(73, 48) rotate(-15)">
            <path 
              d="M 0,0 C -12,-16 -4,-30 14,-24 C 26,-18 18,-4 0,0" 
              fill="url(#leafGrad)" 
              stroke="#15803d" 
              strokeWidth="0.8"
            />
            {/* Glossy line on back leaf */}
            <path d="M 4,-16 C 10,-15 8,-8 1,-2" stroke="#ffffff" strokeWidth="0.6" opacity="0.4" fill="none" />
          </g>

          {/* Leaf 1 (Front main leaf with water droplets) */}
          <g transform="translate(64, 55) rotate(-50)">
            <path 
              d="M 0,0 C -22,-22 -9,-45 20,-36 C 40,-28 26,-7 0,0" 
              fill="url(#leafGrad)" 
              stroke="#15803d" 
              strokeWidth="0.8"
            />
            {/* Center leaf vein */}
            <path d="M 0,0 Q 8,-18 16,-31" stroke="#166534" strokeWidth="0.8" fill="none" />
            
            {/* Glossy specular line */}
            <path d="M -8,-20 C 0,-30 12,-28 15,-28" stroke="#ffffff" strokeWidth="1" opacity="0.55" fill="none" />
            
            {/* Water Droplet 1 (Large shiny bubble) */}
            <circle cx="9" cy="-22" r="4.2" fill="url(#dewDrop)" />
            <circle cx="7.7" cy="-23.3" r="1.2" fill="#ffffff" opacity="0.95" />
            
            {/* Water Droplet 2 (Small bubble) */}
            <circle cx="1.5" cy="-12" r="2.5" fill="url(#dewDrop)" />
            <circle cx="0.8" cy="-12.7" r="0.7" fill="#ffffff" opacity="0.95" />
          </g>
        </g>
      </svg>
    </div>
  );
};
