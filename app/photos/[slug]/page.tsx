import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getPhotoBySlug, getPhotoSlugs, getAllPhotos } from "@/lib/photos";
import MDXContent from "@/components/MDXContent";

interface PhotoPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPhotoSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PhotoPageProps): Promise<Metadata> {
  const { slug } = await params;
  const photo = getPhotoBySlug(slug);
  if (!photo) return {};
  return {
    title: photo.title,
    description: `${photo.title} · ${photo.location} · 拍摄于 ${photo.date}`,
    openGraph: {
      title: photo.title,
      description: `${photo.location} · ${photo.date}`,
      images: [photo.image],
    },
  };
}

export default async function PhotoPage({ params }: PhotoPageProps) {
  const { slug } = await params;
  const photo = getPhotoBySlug(slug);
  if (!photo) notFound();

  const allPhotos = getAllPhotos();
  const currentIdx = allPhotos.findIndex((p) => p.slug === slug);
  const prevPhoto = currentIdx > 0 ? allPhotos[currentIdx - 1] : null;
  const nextPhoto =
    currentIdx < allPhotos.length - 1 ? allPhotos[currentIdx + 1] : null;

  const exif = [
    { label: "相机", value: photo.camera },
    { label: "镜头", value: photo.lens },
    { label: "光圈", value: photo.aperture },
    { label: "快门", value: photo.shutter },
    { label: "ISO", value: photo.iso },
    { label: "焦距", value: photo.focalLength },
  ].filter((e) => e.value);

  return (
    <article className="max-w-[900px] mx-auto pt-28 pb-20 px-10
      max-md:pt-20 max-md:px-5">
      {/* Back link */}
      <Link
        href="/"
        className="inline-block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]
          tracking-wider no-underline mb-10 transition-colors"
      >
        &larr; 作品集
      </Link>

      {/* Full-width image */}
      <div className="mb-10 rounded-sm overflow-hidden bg-gray-100">
        <img
          src={`${photo.image}?w=1800`}
          alt={`${photo.title} · ${photo.location}`}
          className="w-full h-auto block"
        />
      </div>

      {/* Title & location */}
      <h1 className="font-serif text-2xl font-medium tracking-wider mb-1
        max-md:text-xl">
        {photo.title}
      </h1>
      <p className="text-[var(--color-text-muted)] text-sm tracking-wide mb-8">
        📍 {photo.location} · {photo.date}
      </p>

      {/* EXIF table */}
      {exif.length > 0 && (
        <div className="mb-10">
          <h2 className="font-sans text-xs text-[var(--color-text-muted)] tracking-wider uppercase mb-3">
            拍摄参数
          </h2>
          <div className="grid grid-cols-3 gap-y-1 gap-x-6 max-w-md max-sm:grid-cols-2">
            {exif.map((e) => (
              <div key={e.label} className="flex justify-between border-b border-[var(--color-divider)] py-2 text-sm">
                <span className="text-[var(--color-text-muted)] text-xs">{e.label}</span>
                <span className="font-serif tracking-wide">{e.value}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Story */}
      {photo.content && (
        <div className="border-t border-[var(--color-divider)] pt-10">
          <h2 className="font-sans text-xs text-[var(--color-text-muted)] tracking-wider uppercase mb-4">
            拍摄故事
          </h2>
          <MDXContent source={photo.content} />
        </div>
      )}

      {/* Prev / Next nav */}
      <nav className="flex justify-between mt-16 pt-10 border-t border-[var(--color-divider)]">
        {prevPhoto ? (
          <Link
            href={`/photos/${prevPhoto.slug}`}
            className="text-xs tracking-wider text-[var(--color-text-muted)]
              hover:text-[var(--color-text)] transition-colors no-underline"
          >
            &larr; {prevPhoto.title}
          </Link>
        ) : (
          <span />
        )}
        {nextPhoto ? (
          <Link
            href={`/photos/${nextPhoto.slug}`}
            className="text-xs tracking-wider text-[var(--color-text-muted)]
              hover:text-[var(--color-text)] transition-colors no-underline"
          >
            {nextPhoto.title} &rarr;
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </article>
  );
}
