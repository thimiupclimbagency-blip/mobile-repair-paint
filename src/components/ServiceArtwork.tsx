import { useState } from 'react';
import type { ServiceConfig } from '../config/business';

interface ServiceArtworkProps {
  service: ServiceConfig;
  className?: string;
  lazy?: boolean;
}

function CustomCartoonSvg({ svgKey, title }: { svgKey: ServiceConfig['svgKey']; title: string }) {
  switch (svgKey) {
    case 'diagnostics':
      return (
        <svg viewBox="0 0 180 135" className="h-full w-full" role="img" aria-label={title}>
          {/* Classic flat cartoon OBD scanner + engine spark */}
          <rect
            x="44"
            y="18"
            width="92"
            height="100"
            rx="16"
            fill="#d33a18"
            stroke="#141414"
            strokeWidth="6"
          />
          <rect
            x="56"
            y="30"
            width="68"
            height="46"
            rx="8"
            fill="#ffd400"
            stroke="#141414"
            strokeWidth="5"
          />
          {/* Simple engine silhouette on screen */}
          <path
            d="M72 58h8l4-8h18l4 6h8v10h-6l-4 4H78l-6-4z"
            fill="#141414"
          />
          <path d="M88 45h12" stroke="#141414" strokeWidth="4" strokeLinecap="round" />
          {/* Buttons */}
          <circle cx="70" cy="95" r="8" fill="#faf5ea" stroke="#141414" strokeWidth="4.5" />
          <circle cx="90" cy="95" r="8" fill="#ffd400" stroke="#141414" strokeWidth="4.5" />
          <circle cx="110" cy="95" r="8" fill="#faf5ea" stroke="#141414" strokeWidth="4.5" />
          {/* Spark accents */}
          <path
            d="M28 42l10 6M25 60l11 0M152 42l-10 6M155 60l-11 0"
            stroke="#141414"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <path
            d="M84 10v8M96 10v8"
            stroke="#141414"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ac-heating':
      return (
        <svg viewBox="0 0 180 135" className="h-full w-full" role="img" aria-label={title}>
          {/* Retro car climate fan dial splitting cool blue/cream and hot red/yellow */}
          <circle cx="90" cy="68" r="46" fill="#faf5ea" stroke="#141414" strokeWidth="6" />
          <path d="M90 22 A46 46 0 0 0 90 114 Z" fill="#6ec6ff" stroke="#141414" strokeWidth="5" />
          <path d="M90 22 A46 46 0 0 1 90 114 Z" fill="#d33a18" stroke="#141414" strokeWidth="5" />
          {/* Inner fan blades */}
          <circle cx="90" cy="68" r="24" fill="#ffd400" stroke="#141414" strokeWidth="5" />
          <path
            d="M90 50v36M72 68h36M77 55l26 26M103 55l-26 26"
            stroke="#141414"
            strokeWidth="4.5"
            strokeLinecap="round"
          />
          <circle cx="90" cy="68" r="8" fill="#faf5ea" stroke="#141414" strokeWidth="4.5" />
          {/* Cool & warm marks */}
          <path d="M24 68h14M31 61v14" stroke="#0070cc" strokeWidth="5" strokeLinecap="round" />
          <path
            d="M148 56c8 10-4 14 2 24"
            fill="none"
            stroke="#d33a18"
            strokeWidth="5.5"
            strokeLinecap="round"
          />
          <path
            d="M159 56c8 10-4 14 2 24"
            fill="none"
            stroke="#ffd400"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'suspension':
      return (
        <svg viewBox="0 0 180 135" className="h-full w-full" role="img" aria-label={title}>
          {/* Strut / Coil Spring Shock Absorber */}
          <g transform="rotate(-18 90 68)">
            {/* Center rod */}
            <rect x="81" y="10" width="18" height="114" rx="5" fill="#9ca3af" stroke="#141414" strokeWidth="5.5" />
            {/* Top mount plate */}
            <rect x="58" y="18" width="64" height="14" rx="6" fill="#ffd400" stroke="#141414" strokeWidth="5.5" />
            {/* Bottom shock body */}
            <rect x="70" y="76" width="40" height="42" rx="7" fill="#d33a18" stroke="#141414" strokeWidth="5.5" />
            {/* Thick cartoon coil spring zig-zags */}
            <path
              d="M60 39 L120 47 L60 55 L120 63 L60 71 L120 78"
              fill="none"
              stroke="#141414"
              strokeWidth="12"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M60 39 L120 47 L60 55 L120 63 L60 71 L120 78"
              fill="none"
              stroke="#ffd400"
              strokeWidth="5.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Lower eye mount */}
            <circle cx="90" cy="119" r="10" fill="#faf5ea" stroke="#141414" strokeWidth="5" />
            <circle cx="90" cy="119" r="4" fill="#141414" />
          </g>
        </svg>
      );

    case 'tire-roadside':
    default:
      return (
        <svg viewBox="0 0 180 135" className="h-full w-full" role="img" aria-label={title}>
          {/* Classic flat cartoon rubber wheel + rim + yellow hazard cone */}
          <circle cx="78" cy="69" r="47" fill="#2b2b2b" stroke="#141414" strokeWidth="6" />
          <circle cx="78" cy="69" r="30" fill="#faf5ea" stroke="#141414" strokeWidth="5.5" />
          <circle cx="78" cy="69" r="18" fill="#d33a18" stroke="#141414" strokeWidth="5" />
          <circle cx="78" cy="69" r="7" fill="#ffd400" stroke="#141414" strokeWidth="4" />
          {/* Lug dots */}
          <circle cx="78" cy="46" r="3.5" fill="#141414" />
          <circle cx="78" cy="92" r="3.5" fill="#141414" />
          <circle cx="55" cy="69" r="3.5" fill="#141414" />
          <circle cx="101" cy="69" r="3.5" fill="#141414" />
          {/* Road cone accent */}
          <polygon
            points="138,44 120,108 156,108"
            fill="#ffd400"
            stroke="#141414"
            strokeWidth="5.5"
            strokeLinejoin="round"
          />
          <rect x="129" y="74" width="18" height="10" fill="#d33a18" stroke="#141414" strokeWidth="3.5" />
          <rect
            x="113"
            y="105"
            width="50"
            height="10"
            rx="4"
            fill="#141414"
          />
        </svg>
      );
  }
}

export function ServiceArtwork({ service, className = 'h-full w-auto object-contain', lazy = true }: ServiceArtworkProps) {
  const [imgError, setImgError] = useState(false);

  if (service.iconType === 'webp' && service.iconSrc && !imgError) {
    return (
      <img
        src={service.iconSrc}
        alt={service.iconAlt}
        width={service.iconWidth || 360}
        height={service.iconHeight || 320}
        loading={lazy ? 'lazy' : 'eager'}
        decoding={lazy ? 'async' : 'sync'}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className={`${className} mix-blend-multiply`}
      />
    );
  }

  return <CustomCartoonSvg svgKey={service.svgKey || 'tire-roadside'} title={service.iconAlt} />;
}
