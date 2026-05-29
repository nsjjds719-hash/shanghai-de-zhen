"use client";

import { useState } from "react";
import PhotoCard from "./PhotoCard";
import PhotoViewer from "./PhotoViewer";
import type { Photo } from "@/lib/photos";

interface MasonryGridProps {
  photos: Photo[];
}

export default function MasonryGrid({ photos }: MasonryGridProps) {
  const [viewerOpen, setViewerOpen] = useState(false);
  const [viewerIndex, setViewerIndex] = useState(0);

  const openViewer = (index: number) => {
    setViewerIndex(index);
    setViewerOpen(true);
  };

  const closeViewer = () => setViewerOpen(false);

  return (
    <>
      <div className="columns-4 gap-4 max-lg:columns-3 max-md:columns-2 max-sm:gap-2">
        {photos.map((photo, i) => (
          <PhotoCard
            key={photo.slug}
            photo={photo}
            index={i}
            onClick={() => openViewer(i)}
          />
        ))}
      </div>

      {viewerOpen && (
        <PhotoViewer
          photos={photos}
          initialIndex={viewerIndex}
          onClose={closeViewer}
        />
      )}
    </>
  );
}
