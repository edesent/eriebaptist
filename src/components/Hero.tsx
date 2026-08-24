import Image from "next/image";
import { Button } from "./ui";
import { site } from "@/lib/site";

const quickTimes = [
  { label: "Sunday School", time: "9:30 am" },
  { label: "Morning Worship", time: "10:30 am" },
  { label: "Evening Worship", time: "6:00 pm" },
  { label: "Wed. Bible Study", time: "7:00 pm" },
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-cream">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-56 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-gold-pale/60 blur-3xl"
      />
      <div className="relative mx-auto max-w-4xl px-6 pb-16 pt-16 text-center sm:pt-20">
        <p className="rise eyebrow">
          {site.city}, {site.state} &nbsp;·&nbsp; Independent Baptist
          <span className="hidden sm:inline">
            {" "}&nbsp;·&nbsp; King James Bible
          </span>
        </p>

        <p className="rise d1 script mt-5 text-3xl text-gold sm:text-4xl">
          {site.tagline}
        </p>

        <h1 className="rise d2 display mt-4 text-[2.35rem] leading-[1.1] sm:text-[3.4rem]">
          A place for you.
          <br />
          A people who care.
          <br />
          <span className="text-gold-bright">A God who loves you.</span>
        </h1>

        <p className="rise d3 mx-auto mt-7 max-w-xl text-[1.06rem] leading-relaxed text-body">
          We are a Baptist church on South Butler Street in Erie, Kansas —
          preaching that is rooted in the Bible, singing that honours the Lord,
          and a church family that will be glad you came.
        </p>

        <div className="rise d4 mt-9 flex flex-wrap items-center justify-center gap-3">
          <Button href="/visit">Plan your visit</Button>
          <Button href="/contact" variant="outline">
            Times &amp; directions
          </Button>
        </div>

        {/* Service times, right where a first-time visitor looks for them */}
        <dl className="rise d5 mx-auto mt-12 grid max-w-2xl grid-cols-2 gap-x-6 gap-y-5 border-t border-rule pt-8 sm:grid-cols-4">
          {quickTimes.map((t) => (
            <div key={t.label}>
              <dt className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-muted">
                {t.label}
              </dt>
              <dd className="display mt-1 text-xl tabular-nums">{t.time}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Their own church family. Kept full width and shallow-cropped from the
          ceiling down, so every face stays in frame. */}
      <figure className="m-0">
        <div className="relative aspect-[4/3] w-full sm:aspect-[1.7/1]">
          <Image
            src="/photos/church-family.jpg"
            alt="The Erie Baptist Church family gathered at the front of the sanctuary"
            fill
            priority
            sizes="100vw"
            className="object-cover object-[center_82%]"
          />
        </div>
        <figcaption className="bg-cream px-6 py-4 text-center text-[0.76rem] font-medium uppercase tracking-[0.18em] text-muted">
          Our church family &nbsp;·&nbsp; {site.street}, {site.city}, {site.stateCode}
        </figcaption>
      </figure>
    </section>
  );
}
