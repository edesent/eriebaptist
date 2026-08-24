import Image from "next/image";
import { Button, SectionHeading } from "./ui";
import { missions } from "@/lib/site";

const total = missions.reduce((n, r) => n + r.people.length, 0);

export default function MissionsPreview() {
  return (
    <section className="bg-navy py-20 text-cream sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div>
          <SectionHeading
            align="left"
            tone="dark"
            eyebrow="Missions"
            title={
              <>
                A small church in Kansas,
                <br />
                praying for {total} missionaries
                <br />
                on six continents.
              </>
            }
          />
          <p className="mt-6 text-[1.03rem] leading-relaxed text-cream/80">
            Erie Baptist supports missionaries from Ontario to Uruguay, from
            Spain to Zambia, from Guam to the Philippines. Some of them we have
            prayed for by name for years. Their letters get read out loud here.
          </p>
          <div className="mt-8">
            <Button href="/missions" variant="gold">
              Meet our missionaries
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-sm">
            <Image
              src="/photos/missions-philippines-bible-club.jpg"
              alt="A missionary teaching a neighbourhood Bible club to children seated along a street in the Philippines"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <div className="relative col-span-2 aspect-[16/9] overflow-hidden rounded-sm">
            <Image
              src="/photos/missions-philippines-children.jpg"
              alt="Children gathered for a photo after a neighbourhood Bible club in the Philippines"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              className="object-cover"
            />
          </div>
          <p className="col-span-2 text-[0.78rem] uppercase tracking-[0.16em] text-cream/50">
            Bible club on the field — the Philippines
          </p>
        </div>
      </div>
    </section>
  );
}
