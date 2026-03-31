import Link from "next/link";

interface CTABannerProps {
  title?: string;
  description?: string;
  buttonText?: string;
  buttonLink?: string;
  variant?: "primary" | "gradient";
}

export default function CTABanner({
  title = "Ready to Start Your Data Science Journey?",
  description = "Join 50,000+ professionals who have transformed their careers with our industry-leading certification programs.",
  buttonText = "Explore Programs →",
  buttonLink = "#courses",
  variant = "gradient",
}: CTABannerProps) {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl p-8 sm:p-10 my-10 not-prose ${
        variant === "gradient"
          ? "bg-gradient-to-br from-[var(--primary)] via-[var(--primary-dark)] to-[#7c3aed] text-white"
          : "bg-[var(--card)] border border-[var(--border)]"
      }`}
    >
      {/* Background decoration */}
      {variant === "gradient" && (
        <>
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        </>
      )}

      <div className="relative z-10 text-center max-w-2xl mx-auto">
        {/* Badge */}
        <span className={`inline-block text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full mb-4 ${
          variant === "gradient" ? "bg-white/20" : "bg-[var(--muted)] text-[var(--primary)]"
        }`}>
          🚀 Limited Seats Available
        </span>

        <h3 className={`text-2xl sm:text-3xl font-bold mb-3 ${
          variant === "gradient" ? "text-white" : "text-[var(--foreground)]"
        }`}>
          {title}
        </h3>

        <p className={`mb-6 text-base leading-relaxed ${
          variant === "gradient" ? "text-white/80" : "text-[var(--muted-foreground)]"
        }`}>
          {description}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            href={buttonLink}
            className={`inline-flex items-center px-7 py-3.5 rounded-xl font-semibold transition-all hover:scale-105 ${
              variant === "gradient"
                ? "bg-white text-[var(--primary-dark)] hover:bg-white/90 shadow-lg"
                : "btn-primary"
            }`}
          >
            {buttonText}
          </Link>
          <span className={`text-sm ${variant === "gradient" ? "text-white/60" : "text-[var(--muted-foreground)]"}`}>
            ✓ No credit card required
          </span>
        </div>

        {/* Social proof */}
        <div className={`mt-6 flex items-center justify-center gap-6 text-sm ${
          variant === "gradient" ? "text-white/60" : "text-[var(--muted-foreground)]"
        }`}>
          <span>⭐ 4.8/5 Rating</span>
          <span>👥 50,000+ Alumni</span>
          <span>🏆 Industry Ready</span>
        </div>
      </div>
    </div>
  );
}
