import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <>
      <Navbar />
      <main className="flex flex-1 items-center bg-cream py-28">
        <div className="mx-auto max-w-xl px-6 text-center">
          <p className="eyebrow">Page not found</p>
          <h1 className="display mt-4 text-4xl sm:text-5xl">
            That page has moved on.
          </h1>
          <p className="mt-6 text-[1.05rem] leading-relaxed text-body">
            We could not find what you were looking for — but the door is still
            open on Sunday at 9:30.
          </p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <Button href="/">Back to the homepage</Button>
            <Button href="/visit" variant="outline">
              Plan a visit
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
