import Link from "next/link";
import { BlogPost } from "@/lib/mdx";

interface BlogCardProps {
  post: BlogPost;
  index?: number;
}

export default function BlogCard({ post, index = 0 }: BlogCardProps) {
  const { frontmatter, slug, readTime } = post;

  return (
    <article
      className="card-hover group bg-[var(--card)] rounded-2xl overflow-hidden border border-[var(--border)]"
      style={{ animationDelay: `${index * 100}ms` }}
    >
      {/* Image */}
      <Link href={`/blog/${slug}`} className="block overflow-hidden aspect-[16/9] relative">
        <div className="w-full h-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <svg className="w-16 h-16 text-white/30" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
          </svg>
        </div>
        {/* Category Badge */}
        <span className="absolute top-4 left-4 bg-white/90 text-[var(--primary-dark)] text-xs font-semibold px-3 py-1.5 rounded-full backdrop-blur-sm">
          {frontmatter.category}
        </span>
      </Link>

      {/* Content */}
      <div className="p-6">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {frontmatter.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="text-xs text-[var(--muted-foreground)] bg-[var(--muted)] px-2.5 py-1 rounded-md font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Title */}
        <h2 className="text-lg font-bold leading-tight mb-2 group-hover:text-[var(--primary)] transition-colors line-clamp-2">
          <Link href={`/blog/${slug}`}>{frontmatter.title}</Link>
        </h2>

        {/* Description */}
        <p className="text-sm text-[var(--muted-foreground)] leading-relaxed line-clamp-2 mb-4">
          {frontmatter.description}
        </p>

        {/* Meta */}
        <div className="flex items-center justify-between pt-4 border-t border-[var(--border)]">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white text-xs font-bold">
              {frontmatter.author.charAt(0)}
            </div>
            <span className="text-xs text-[var(--muted-foreground)] font-medium">
              {frontmatter.author}
            </span>
          </div>
          <div className="flex items-center gap-3 text-xs text-[var(--muted-foreground)]">
            <span>{new Date(frontmatter.date).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
            <span>·</span>
            <span>{readTime}</span>
          </div>
        </div>
      </div>
    </article>
  );
}
