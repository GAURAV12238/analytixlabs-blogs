import { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getAllPosts, getPostBySlug, extractTOC, getRelatedPosts } from "@/lib/mdx";
import { generateBlogPostingSchema, generateBreadcrumbSchema } from "@/lib/schema";
import { mdxComponents } from "@/components/mdx/MDXComponents";
import ReadingProgress from "@/components/blog/ReadingProgress";
import TableOfContents from "@/components/blog/TableOfContents";
import Breadcrumbs from "@/components/blog/Breadcrumbs";
import ShareButtons from "@/components/blog/ShareButtons";
import AuthorCard from "@/components/blog/AuthorCard";
import RelatedPosts from "@/components/blog/RelatedPosts";
import CTASidebar from "@/components/cta/CTASidebar";
import NewsletterForm from "@/components/cta/NewsletterForm";

// SSG: pre-generate all paths
export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

// ISR: revalidate every hour
export const revalidate = 3600;

// Dynamic metadata
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return { title: "Post Not Found" };

  const { frontmatter } = post;
  return {
    title: frontmatter.title,
    description: frontmatter.description,
    keywords: frontmatter.tags,
    authors: [{ name: frontmatter.author }],
    openGraph: {
      title: frontmatter.title,
      description: frontmatter.description,
      type: "article",
      publishedTime: frontmatter.date,
      authors: [frontmatter.author],
      tags: frontmatter.tags,
      images: [
        {
          url: frontmatter.image,
          width: 1200,
          height: 630,
          alt: frontmatter.title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: frontmatter.title,
      description: frontmatter.description,
      images: [frontmatter.image],
    },
    alternates: {
      canonical: `/blog/${slug}`,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const { frontmatter, content, readTime } = post;
  const toc = extractTOC(content);
  const relatedPosts = getRelatedPosts(
    slug,
    frontmatter.category,
    frontmatter.tags
  );

  // Schema markup
  const blogSchema = generateBlogPostingSchema(frontmatter, slug, readTime);
  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Blog", url: "/blog" },
    { name: frontmatter.category, url: `/blog?category=${encodeURIComponent(frontmatter.category)}` },
    { name: frontmatter.title, url: `/blog/${slug}` },
  ]);

  return (
    <>
      {/* Schema markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <ReadingProgress />

      <article className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumbs */}
        <Breadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: frontmatter.category, href: `/blog?category=${encodeURIComponent(frontmatter.category)}` },
            { label: frontmatter.title },
          ]}
        />

        {/* Post Header */}
        <header className="max-w-3xl mb-10">
          {/* Category */}
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[var(--primary)] bg-[var(--primary)]/10 px-3 py-1.5 rounded-full mb-4">
            {frontmatter.category}
          </span>

          <h1 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-extrabold tracking-tight leading-[1.15] mb-5">
            {frontmatter.title}
          </h1>

          <p className="text-lg text-[var(--muted-foreground)] leading-relaxed mb-6">
            {frontmatter.description}
          </p>

          {/* Meta row */}
          <div className="flex flex-wrap items-center gap-4 text-sm text-[var(--muted-foreground)] pb-6 border-b border-[var(--border)]">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white text-xs font-bold">
                {frontmatter.author.charAt(0)}
              </div>
              <span className="font-medium text-[var(--foreground)]">
                {frontmatter.author}
              </span>
            </div>
            <span>·</span>
            <time dateTime={frontmatter.date}>
              {new Date(frontmatter.date).toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
              })}
            </time>
            <span>·</span>
            <span>📖 {readTime}</span>
            <div className="ml-auto hidden sm:block">
              <ShareButtons
                title={frontmatter.title}
                url={`https://analytixlabs.example.com/blog/${slug}`}
              />
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2 mt-4">
            {frontmatter.tags.map((tag) => (
              <span
                key={tag}
                className="text-xs bg-[var(--muted)] text-[var(--muted-foreground)] px-3 py-1.5 rounded-lg font-medium"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* Content + Sidebar */}
        <div className="flex gap-12 items-start">
          {/* Main Content */}
          <div className="flex-1 min-w-0">
            <div className="prose prose-lg max-w-none">
              <MDXRemote source={content} components={mdxComponents} />
            </div>

            {/* Mobile share buttons */}
            <div className="sm:hidden mt-8 pb-6 border-b border-[var(--border)]">
              <ShareButtons
                title={frontmatter.title}
                url={`https://analytixlabs.example.com/blog/${slug}`}
              />
            </div>

            {/* Author Card */}
            <AuthorCard author={frontmatter.author} />

            {/* Related Posts */}
            <RelatedPosts posts={relatedPosts} />
          </div>

          {/* Sidebar */}
          <aside className="hidden lg:block w-72 flex-shrink-0 sticky top-20 self-start z-10 space-y-8 max-h-[calc(100vh-5rem)] overflow-y-auto pb-4">
            <TableOfContents items={toc} />
            <CTASidebar />
            <NewsletterForm />
          </aside>
        </div>
      </article>
    </>
  );
}
