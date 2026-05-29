import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Link from "next/link";
import { getPostBySlug, getPostSlugs } from "@/lib/posts";
import MDXContent from "@/components/MDXContent";

interface PostPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return getPostSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    openGraph: {
      title: post.title,
      description: post.excerpt,
      images: post.cover ? [post.cover] : [],
    },
  };
}

export default async function PostPage({ params }: PostPageProps) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="max-w-[700px] mx-auto pt-28 pb-20 px-10
      max-md:pt-20 max-md:px-5">
      <Link
        href="/posts"
        className="inline-block text-xs text-[var(--color-text-muted)] hover:text-[var(--color-text)]
          tracking-wider no-underline mb-10 transition-colors"
      >
        &larr; 文章列表
      </Link>

      <h1 className="font-serif text-2xl font-medium tracking-wider mb-3
        max-md:text-xl">
        {post.title}
      </h1>
      <div className="flex flex-wrap gap-4 text-xs text-[var(--color-text-muted)] tracking-wider mb-10">
        <time dateTime={post.date}>{post.date}</time>
        {post.tags?.map((tag) => (
          <span key={tag} className="text-[var(--color-text-muted)]/70">#{tag}</span>
        ))}
      </div>

      {post.cover && (
        <div className="mb-10 rounded-sm overflow-hidden bg-gray-100">
          <img
            src={`${post.cover}?w=1400`}
            alt={post.title}
            className="w-full h-auto block"
          />
        </div>
      )}

      <MDXContent source={post.content} />

      <div className="mt-16 pt-10 border-t border-[var(--color-divider)]">
        <Link
          href="/posts"
          className="text-xs tracking-wider text-[var(--color-text-muted)]
            hover:text-[var(--color-text)] transition-colors no-underline"
        >
          &larr; 返回文章列表
        </Link>
      </div>
    </article>
  );
}
