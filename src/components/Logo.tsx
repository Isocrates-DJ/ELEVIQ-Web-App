import Link from "next/link";

export function Logo({ href = "/", size = "default" }: { href?: string; size?: "default" | "lg" }) {
  const markHeight = size === "lg" ? "h-9" : "h-7";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-3"
      aria-label="Eleviq — Smart Systems. Real Impact."
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-mark.png"
        alt=""
        className={`${markHeight} w-auto transition group-hover:brightness-110`}
      />
      <div className="flex flex-col justify-center gap-[3px] leading-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/logo-wordmark%20ELEVIQ.PNG"
          alt="ELEVIQ"
          className={`w-auto object-contain transition group-hover:brightness-110 ${
            size === "lg" ? "h-7" : "h-5"
          }`}
        />
        <span
          className={`font-medium tracking-[0.18em] text-ink-300 transition group-hover:text-ink-100 ${
            size === "lg" ? "text-[0.6rem]" : "text-[0.5rem]"
          }`}
        >
          SMART SYSTEMS. REAL IMPACT.
        </span>
      </div>
    </Link>
  );
}

export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 48 40"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M3 5 L37 5 L43 11 L43 27 L37 33 L23 33 L17 39 L21 33 L3 33 Z M11 14 L27 14 L27 17 L14 17 L14 19 L22 19 L22 22 L14 22 L14 24 L27 24 L27 27 L11 27 Z"
      />
    </svg>
  );
}
