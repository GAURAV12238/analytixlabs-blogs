import { Metadata } from "next";
import { getAllPosts, getAllCategories } from "@/lib/mdx";
import BlogListClient from "./BlogListClient";
import ReadingProgress from "@/components/blog/ReadingProgress";

export const metadata: Metadata = {
  title: "Blog — Data Science, AI & Machine Learning Articles",
  description:
    "Browse 200+ expert articles on Data Science, Machine Learning, AI, career guides, interview prep, and more.",
};

export default function BlogPage() {
  const posts = getAllPosts();
  const categories = getAllCategories();

  return (
    <>
      <ReadingProgress />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
            The <span className="gradient-text">Blog</span>
          </h1>
          <p className="text-lg text-[var(--muted-foreground)] max-w-2xl mx-auto">
            Expert insights on Data Science, AI, Machine Learning, and career growth — written by industry professionals.
          </p>
        </div>

        {/* Client-side interactive filters */}
        <BlogListClient
          posts={posts}
          categories={categories}
        />
      </div>
    </>
  );
}
