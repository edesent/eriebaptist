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
          “Therefore, my beloved brethren, be ye stedfast, unmoveable, always
          abounding in the work of the Lord, forasmuch as ye know that your
          labour is not in vain in the Lord.”
        </blockquote>
        <cite className="mt-6 block text-[0.78rem] font-bold uppercase not-italic tracking-[0.22em] text-muted">
          1 Corinthians 15:58 &nbsp;·&nbsp; King James Bible
        </cite>
      </div>
    </section>
  );
}
