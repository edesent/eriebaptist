import Image from "next/image";

const logoSrc = "/photos/erie-baptist-logo-white.jpg";

/** Use the emblem portion of the supplied lockup in compact navigation.
 * The original full artwork is displayed in the footer. */
export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 rounded-sm bg-white bg-no-repeat ${className}`}
      style={{
        backgroundImage: `url("${logoSrc}")`,
        backgroundSize: "130% auto",
        backgroundPosition: "center 18%",
      }}
    />
  );
}

export function Logo({
  className = "",
  markClass = "h-14 w-[70px]",
  tone = "light",
}: {
  className?: string;
  markClass?: string;
  tone?: "light" | "dark";
}) {
  if (tone === "dark") {
    return (
      <Image
        src={logoSrc}
        alt="Erie Baptist Church"
        width={1129}
        height={1200}
        sizes="144px"
        className={`h-36 w-auto rounded-sm bg-white ${className}`}
      />
    );
  }

  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <LogoMark className={markClass} />
      <span className="flex flex-col leading-none">
        <span className="display text-[1.15rem] sm:text-[1.35rem] font-bold tracking-[0.02em] text-navy">
          Erie Baptist
        </span>
        <span className="mt-[0.3em] text-[0.6rem] sm:text-[0.66rem] font-semibold uppercase tracking-[0.32em] text-gold">
          Church
        </span>
      </span>
    </span>
  );
}
