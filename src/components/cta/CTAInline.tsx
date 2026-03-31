import Link from "next/link";

interface CTAInlineProps {
  text?: string;
  buttonText?: string;
  buttonLink?: string;
}

export default function CTAInline({
  text = "Want to dive deeper? Check out our comprehensive certification program.",
  buttonText = "Learn More →",
  buttonLink = "#courses",
}: CTAInlineProps) {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-4 p-5 rounded-xl bg-[var(--muted)] border border-[var(--border)] my-8 not-prose">
      <div className="flex items-center gap-2 flex-1">
        <span className="text-2xl">📚</span>
        <p className="text-sm text-[var(--foreground)] font-medium">{text}</p>
      </div>
      <Link
        href={buttonLink}
        className="btn-primary text-sm whitespace-nowrap !py-2.5 !px-5"
      >
        {buttonText}
      </Link>
    </div>
  );
}
