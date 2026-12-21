
import Image from "next/image";

export default function BrandLogo({
  size = 40,
  className = "",
  showRing = true,
  showTooltip = true,
}) {
  return (
    <span
      className={`group relative inline-flex shrink-0 items-center justify-center overflow-visible ${className}`}
    >
      <Image
        src="/images/logo/logo.png"
        alt="S monogram logo"
        width={size}
        height={size}
        className="h-full w-full rounded-xl object-contain"
        priority
      />

      {showTooltip && (
        <span
          className="
      pointer-events-none absolute right-full top-1/2 mr-3
      -translate-y-1/2 translate-x-2 opacity-0
      whitespace-nowrap rounded-md px-3 py-1.5
    text-xs font-semibold shadow-lg
    bg-[#1A1B20] text-white
    dark:bg-white dark:text-[#1A1B20]
    transition-all duration-200
    group-hover:translate-x-0 group-hover:opacity-100
    ">
          Click Me
        </span>
      )}
    </span>
  );
}
