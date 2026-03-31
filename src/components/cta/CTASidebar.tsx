import Link from "next/link";

export default function CTASidebar() {
  return (
    <div className="bg-gradient-to-br from-[var(--primary)] to-[#7c3aed] rounded-2xl p-6 text-white">
      <div className="text-center">
        <span className="text-3xl mb-3 block">🎯</span>
        <h3 className="text-lg font-bold mb-2">Free Career Guide</h3>
        <p className="text-sm text-white/70 mb-5 leading-relaxed">
          Download our 2026 Data Science Career Roadmap PDF — completely free!
        </p>
        <Link
          href="#download"
          className="block w-full bg-white text-[var(--primary-dark)] font-semibold py-3 px-5 rounded-xl text-sm hover:bg-white/90 transition-all hover:scale-[1.02]"
        >
          Download Free PDF →
        </Link>
        <p className="text-xs text-white/40 mt-3">Join 12,000+ subscribers</p>
      </div>
    </div>
  );
}
