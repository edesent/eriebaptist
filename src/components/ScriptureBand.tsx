import { site } from "@/lib/site";

export default function ScriptureBand() {
  return (
    <section className="relative overflow-hidden bg-cream-deep py-20 sm:py-24">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-24 mx-auto h-64 w-[40rem] rounded-full bg-gold-pale blur-3xl"
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center">
        <p className="script text-3xl text-gold sm:text-4xl">{site.theme}</p>
        <blockquote className="display mt-8 text-[1.6rem] leading-snug sm:text-[2.1rem]">
          “Behold, I will do a new thing; now it shall spring forth; shall ye not know it?
          I will even make a way in the wilderness, and rivers in the desert.”
        </blockquote>
        <cite className="mt-6 block text-[0.78rem] font-bold uppercase not-italic tracking-[0.22em] text-muted">
          Isaiah 43:19 &nbsp;·&nbsp; King James Bible
        </cite>
      </div>
    </section>
  );
}
