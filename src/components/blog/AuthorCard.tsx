export default function AuthorCard({ author }: { author: string }) {
  return (
    <div className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-6 sm:p-8 mt-12">
      <div className="flex flex-col sm:flex-row items-start gap-5">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
          {author.charAt(0)}
        </div>
        <div>
          <p className="text-xs uppercase tracking-wider text-[var(--muted-foreground)] font-semibold mb-1">
            Written by
          </p>
          <h3 className="text-lg font-bold mb-2">{author}</h3>
          <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
            A data science and AI expert at AnalytixLabs with years of hands-on experience in machine learning, deep learning, and analytics. Passionate about making complex concepts accessible to learners and professionals.
          </p>
          <div className="flex gap-2 mt-4">
            <a href="#twitter" className="text-xs text-[var(--primary)] hover:underline font-medium">Twitter</a>
            <span className="text-[var(--border)]">·</span>
            <a href="#linkedin" className="text-xs text-[var(--primary)] hover:underline font-medium">LinkedIn</a>
            <span className="text-[var(--border)]">·</span>
            <a href="#github" className="text-xs text-[var(--primary)] hover:underline font-medium">GitHub</a>
          </div>
        </div>
      </div>
    </div>
  );
}
