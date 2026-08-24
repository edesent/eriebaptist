"use client";

import { useState } from "react";
import { site } from "@/lib/site";

/** Click-to-load. A live Google Maps iframe hijacks page scroll on both
 *  desktop and mobile, so it only mounts once the visitor asks for it. */
export default function MapCard({ className = "" }: { className?: string }) {
  const [loaded, setLoaded] = useState(false);

  return (
    <div className={`relative overflow-hidden rounded-sm border border-rule bg-cream-deep ${className}`}>
      {loaded ? (
        <iframe
          src={site.mapEmbed}
          title={`Map to ${site.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-full w-full border-0"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setLoaded(true)}
          className="group flex h-full w-full flex-col items-center justify-center gap-3 px-6 py-14 text-center"
        >
          <svg viewBox="0 0 24 24" className="h-9 w-9 text-navy" fill="currentColor" aria-hidden>
            <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
          </svg>
          <span className="display text-lg">
            {site.street}, {site.city}, {site.stateCode}
          </span>
          <span className="text-[0.75rem] font-bold uppercase tracking-[0.16em] text-gold group-hover:text-navy">
            Tap to load the map
          </span>
        </button>
      )}
    </div>
  );
}
