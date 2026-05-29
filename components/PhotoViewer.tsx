"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import type { Photo } from "@/lib/photos";

interface PhotoViewerProps {
  photos: Photo[];
  initialIndex: number;
  onClose: () => void;
}

export default function PhotoViewer({
  photos,
  initialIndex,
  onClose,
}: PhotoViewerProps) {
  const [index, setIndex] = useState(initialIndex);
  const [chromeVisible, setChromeVisible] = useState(true);
  const [imgReady, setImgReady] = useState(false);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const photo = photos[index];

  const resetAutoHide = useCallback(() => {
    setChromeVisible(true);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setChromeVisible(false), 3000);
  }, []);

  const navigate = useCallback(
    (dir: number) => {
      setImgReady(false);
      setIndex((prev) => (prev + dir + photos.length) % photos.length);
      resetAutoHide();
    },
    [photos.length, resetAutoHide]
  );

  // Keyboard
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      switch (e.key) {
        case "Escape": onClose(); break;
        case "ArrowLeft": navigate(-1); break;
        case "ArrowRight": navigate(1); break;
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, navigate]);

  // Lock body scroll
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // Init auto-hide
  useEffect(() => {
    resetAutoHide();
  }, [resetAutoHide]);

  // Touch swipe
  const touchStartX = useRef(0);
  const touchStartY = useRef(0);

  return (
    <div
      className="fixed inset-0 z-[1000] bg-black flex items-center justify-center
        animate-fade-in"
      onMouseMove={resetAutoHide}
      onTouchStart={(e) => {
        touchStartX.current = e.touches[0].clientX;
        touchStartY.current = e.touches[0].clientY;
      }}
      onTouchEnd={(e) => {
        const dx = e.changedTouches[0].clientX - touchStartX.current;
        const dy = e.changedTouches[0].clientY - touchStartY.current;
        if (Math.abs(dx) > Math.abs(dy) && Math.abs(dx) > 50) {
          navigate(dx < 0 ? 1 : -1);
        }
      }}
      onClick={(e) => {
        // Click on background → next photo; buttons handle their own clicks
        if (e.target === e.currentTarget) navigate(1);
      }}
    >
      {/* Chrome layer */}
      <div
        className={`absolute inset-0 pointer-events-none transition-opacity duration-500
          ${chromeVisible ? "opacity-100" : "opacity-0"}`}
      >
        {/* Counter */}
        <span className="absolute top-8 left-10 text-white/50 text-xs tracking-wider tabular-nums
          max-md:top-5 max-md:left-5">
          {index + 1} / {photos.length}
        </span>

        {/* Close */}
        <button
          className="absolute top-6 right-7 w-11 h-11 rounded-full bg-white/8 border-0
            text-white text-[22px] leading-[44px] text-center cursor-pointer
            pointer-events-auto transition-colors hover:bg-white/18
            max-md:top-4 max-md:right-4 font-[inherit]"
          onClick={(e) => { e.stopPropagation(); onClose(); }}
          aria-label="关闭"
        >
          &times;
        </button>

        {/* Prev / Next */}
        <button
          className="absolute top-1/2 -translate-y-1/2 left-6 w-12 h-12 rounded-full
            bg-white/8 border-0 text-white text-xl cursor-pointer
            pointer-events-auto transition-colors hover:bg-white/18
            max-md:w-10 max-md:h-10 max-md:text-base max-md:left-3
            flex items-center justify-center font-[inherit]"
          onClick={(e) => { e.stopPropagation(); navigate(-1); }}
          aria-label="上一张"
        >
          &lsaquo;
        </button>
        <button
          className="absolute top-1/2 -translate-y-1/2 right-6 w-12 h-12 rounded-full
            bg-white/8 border-0 text-white text-xl cursor-pointer
            pointer-events-auto transition-colors hover:bg-white/18
            max-md:w-10 max-md:h-10 max-md:text-base max-md:right-3
            flex items-center justify-center font-[inherit]"
          onClick={(e) => { e.stopPropagation(); navigate(1); }}
          aria-label="下一张"
        >
          &rsaquo;
        </button>

        {/* Info bar */}
        <div className="absolute bottom-0 left-0 right-0 pt-8 pb-7 px-10 text-center pointer-events-none">
          <div className="font-serif text-lg text-white font-normal tracking-wider mb-[3px]">
            {photo.title}
          </div>
          <div className="text-[13px] text-white/60 font-light tracking-wider">
            📍 {photo.location}
          </div>
          <div className="flex gap-2 justify-center mt-3">
            {photos.map((_, i) => (
              <span
                key={i}
                className={`w-[6px] h-[6px] rounded-full transition-all duration-300
                  ${i === index ? "bg-white scale-[1.4]" : "bg-white/30"}`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Image */}
      <div className="flex items-center justify-center w-full h-full p-10 max-md:p-6">
        <img
          src={`${photo.image}?w=2400`}
          alt={`${photo.title} · ${photo.location}`}
          className={`max-w-[92vw] max-h-[90vh] object-contain select-none
            transition-all duration-400 ease-out
            max-md:max-w-[96vw] max-md:max-h-[85vh]
            ${imgReady ? "opacity-100 scale-100" : "opacity-0 scale-95"}`}
          onLoad={() => setImgReady(true)}
        />
      </div>

    </div>
  );
}
