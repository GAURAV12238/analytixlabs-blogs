import Link from "next/link";
import { getAllPosts, getAllCategories } from "@/lib/mdx";
import BlogCard from "@/components/blog/BlogCard";

export default function HomePage() {
  const posts = getAllPosts();
  const categories = getAllCategories();
  const featuredPost = posts.find((p) => p.frontmatter.featured) || posts[0];
  const recentPosts = posts.slice(0, 6);

  return (
    <>
      {/* ─── Hero Section ─── */}
      <section className="relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[var(--primary)]/5 via-transparent to-[var(--accent)]/5" />
        <div className="absolute top-20 left-10 w-72 h-72 bg-[var(--primary)]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-10 right-10 w-96 h-96 bg-[var(--accent)]/10 rounded-full blur-3xl" />

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28">
          <div className="text-center max-w-4xl mx-auto">
            <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--primary)] bg-[var(--primary)]/10 px-4 py-2 rounded-full mb-6">
              <span className="w-2 h-2 bg-[var(--primary)] rounded-full animate-pulse" />
              India&apos;s #1 Data Science Blog
            </span>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.15] mb-6">
              Learn{" "}
              <span className="gradient-text">Data Science</span>
              <br />
              from Industry Experts
            </h1>

            <p className="text-lg sm:text-xl text-[var(--muted-foreground)] max-w-2xl mx-auto mb-10 leading-relaxed">
              Tutorials, roadmaps, career guides, and interview prep — everything you need to break into Data Science, ML, and AI.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/blog" className="btn-primary text-base px-8 py-4">
                Browse All Articles →
              </Link>
              <Link
                href="#featured"
                className="btn-secondary text-base"
              >
                Featured Post ↓
              </Link>
            </div>

            {/* Stats */}
            <div className="mt-16 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {[
                { value: "200+", label: "Articles" },
                { value: "50K+", label: "Monthly Readers" },
                { value: "15+", label: "Categories" },
                { value: "4.8★", label: "Avg. Rating" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="text-2xl sm:text-3xl font-extrabold gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-sm text-[var(--muted-foreground)] mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ─── Featured Post ─── */}
      {featuredPost && (
        <section id="featured" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-1 h-8 bg-gradient-to-b from-[var(--primary)] to-[var(--accent)] rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-bold">Featured Article</h2>
          </div>

          <Link
            href={`/blog/${featuredPost.slug}`}
            className="block group"
          >
            <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl overflow-hidden card-hover">
              <div className="grid md:grid-cols-2 gap-0">
                {/* Image */}
                <div className="aspect-[16/10] md:aspect-auto bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center">
                  <svg className="w-24 h-24 text-white/20" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={0.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>

                {/* Content */}
                <div className="p-8 sm:p-10 flex flex-col justify-center">
                  <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] mb-3">
                    ⭐ Featured • {featuredPost.frontmatter.category}
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-bold mb-3 group-hover:text-[var(--primary)] transition-colors leading-tight">
                    {featuredPost.frontmatter.title}
                  </h3>
                  <p className="text-[var(--muted-foreground)] mb-5 leading-relaxed line-clamp-3">
                    {featuredPost.frontmatter.description}
                  </p>
                  <div className="flex items-center gap-4 text-sm text-[var(--muted-foreground)]">
                    <span>{featuredPost.frontmatter.author}</span>
                    <span>·</span>
                    <span>{new Date(featuredPost.frontmatter.date).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}</span>
                    <span>·</span>
                    <span>{featuredPost.readTime}</span>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </section>
      )}

      {/* ─── Categories ─── */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex items-center gap-3 mb-8">
          <div className="w-1 h-8 bg-gradient-to-b from-[var(--primary)] to-[var(--accent)] rounded-full" />
          <h2 className="text-2xl sm:text-3xl font-bold">Browse by Category</h2>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link
            href="/blog"
            className="px-5 py-2.5 rounded-xl bg-[var(--primary)] text-white text-sm font-semibold transition-all hover:scale-105"
          >
            All Posts
          </Link>
          {categories.map((cat) => (
            <Link
              key={cat}
              href={`/blog?category=${encodeURIComponent(cat)}`}
              className="px-5 py-2.5 rounded-xl bg-[var(--muted)] border border-[var(--border)] text-sm font-medium hover:bg-[var(--primary)] hover:text-white hover:border-transparent transition-all"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* ─── Recent Posts ─── */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-20">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <div className="w-1 h-8 bg-gradient-to-b from-[var(--primary)] to-[var(--accent)] rounded-full" />
            <h2 className="text-2xl sm:text-3xl font-bold">Recent Articles</h2>
          </div>
          <Link
            href="/blog"
            className="text-sm font-semibold text-[var(--primary)] hover:underline"
          >
            View all →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 stagger-children">
          {recentPosts.map((post, i) => (
            <BlogCard key={post.slug} post={post} index={i} />
          ))}
        </div>
      </section>

      {/* ─── Newsletter CTA ─── */}
      <section className="bg-gradient-to-br from-[var(--primary)] via-[var(--primary-dark)] to-[#7c3aed] py-20">
        <div className="max-w-2xl mx-auto px-4 text-center text-white">
          <span className="text-4xl mb-4 block">📩</span>
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Never Miss an Update
          </h2>
          <p className="text-lg text-white/70 mb-8">
            Join 12,000+ data professionals. Get weekly insights, tutorials, and career tips delivered to your inbox.
          </p>
          <form className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto">
            <input
              type="email"
              placeholder="your@email.com"
              className="flex-1 px-5 py-3.5 rounded-xl text-[var(--foreground)] bg-white text-sm focus:outline-none focus:ring-2 focus:ring-white/50"
            />
            <button
              type="submit"
              className="px-7 py-3.5 bg-white text-[var(--primary-dark)] font-bold rounded-xl hover:bg-white/90 transition-all text-sm whitespace-nowrap"
            >
              Subscribe →
            </button>
          </form>
          <p className="text-xs text-white/40 mt-4">
            No spam, unsubscribe anytime. We respect your privacy.
          </p>
        </div>
      </section>
    </>
  );
}
