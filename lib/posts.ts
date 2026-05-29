import fs from "fs";
import path from "path";
import matter from "gray-matter";

export interface Post {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  cover?: string;
  series?: string;
  tags?: string[];
  content: string;
}

const postsDir = path.join(process.cwd(), "content/posts");

function formatDate(d: unknown): string {
  if (d instanceof Date) return d.toISOString().split("T")[0];
  return String(d ?? "");
}

export function getAllPosts(): Post[] {
  const filenames = fs.readdirSync(postsDir);
  const posts = filenames
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const filePath = path.join(postsDir, filename);
      const raw = fs.readFileSync(filePath, "utf-8");
      const { data, content } = matter(raw);

      return {
        slug: (data.slug as string) || filename.replace(/\.mdx$/, ""),
        title: data.title as string,
        date: formatDate(data.date),
        excerpt: data.excerpt as string,
        cover: data.cover as string | undefined,
        series: data.series as string | undefined,
        tags: data.tags as string[] | undefined,
        content,
      } satisfies Post;
    })
    .sort(
      (a, b) =>
        new Date(b.date).getTime() - new Date(a.date).getTime()
    );

  return posts;
}

export function getPostBySlug(slug: string): Post | null {
  try {
    const filePath = path.join(postsDir, `${slug}.mdx`);
    const raw = fs.readFileSync(filePath, "utf-8");
    const { data, content } = matter(raw);

    return {
      slug: slug,
      title: data.title as string,
      date: formatDate(data.date),
      excerpt: data.excerpt as string,
      cover: data.cover as string | undefined,
      series: data.series as string | undefined,
      tags: data.tags as string[] | undefined,
      content,
    } satisfies Post;
  } catch {
    return null;
  }
}

export function getPostSlugs(): string[] {
  return getAllPosts().map((p) => p.slug);
}
