import Image from "next/image";
import { Button } from "./ui";
import { site } from "@/lib/site";

export default function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-navy-ink">
      <Image
        src="/photos/church-family.jpg"
        alt="The Erie Baptist Church family gathered at the front of the sanctuary"
        fill
        preload
        sizes="100vw"
        className="object-cover object-[center_82%]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-navy-ink/80 lg:bg-[linear-gradient(90deg,rgba(8,28,49,0.95)_0%,rgba(8,28,49,0.85)_35%,rgba(8,28,49,0.35)_70%,rgba(8,28,49,0.18)_100%)] lg:bg-transparent"
      />
      <div aria-hidden className="pointer-events-none absolute inset-0 bg-linear-to-t from-navy-ink/55 via-transparent to-transparent" />
      <div className="relative mx-auto flex min-h-[40rem] max-w-7xl items-center px-6 py-20 sm:min-h-[44rem] sm:py-24 lg:min-h-[47rem]">
        <div className="max-w-xl">
          <p className="rise eyebrow text-gold-soft">
            {site.city}, {site.state} &nbsp;·&nbsp; Independent Baptist
            <span className="hidden sm:inline">
              {" "}&nbsp;·&nbsp; King James Bible
            </span>
          </p>

          <p className="rise d1 script mt-5 text-3xl text-gold-soft sm:text-4xl">
            {site.tagline}
          </p>

          <h1 className="rise d2 display mt-4 text-[2.2rem] leading-[1.1] text-cream sm:text-[3.15rem]">
            A place for you.
            <br />
            A people who care.
            <br />
            <span className="text-gold-soft">A God who loves you.</span>
          </h1>

          <p className="rise d3 mt-6 max-w-lg text-[1.06rem] leading-relaxed text-cream/90">
            We are a Baptist church on South Butler Street in Erie, Kansas —
            preaching that is rooted in the Bible, singing that honours the Lord,
            and a church family that will be glad you came.
          </p>

          <div className="rise d4 mt-7 flex flex-wrap items-center gap-3">
            <Button href="/visit" variant="gold">Plan your visit</Button>
            <Button href="/contact" variant="ghostLight">
              Times &amp; directions
            </Button>
          </div>
        </div>
      </div>
      <p className="relative mx-auto max-w-7xl px-6 pb-6 text-[0.68rem] font-medium uppercase tracking-[0.16em] text-cream/75 lg:text-right">
        Our church family &nbsp;·&nbsp; {site.city}, {site.state}
      </p>
    </section>
  );
}
