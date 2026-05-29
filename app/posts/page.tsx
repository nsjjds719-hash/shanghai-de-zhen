import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "文章",
  description: "摄影攻略、装备分享和拍摄故事。",
};

export const dynamic = "force-static";

export default function PostsPage() {
  const posts = getAllPosts();

  return (
    <div className="max-w-[700px] mx-auto pt-28 pb-20 px-10
      max-md:pt-20 max-md:px-5">
      <h1 className="font-serif text-2xl font-medium tracking-wider mb-12
        max-md:text-xl max-md:mb-8">
        文章
      </h1>

      {posts.length === 0 ? (
        <p className="text-[var(--color-text-muted)] text-sm tracking-wide">
          还没有文章。
        </p>
      ) : (
        <div className="flex flex-col gap-10">
          {posts.map((post) => (
            <Link
              key={post.slug}
              href={`/posts/${post.slug}`}
              className="group no-underline block"
            >
              <article>
                {post.cover && (
                  <div className="mb-5 rounded-sm overflow-hidden bg-gray-100">
                    <img
                      src={`${post.cover}?w=1400`}
                      alt={post.title}
                      className="w-full h-auto block group-hover:scale-[1.02] transition-transform duration-500"
                    />
                  </div>
                )}
                <h2 className="font-serif text-lg font-medium tracking-wider mb-2
                  text-[var(--color-text)] group-hover:text-[var(--color-text-muted)] transition-colors
                  max-md:text-base">
                  {post.title}
                </h2>
                <p className="text-[var(--color-text-muted)] text-sm leading-relaxed tracking-wide mb-2">
                  {post.excerpt}
                </p>
                <time className="text-xs text-[var(--color-text-muted)] tracking-wider"
                  dateTime={post.date}>
                  {post.date}
                </time>
              </article>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
