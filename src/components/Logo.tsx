import Link from "next/link";

export function Logo({ href = "/", size = "default" }: { href?: string; size?: "default" | "lg" }) {
  const dim = size === "lg" ? "h-9 w-11" : "h-7 w-[34px]";
  const textSize = size === "lg" ? "text-lg" : "text-base";

  return (
    <Link
      href={href}
      className="group inline-flex items-center gap-2.5 font-semibold tracking-tight"
      aria-label="Eleviq"
    >
      <span className={`${dim} text-accent transition group-hover:text-accent-soft`}>
        <LogoMark className="h-full w-full" />
      </span>
      <span className={`${textSize} text-ink-50`}>
        ELEVIQ
      </span>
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
