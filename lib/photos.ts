import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Photo {
  slug: string;
  title: string;
  location: string;
  date: string;
  camera?: string;
  lens?: string;
  aperture?: string;
  shutter?: string;
  iso?: string;
  focalLength?: string;
  series?: string;
  featured?: boolean;
  image: string;
  content: string; // raw MDX body for MDXRemote
}

const photosDir = path.join(process.cwd(), "content/photos");

function formatDate(d: unknown): string {
  if (d instanceof Date) return d.toISOString().split("T")[0];
  return String(d ?? "");
}

export function getAllPhotos(): Photo[] {
  const filenames = fs.readdirSync(photosDir);
  const photos = filenames
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const filePath = path.join(photosDir, filename);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);

      return {
        slug: (data.slug as string) || filename.replace(/\.mdx$/, ""),
        title: data.title as string,
        location: data.location as string,
        date: formatDate(data.date),
        camera: data.camera as string | undefined,
        lens: data.lens as string | undefined,
        aperture: data.aperture as string | undefined,
        shutter: data.shutter as string | undefined,
        iso: data.iso as string | undefined,
        focalLength: data.focalLength as string | undefined,
        series: data.series as string | undefined,
        featured: data.featured as boolean | undefined,
        image: data.image as string,
        content,
      } satisfies Photo;
    })
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

  return photos;
}

export function getPhotoBySlug(slug: string): Photo | null {
  try {
    const filePath = path.join(photosDir, `${slug}.mdx`);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);

    return {
      slug: slug,
      title: data.title as string,
      location: data.location as string,
      date: formatDate(data.date),
      camera: data.camera as string | undefined,
      lens: data.lens as string | undefined,
      aperture: data.aperture as string | undefined,
      shutter: data.shutter as string | undefined,
      iso: data.iso as string | undefined,
      focalLength: data.focalLength as string | undefined,
      series: data.series as string | undefined,
      featured: data.featured as boolean | undefined,
      image: data.image as string,
      content,
    } satisfies Photo;
  } catch {
    return null;
  }
}

export function getFeaturedPhotos(): Photo[] {
  return getAllPhotos().filter((p) => p.featured);
}

export function getPhotoSlugs(): string[] {
  return getAllPhotos().map((p) => p.slug);
}
