"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import Link from "next/link";

export default function Nav() {
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);

  const handleScroll = useCallback(() => {
    const y = window.scrollY;
    setHidden((prev) => {
      if (y > 200 && y > lastY.current + 6) return true;
      if (y < lastY.current - 6 || y < 100) return false;
      return prev;
    });
    lastY.current = y;
  }, []);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          handleScroll();
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [handleScroll]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-16 flex items-center justify-between px-10
        bg-white/85 backdrop-blur-xl border-b border-[#EBEBEB]
        transition-transform duration-400 ease-out
        ${hidden ? "-translate-y-full" : "translate-y-0"}
        max-sm:px-5`}
    >
      <Link
        href="/"
        className="font-serif text-[20px] font-medium tracking-wider text-[var(--color-text)] no-underline"
      >
        山海的帧
      </Link>
      <ul className="flex gap-8 list-none max-sm:hidden">
        <li>
          <Link
            href="/"
            className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors no-underline tracking-wider"
          >
            作品
          </Link>
        </li>
        <li>
          <Link
            href="/posts"
            className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors no-underline tracking-wider"
          >
            文章
          </Link>
        </li>
        <li>
          <Link
            href="/about"
            className="text-[13px] text-[var(--color-text-muted)] hover:text-[var(--color-text)] transition-colors no-underline tracking-wider"
          >
            关于
          </Link>
        </li>
      </ul>
    </nav>
  );
}
