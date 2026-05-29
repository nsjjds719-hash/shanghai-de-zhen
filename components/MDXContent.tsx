import { MDXRemote } from "next-mdx-remote/rsc";

interface MDXContentProps {
  source: string;
}

export default function MDXContent({ source }: MDXContentProps) {
  return (
    <div className="prose prose-neutral max-w-none
      prose-headings:font-serif prose-headings:font-medium prose-headings:tracking-wide
      prose-p:text-[var(--color-text)] prose-p:leading-relaxed prose-p:tracking-wide
      prose-strong:text-[var(--color-text)]
      prose-img:rounded-sm
      prose-table:text-sm prose-table:w-full
      prose-th:font-normal prose-th:text-left prose-th:text-[var(--color-text-muted)] prose-th:font-sans
      prose-td:font-serif
      [&_table]:border-collapse
      [&_th]:py-2 [&_th]:pr-4 [&_th]:border-b [&_th]:border-[var(--color-divider)]
      [&_td]:py-2 [&_td]:pr-4 [&_td]:border-b [&_td]:border-[var(--color-divider)]">
      <MDXRemote source={source} />
    </div>
  );
}
