import Image from "next/image";
import { Button, SectionHeading } from "./ui";

export default function Welcome() {
  return (
    <section className="bg-paper py-20 sm:py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1fr_1.15fr] lg:gap-16">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-sm ring-1 ring-rule shadow-[0_30px_60px_-40px_rgba(13,56,102,0.55)]">
            <Image
              src="/photos/pastor-family-hd.png"
              alt="Pastor Andrew Hobelmann with his wife and five children"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>
        </div>

        <div>
          <SectionHeading
            align="left"
            eyebrow="A word from our pastor"
            title="Plan to be our guest."
          />
          <div className="prose-church mt-7 text-[1.04rem] text-body">
            <p>
              Make plans to visit us at one of our regularly scheduled services
              or a special meeting. We always consider it an honour for someone
              to choose to be in our services. We realise you have a choice.
            </p>
            <p>
              Our people are friendly and outgoing, and they will make you feel
              at home. If this website does not answer all your questions, then
              please call and let us help you.
            </p>
            <p>God bless you, and we hope to see you soon.</p>
          </div>
          <p className="script mt-6 text-3xl text-navy">Pastor Andrew Hobelmann</p>
          <p className="mt-1 text-sm text-muted">Pastor, Erie Baptist Church</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/about">Meet our church</Button>
            <Button href="/visit" variant="outline">
              What to expect
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
