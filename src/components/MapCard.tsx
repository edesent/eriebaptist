import { site } from "@/lib/site";

export default function MapCard({ className = "" }: { className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-sm border border-rule bg-cream-deep ${className}`}>
      <iframe
        src={site.mapEmbed}
        title={`Map to ${site.name}`}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="absolute inset-0 h-full w-full border-0"
        allowFullScreen
      />
    </div>
  );
}
