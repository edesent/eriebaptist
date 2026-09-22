import { getEvents } from "@/lib/events";
import { services } from "@/lib/site";
import Image from "next/image";
import Link from "next/link";
import EventCard from "./EventCard";
import { Button, SectionHeading } from "./ui";

export default function EventsPreview() {
  const { upcoming, past } = getEvents();
  const latestPhoto = past[0]?.photos[0];

  return (
    <section id="events" className="border-y border-rule bg-paper py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
          <SectionHeading align="left" eyebrow="Life at Erie Baptist" title="Gather with us."
            intro="Weekly services, special meetings, and time together as a church family." />
          <Button href="/events" variant="outline" className="self-start shrink-0 sm:self-auto">All events</Button>
        </div>
        <div className="mt-10 rounded-sm border border-rule bg-cream p-6 sm:p-8">
          <h3 id="weekly-services" className="text-xs font-bold uppercase tracking-[0.18em] text-muted">Weekly service times</h3>
          <dl aria-labelledby="weekly-services" className="mt-6 grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
            {services.flatMap((block) => block.items.map((service) => (
              <div key={`${block.day}-${service.name}`}>
                <dt className="text-sm font-semibold text-navy">{service.name}</dt>
                <dd className="mt-2">
                  <span className="display block text-2xl tabular-nums">{service.time}</span>
                  <span className="mt-1 block text-sm text-muted">{block.day}</span>
                </dd>
              </div>
            )))}
          </dl>
        </div>
        <div className="mt-10 grid gap-8 lg:grid-cols-[1.5fr_1fr]">
          <div>
            <h3 className="mb-4 text-xs font-bold uppercase tracking-[0.18em] text-muted">Upcoming events</h3>
            <div className="space-y-4">
              {upcoming.length ? upcoming.slice(0, 3).map((event) => <EventCard key={event.id} event={event} />) : (
                <div className="rounded-sm border border-rule bg-cream p-6 sm:p-8">
                  <h4 className="display text-2xl">There is always a place for you on Sunday.</h4>
                  <p className="mt-4 leading-relaxed">Our next special events will be shared here. In the meantime, join us for worship and fellowship this week.</p>
                  <div className="mt-6"><Button href="/visit">Plan your visit</Button></div>
                </div>
              )}
            </div>
          </div>
          <aside className="rounded-sm bg-cream p-6 sm:p-8">
            <p className="eyebrow">Looking back</p>
            <h3 className="display mt-3 text-2xl">Moments worth remembering.</h3>
            <p className="mt-4 leading-relaxed">Revisit past gatherings through stories and photos from our church family.</p>
            {latestPhoto && (
              <Link href={`/events#${past[0].id}`} className="relative mt-5 block aspect-[4/3] overflow-hidden rounded-sm"
                aria-label={`View photos from ${past[0].title}`}>
                <Image src={latestPhoto.src} alt={latestPhoto.alt} fill
                  sizes="(min-width: 1024px) 365px, (min-width: 640px) 80vw, 100vw" className="object-cover" />
              </Link>
            )}
            {past.length > 0 && (
              <ul className="mt-5 space-y-3">
                {past.slice(0, 2).map((event) => (
                  <li key={event.id}>
                    <a href={`/events#${event.id}`} className="font-semibold text-navy underline decoration-gold-soft underline-offset-4 hover:decoration-navy">{event.title} <span aria-hidden>→</span></a>
                  </li>
                ))}
              </ul>
            )}
            <div className="mt-6"><Button href="/events#past-events" variant="outline">Past events &amp; photos</Button></div>
          </aside>
        </div>
      </div>
    </section>
  );
}
