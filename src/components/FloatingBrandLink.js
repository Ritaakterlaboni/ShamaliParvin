"use client";

import Link from "next/link";

export default function FloatingBrandLink({ children }) {
  const handleClick = (event) => {
    if (window.location.pathname !== "/") return;

    const hero = document.getElementById("hero");
    if (!hero) return;

    event.preventDefault();
    const top = Math.max(0, hero.getBoundingClientRect().top + window.scrollY);
    window.scrollTo({ top, behavior: "smooth" });
    window.history.replaceState(null, "", "/");
  };

  return (
    <Link
      href="/#hero"
      aria-label="Back to home"
      className="fixed bottom-5 right-5 z-40"
      onClick={handleClick}
    >
      {children}
    </Link>
  );
}
