import Image from "next/image";
import Link from "next/link";
import { formatEventDate, type PublishedEvent } from "@/lib/event-calendar";

export default function EventCard({ event, past = false, showPhotos = false }: {
  event: PublishedEvent;
  past?: boolean;
  showPhotos?: boolean;
}) {
  return (
    <article id={showPhotos ? event.id : undefined} className="rounded-sm border border-rule bg-paper p-6 sm:p-8">
      <p className="text-sm font-semibold text-navy">
        <time dateTime={event.startDate}>{formatEventDate(event.startDate)}</time>
        {event.endDate !== event.startDate && (
          <> – <time dateTime={event.endDate}>{formatEventDate(event.endDate)}</time></>
        )}
      </p>
      <h3 className="display mt-3 text-2xl">{event.title}</h3>
      {showPhotos && event.poster && (
        <a href={event.poster.src} target="_blank" rel="noreferrer noopener"
          aria-label={`Open original banner for ${event.title}`} className="mt-5 block">
          <Image src={event.poster.src} alt={event.poster.alt} width={1672} height={941}
            sizes="(max-width: 896px) 100vw, 784px" className="h-auto w-full rounded-sm border border-rule" />
        </a>
      )}
      <p className="mt-3 text-sm text-muted">
        {event.time && <>{event.time} &nbsp;·&nbsp; </>}{event.location}
      </p>
      <p className="mt-4 whitespace-pre-line leading-relaxed text-body">
        {past ? event.recap || event.description : event.description}
      </p>
      {showPhotos && event.sourceUrl && (
        <a href={event.sourceUrl} target="_blank" rel="noreferrer noopener"
          className="mt-4 inline-block text-sm font-semibold text-navy underline decoration-gold-soft underline-offset-4 hover:decoration-navy">
          Original event announcement <span aria-hidden>↗</span>
        </a>
      )}
      {showPhotos && past && event.photos.length > 0 ? (
        <div className="mt-6 grid items-start gap-4 sm:grid-cols-2">
          {event.photos.map((photo) => (
            <figure key={photo.src} className="overflow-hidden rounded-sm border border-rule bg-cream">
              <a href={photo.src} target="_blank" rel="noreferrer noopener" aria-label={`Open full photo: ${photo.alt}`}>
                <Image src={photo.src} alt={photo.alt} width={1200} height={900}
                  sizes="(max-width: 640px) 100vw, 50vw" className="h-auto w-full" />
              </a>
              {photo.caption && <figcaption className="px-4 py-3 text-sm text-body">{photo.caption}</figcaption>}
            </figure>
          ))}
        </div>
      ) : !showPhotos && (
        <Link href={`/events#${event.id}`} className="mt-5 inline-block font-semibold text-navy underline decoration-gold-soft underline-offset-4 hover:decoration-navy">
          {past ? (event.photos.length ? "Photos & memories" : "Look back at this event") : "Event details"} <span aria-hidden>→</span>
        </Link>
      )}
    </article>
  );
}
