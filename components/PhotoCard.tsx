"use client";

import { useEffect, useRef, useState } from "react";
import type { Photo } from "@/lib/photos";

interface PhotoCardProps {
  photo: Photo;
  index: number;
  onClick: () => void;
}

export default function PhotoCard({ photo, index, onClick }: PhotoCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);
  const [imgLoaded, setImgLoaded] = useState(false);
  const [visible, setVisible] = useState(false);

  // Intersection Observer for scroll reveal
  useEffect(() => {
    const el = cardRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1, rootMargin: "0px 0px -40px 0px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Lazy load image
  useEffect(() => {
    const img = imgRef.current;
    if (!img) return;
    const fullSrc = img.getAttribute("data-src");
    if (!fullSrc) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          const fullImg = new window.Image();
          fullImg.onload = () => {
            img.src = fullSrc;
            setImgLoaded(true);
            img.removeAttribute("data-src");
          };
          fullImg.src = fullSrc;
          observer.unobserve(img);
        }
      },
      { rootMargin: "300px" }
    );
    observer.observe(img);
    return () => observer.disconnect();
  }, []);

  const delay = `${(index % 8) * 0.06}s`;

  return (
    <div
      ref={cardRef}
      className={`masonry-card photo-card break-inside-avoid mb-4 rounded-sm overflow-hidden bg-white
        cursor-pointer relative
        ${visible ? "visible" : ""}`}
      style={{ transitionDelay: delay }}
      onClick={onClick}
    >
      <div className="relative overflow-hidden bg-gray-200 leading-[0]">
        <img
          ref={imgRef}
          src={`${photo.image}?w=40`}
          data-src={`${photo.image}?w=800`}
          alt={`${photo.title} · ${photo.location}`}
          className={`card-image w-full h-auto blur-up-img ${imgLoaded ? "loaded" : ""}`}
        />
      </div>
      <div className="card-info-overlay absolute bottom-0 left-0 right-0 pt-10 pb-4 px-5
        bg-gradient-to-t from-black/45 via-black/15 to-transparent
        text-white opacity-0 translate-y-2 transition-all duration-350 ease-out pointer-events-none">
        <div className="font-serif text-[15px] font-normal tracking-wider mb-[3px]">
          {photo.title}
        </div>
        <div className="text-xs font-light opacity-75 tracking-wider">
          📍 {photo.location}
        </div>
      </div>
    </div>
  );
}
