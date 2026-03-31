import CodeBlock from "./CodeBlock";
import Callout from "./Callout";
import FAQ, { FAQBox, FAQItem } from "./FAQ";
import YouTubeEmbed from "./YouTubeEmbed";
import CTABanner from "../cta/CTABanner";
import CTAInline from "../cta/CTAInline";
import LeadMagnet from "../cta/LeadMagnet";
import type { ReactNode, HTMLAttributes } from "react";

function slugify(text: string): string {
  return text
    .toString()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

/* eslint-disable @typescript-eslint/no-explicit-any */
export const mdxComponents: Record<string, any> = {
  // Headings with anchor IDs
  h2: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => {
    const text = typeof children === 'string' ? children : '';
    const id = slugify(text);
    return (
      <h2 id={id} {...props}>
        <a href={`#${id}`} className="no-underline hover:opacity-80">
          {children}
        </a>
      </h2>
    );
  },
  h3: ({ children, ...props }: HTMLAttributes<HTMLHeadingElement>) => {
    const text = typeof children === 'string' ? children : '';
    const id = slugify(text);
    return (
      <h3 id={id} {...props}>
        <a href={`#${id}`} className="no-underline hover:opacity-80">
          {children}
        </a>
      </h3>
    );
  },

  // Images with lazy loading
  img: ({ src, alt, ...props }: HTMLAttributes<HTMLImageElement> & { src?: string; alt?: string }) => (
    <figure className="my-8">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt || ""}
        loading="lazy"
        className="rounded-xl shadow-lg w-full"
        {...props}
      />
      {alt && (
        <figcaption className="text-sm text-center text-[var(--muted-foreground)] mt-3">
          {alt}
        </figcaption>
      )}
    </figure>
  ),

  // Links open external in new tab
  a: ({ href, children, ...props }: HTMLAttributes<HTMLAnchorElement> & { href?: string }) => {
    const isExternal = href?.startsWith("http");
    return (
      <a
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
        {...props}
      >
        {children}
      </a>
    );
  },

  // Pre/Code → CodeBlock
  pre: ({ children }: { children: ReactNode }) => {
    return <>{children}</>;
  },
  code: ({ children, className }: { children: ReactNode; className?: string }) => {
    const isBlock = className?.startsWith("language-");
    if (isBlock) {
      const lang = className?.replace("language-", "") || "";
      return <CodeBlock language={lang}>{String(children).trimEnd()}</CodeBlock>;
    }
    return <code className={className}>{children}</code>;
  },

  // Tables with overflow
  table: ({ children }: { children: ReactNode }) => (
    <div className="overflow-x-auto my-6 rounded-xl border border-[var(--border)]">
      <table className="min-w-full !my-0">{children}</table>
    </div>
  ),

  // Custom components
  Callout,
  FAQ,
  FAQBox,
  FAQItem,
  YouTube: YouTubeEmbed,
  CTA: CTABanner,
  CTAInline,
  LeadMagnet,
  CodeBlock,
};
