import { useEffect, useRef, useState } from 'react';
import { ExternalLink, Map as MapIcon, MapPin } from 'lucide-react';
import type * as LeafletTypes from 'leaflet';
import { businessConfig, type AreaZone } from '../config/business';

interface AtlantaCoverageMapProps {
  activeZone: AreaZone;
  autoLoad?: boolean;
}

export function AtlantaCoverageMap({ activeZone, autoLoad = false }: AtlantaCoverageMapProps) {
  const [mapLoaded, setMapLoaded] = useState(autoLoad);
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapInstanceRef = useRef<LeafletTypes.Map | null>(null);

  // Sync map when user selects a ZIP/neighborhood in the hero
  useEffect(() => {
    if (autoLoad) {
      setMapLoaded(true);
    }
  }, [autoLoad]);

  // Mount real Leaflet + OpenStreetMap map with ONLY the green coverage polygon (NO pins/markers)
  useEffect(() => {
    if (!mapLoaded || !mapContainerRef.current) return;

    let cancelled = false;

    import('leaflet').then((L) => {
      if (cancelled || !mapContainerRef.current) return;

      if (!mapInstanceRef.current) {
        const map = L.map(mapContainerRef.current, {
          center: [activeZone.lat, activeZone.lng],
          zoom: businessConfig.map.defaultZoom,
          scrollWheelZoom: false,
          attributionControl: true,
        });

        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '&copy; OpenStreetMap contributors',
          maxZoom: 18,
        }).addTo(map);

        // Single shaded green coverage polygon — NO dots or pins
        const polygon = L.polygon(businessConfig.map.polygonCoords, {
          color: '#15803D',
          weight: 3,
          fillColor: '#22C55E',
          fillOpacity: 0.24,
          dashArray: '8 5',
        }).addTo(map);

        map.fitBounds(polygon.getBounds(), { padding: [18, 18] });
        mapInstanceRef.current = map;
      } else {
        mapInstanceRef.current.panTo([activeZone.lat, activeZone.lng], { animate: true });
      }
    });

    return () => {
      cancelled = true;
    };
  }, [mapLoaded, activeZone.lat, activeZone.lng]);

  useEffect(() => {
    return () => {
      if (mapInstanceRef.current) {
        mapInstanceRef.current.remove();
        mapInstanceRef.current = null;
      }
    };
  }, []);

  const externalMapUrl = `https://www.openstreetmap.org/?mlat=${activeZone.lat}&mlon=${activeZone.lng}#map=11/${activeZone.lat}/${activeZone.lng}`;

  return (
    <div id="service-area" className="scroll-mt-6">
      <div className="nb-card-lg overflow-hidden rounded-3xl bg-white">
        {/* Yellow Header Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b-[3px] border-ink bg-accent-yellow px-4 py-3 sm:px-6 sm:py-3.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <MapPin className="h-5 w-5 shrink-0 text-ink" aria-hidden="true" />
            <div className="min-w-0">
              <p className="font-display text-sm sm:text-base leading-tight text-ink truncate">
                {activeZone.name}, {activeZone.state}{' '}
                <span className="tabular-nums font-sans font-extrabold">({activeZone.zip})</span>
              </p>
              <p className="text-xs font-bold text-ink/80 tabular-nums">
                Est. ETA: {activeZone.eta} · {businessConfig.hoursLabel}
              </p>
            </div>
          </div>

          <a
            href={externalMapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="nb-btn inline-flex h-9 items-center gap-1.5 rounded-xl bg-white px-3 text-xs font-extrabold text-ink hover:bg-canvas-cream whitespace-nowrap shrink-0"
          >
            <span>Open Map</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </div>

        {/* Map Canvas — Lazy-loaded only on visitor interaction */}
        <div className="relative h-[300px] sm:h-[360px] w-full bg-canvas-cream-soft">
          {mapLoaded ? (
            <>
              <div
                ref={mapContainerRef}
                className="h-full w-full z-0"
                aria-label={`Interactive coverage map for ${businessConfig.locationLabel}`}
              />
              {/* Bottom-left Legend Pill */}
              <div className="nb-badge-shadow pointer-events-none absolute bottom-3 left-3 z-[400] inline-flex items-center gap-2 rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-ink">
                <span
                  className="inline-block h-3.5 w-3.5 rounded-sm border-2 border-[#15803D] bg-[#22C55E]/40"
                  aria-hidden="true"
                />
                <span>{businessConfig.map.legendLabel}</span>
              </div>
            </>
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center bg-[#e8f5ec] relative overflow-hidden">
              {/* Simple stylized non-interactive SVG map silhouette */}
              <svg
                viewBox="0 0 600 320"
                className="pointer-events-none absolute inset-0 h-full w-full opacity-55"
                aria-hidden="true"
              >
                <path
                  d="M0 90 L600 130 M120 0 L190 320 M310 0 L285 320 M450 0 L510 320 M0 230 L600 190"
                  stroke="#b6d7c1"
                  strokeWidth="6"
                  fill="none"
                />
                <polygon
                  points="175,65 315,45 430,85 450,185 390,260 225,265 145,195 145,120"
                  fill="#22C55E"
                  fillOpacity="0.24"
                  stroke="#15803D"
                  strokeWidth="4"
                  strokeDasharray="10 6"
                />
              </svg>

              <div className="relative z-10 max-w-sm">
                <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border-[2.5px] border-ink bg-white shadow-[3px_3px_0_#141414]">
                  <MapIcon className="h-6 w-6 text-[#15803D]" aria-hidden="true" />
                </div>
                <h3 className="font-display text-lg sm:text-xl text-ink">
                  {businessConfig.serviceAreaHeadline}
                </h3>
                <p className="mt-1 text-xs sm:text-sm font-semibold text-ink/80">
                  Interactive map loads on click so this page stays fast on your phone.
                </p>
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="nb-btn mt-4 inline-flex h-11 items-center gap-2 rounded-xl bg-accent-yellow px-5 text-sm font-extrabold text-ink hover:bg-accent-yellow-hover whitespace-nowrap"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Load Interactive Map</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Static Areas We Serve Pill Graphics (non-clickable spans per style guide; zero footer spam) */}
      <div className="mt-6 text-center">
        <p className="font-display text-xs sm:text-sm uppercase tracking-wider text-brand-dark">
          Areas we serve
        </p>
        <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:gap-2.5">
          {businessConfig.staticAreasServed.map((area, idx) => (
            <span
              key={area}
              className={`nb-badge-shadow inline-flex items-center rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-bold text-ink select-none ${
                idx % 2 === 0 ? 'bg-accent-yellow' : 'bg-white'
              }`}
            >
              {area}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
