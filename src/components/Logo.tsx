import Link from "next/link";

export function Logo({ href = "/", size = "default" }: { href?: string; size?: "default" | "lg" }) {
  const markHeight = size === "lg" ? "h-9" : "h-7";
  const wordHeight = size === "lg" ? "h-9" : "h-7";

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
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/logo-wordmark.png"
        alt="ELEVIQ — Smart Systems. Real Impact."
        className={`${wordHeight} w-auto transition group-hover:brightness-110`}
      />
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
