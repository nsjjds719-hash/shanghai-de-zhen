import { getAllPhotos } from "@/lib/photos";
import MasonryGrid from "@/components/MasonryGrid";

export const dynamic = "force-static";

export default function HomePage() {
  const photos = getAllPhotos();

  return (
    <div className="max-w-[1400px] mx-auto pt-28 pb-20 px-10
      max-lg:pt-24 max-lg:px-7
      max-md:pt-20 max-md:px-4 max-sm:px-2.5">
      <MasonryGrid photos={photos} />
    </div>
  );
}
