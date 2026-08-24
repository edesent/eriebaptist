import { site } from "@/lib/site";

const notes = [
  "The Book preached plainly, and the God of the Book worshipped honestly.",
  "Neighbours, families and strangers treated like they already belong here.",
  "Believers grounded to grow, equipped to serve, and sent out to share.",
];

export default function ValuesBand() {
  return (
    <section className="bg-navy py-16 text-cream sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <p className="text-center text-[0.72rem] font-bold uppercase tracking-[0.24em] text-gold-soft">
          What we are here for
        </p>
        <div className="mt-10 grid gap-10 sm:grid-cols-3 sm:gap-8">
          {site.values.map((v, i) => (
            <div key={v} className="text-center sm:text-left">
              <p className="display text-3xl text-cream sm:text-[2rem]">{v}</p>
              <span className="mt-4 block h-[2px] w-10 bg-gold mx-auto sm:mx-0" />
              <p className="mt-4 text-[0.97rem] leading-relaxed text-cream/75">
                {notes[i]}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
