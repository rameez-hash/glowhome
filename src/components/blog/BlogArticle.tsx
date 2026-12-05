import Link from "next/link";
import type { ReactNode } from "react";
import { getBlogArticle, type ArticleBlock } from "@/lib/blog-articles";

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\[\[[^\]]+\]\])/g);
  return parts.map((part, index) => {
    const match = part.match(/^\[\[([^|]+)\|([^\]]+)\]\]$/);
    if (!match) return <span key={index}>{part}</span>;
    return (
      <Link
        key={index}
        href={match[2]}
        className="text-brass-soft underline decoration-brass/30 underline-offset-4 transition-colors hover:text-brass hover:decoration-brass"
      >
        {match[1]}
      </Link>
    );
  });
}

function Block({ block }: { block: ArticleBlock }) {
  if (block.type === "h2") {
    return (
      <h2 className="font-[family-name:var(--font-display)] text-[1.85rem] tracking-tight text-ink md:text-[2.15rem]">
        {block.text}
      </h2>
    );
  }
  if (block.type === "h3") {
    return (
      <h3 className="font-[family-name:var(--font-display)] text-xl tracking-tight text-ink md:text-2xl">
        {block.text}
      </h3>
    );
  }
  if (block.type === "ul") {
    return (
      <ul className="list-disc space-y-2 pl-5">
        {block.items.map((item) => (
          <li key={item}>
            <RichText text={item} />
          </li>
        ))}
      </ul>
    );
  }
  return (
    <p>
      <RichText text={block.text} />
    </p>
  );
}

export function BlogArticle({ slug }: { slug: string }) {
  const blocks = getBlogArticle(slug);
  if (!blocks) return null;

  const nodes: ReactNode[] = [];
  let section: ArticleBlock[] = [];

  const flush = (key: string) => {
    if (section.length === 0) return;
    nodes.push(
      <section key={key} className="space-y-5">
        {section.map((block, index) => (
          <Block key={`${key}-${index}`} block={block} />
        ))}
      </section>,
    );
    section = [];
  };

  blocks.forEach((block, index) => {
    if (block.type === "h2" && section.length > 0) {
      flush(`s-${index}`);
    }
    section.push(block);
  });
  flush("end");

  return (
    <div className="prose-glow space-y-10 text-base leading-relaxed text-ink-muted md:text-[1.05rem]">
      {nodes}
    </div>
  );
}
