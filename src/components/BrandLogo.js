import Image from "next/image";

export default function BrandLogo({ size = 40, className = "", showRing = true }) {
  return (
    <span
      className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-xl ${
        showRing ? "ring-1 ring-[#E5DFD5] dark:ring-[#272A33]" : ""
      } transition-transform duration-300 group-hover:scale-105 ${className}`}
      style={{ width: size, height: size }}
    >
      <Image
        src="/images/logo/logo.png"
        alt="S monogram logo"
        width={size}
        height={size}
        className="h-full w-full object-contain"
        priority
      />
    </span>
  );
}
