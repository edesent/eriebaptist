import Image from "next/image";
import { Button } from "./ui";
import MapCard from "./MapCard";
import { services, site } from "@/lib/site";

export default function FindUs({ showTimes = true }: { showTimes?: boolean }) {
  return (
    <section className="bg-cream py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-10 lg:grid-cols-[1.05fr_1fr] lg:gap-14">
          <div>
            <p className="eyebrow">Come and see</p>
            <h2 className="display mt-3 text-3xl sm:text-4xl">
              You will find us on South Butler Street.
            </h2>
            <div className="rule-diamond mt-5 max-w-[8rem]">
              <span className="h-2 w-2 rotate-45 bg-gold" />
            </div>
            <p className="mt-6 text-[1.03rem] leading-relaxed text-body">
              The white building with the brown roof, a block off the highway in
              downtown Erie. There is room to park right out front, and someone
              will be at the door.
            </p>

            <div className={`mt-8 grid gap-8 ${showTimes ? "sm:grid-cols-2" : ""}`}>
              <div>
                <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-muted">
                  Address
                </h3>
                <address className="mt-3 text-[1.02rem] not-italic leading-relaxed text-ink">
                  {site.street}
                  <br />
                  {site.city}, {site.state} {site.zip}
                </address>
                <p className="mt-3">
                  <a
                    href={`tel:${site.phoneHref}`}
                    className="display text-xl text-navy hover:text-gold"
                  >
                    {site.phone}
                  </a>
                </p>
              </div>
              {showTimes && (
              <div>
                <h3 className="text-[0.72rem] font-bold uppercase tracking-[0.2em] text-muted">
                  Times of services
                </h3>
                <dl className="mt-3 space-y-2 text-[0.95rem]">
                  {services.map((block) => (
                    <div key={block.day}>
                      <dt className="font-semibold text-ink">{block.day}</dt>
                      {block.items.map((s) => (
                        <dd key={s.name} className="flex justify-between gap-3 text-body">
                          <span>{s.name}</span>
                          <span className="tabular-nums text-navy">{s.time}</span>
                        </dd>
                      ))}
                    </div>
                  ))}
                </dl>
              </div>
              )}
            </div>

            <div className="mt-9 flex flex-wrap gap-3">
              <Button href={site.mapsUrl} external>
                Get directions
              </Button>
              <Button href="/contact" variant="outline">
                Send us a message
              </Button>
            </div>
          </div>

          <div className="space-y-4">
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
              <Image
                src="/photos/church-exterior.jpg"
                alt={`The white clapboard building of ${site.name} on a clear summer day`}
                fill
                sizes="(max-width: 1024px) 100vw, 48vw"
                className="object-cover"
              />
            </div>
            <MapCard className="aspect-[16/10]" />
          </div>
        </div>
      </div>
    </section>
  );
}
