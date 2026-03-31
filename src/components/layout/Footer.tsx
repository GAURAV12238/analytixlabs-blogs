import Link from "next/link";

const footerLinks = {
  Learning: [
    { label: "Data Science", href: "/blog?category=Data+Science" },
    { label: "Machine Learning", href: "/blog?category=Machine+Learning" },
    { label: "Generative AI", href: "/blog?category=Generative+AI" },
    { label: "Career Guides", href: "/blog?category=Career+Guide" },
  ],
  Resources: [
    { label: "Blog", href: "/blog" },
    { label: "Tutorials", href: "/blog?category=Tutorial" },
    { label: "Interview Prep", href: "/blog?category=Interview+Prep" },
    { label: "Roadmaps", href: "/blog?category=Roadmap" },
  ],
  Company: [
    { label: "About Us", href: "#about" },
    { label: "Contact", href: "#contact" },
    { label: "Careers", href: "#careers" },
    { label: "Privacy Policy", href: "#privacy" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-[var(--surface)] border-t border-[var(--border)] mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] flex items-center justify-center text-white font-bold text-lg">
                A
              </div>
              <span className="text-xl font-bold tracking-tight">
                Analyti<span className="gradient-text">X</span>Labs
              </span>
            </Link>
            <p className="text-[var(--muted-foreground)] text-sm leading-relaxed mb-6">
              India&apos;s leading data science &amp; AI training institute. Empowering professionals with cutting-edge skills since 2011.
            </p>
            {/* Social Icons */}
            <div className="flex gap-3">
              {["twitter", "linkedin", "youtube", "github"].map((social) => (
                <a
                  key={social}
                  href={`#${social}`}
                  className="w-10 h-10 rounded-lg bg-[var(--muted)] hover:bg-[var(--primary)] hover:text-white flex items-center justify-center transition-all text-[var(--muted-foreground)]"
                  aria-label={social}
                >
                  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2z" />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h3 className="font-semibold text-sm uppercase tracking-wider mb-4 text-[var(--foreground)]">
                {title}
              </h3>
              <ul className="space-y-3">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-[var(--muted-foreground)] hover:text-[var(--primary)] text-sm transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[var(--border)] mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-[var(--muted-foreground)]">
            © {new Date().getFullYear()} AnalytixLabs. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="#terms" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors">
              Terms
            </Link>
            <Link href="#privacy" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors">
              Privacy
            </Link>
            <Link href="#cookies" className="text-sm text-[var(--muted-foreground)] hover:text-[var(--primary)] transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
