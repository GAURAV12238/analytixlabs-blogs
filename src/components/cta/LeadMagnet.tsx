interface LeadMagnetProps {
  title?: string;
  description?: string;
  buttonText?: string;
  fileType?: string;
}

export default function LeadMagnet({
  title = "Download the Complete Cheat Sheet",
  description = "Get the PDF version of this guide with additional examples, code snippets, and practice problems.",
  buttonText = "Download Free PDF",
  fileType = "PDF",
}: LeadMagnetProps) {
  return (
    <div className="bg-[var(--card)] border-2 border-dashed border-[var(--primary)] rounded-2xl p-6 sm:p-8 my-8 not-prose">
      <div className="flex flex-col sm:flex-row items-center gap-5">
        {/* Icon */}
        <div className="w-16 h-16 rounded-2xl bg-[var(--primary)]/10 flex items-center justify-center flex-shrink-0">
          <svg className="w-8 h-8 text-[var(--primary)]" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
          </svg>
        </div>

        {/* Content */}
        <div className="flex-1 text-center sm:text-left">
          <span className="text-xs font-bold uppercase tracking-wider text-[var(--primary)] mb-1 block">
            Free {fileType} Resource
          </span>
          <h3 className="text-lg font-bold mb-1">{title}</h3>
          <p className="text-sm text-[var(--muted-foreground)] leading-relaxed">
            {description}
          </p>
        </div>

        {/* Button */}
        <button className="btn-primary whitespace-nowrap flex items-center gap-2 animate-pulse-glow flex-shrink-0">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
          </svg>
          {buttonText}
        </button>
      </div>
    </div>
  );
}
