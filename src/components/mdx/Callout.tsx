import { ReactNode } from "react";

interface CalloutProps {
  type?: "info" | "warning" | "tip" | "note";
  title?: string;
  children: ReactNode;
}

const calloutStyles = {
  info: {
    bg: "bg-blue-50 dark:bg-blue-950/30",
    border: "border-blue-200 dark:border-blue-800",
    icon: "💡",
    iconBg: "bg-blue-100 dark:bg-blue-900/50",
    titleColor: "text-blue-800 dark:text-blue-300",
    defaultTitle: "Info",
  },
  warning: {
    bg: "bg-amber-50 dark:bg-amber-950/30",
    border: "border-amber-200 dark:border-amber-800",
    icon: "⚠️",
    iconBg: "bg-amber-100 dark:bg-amber-900/50",
    titleColor: "text-amber-800 dark:text-amber-300",
    defaultTitle: "Warning",
  },
  tip: {
    bg: "bg-emerald-50 dark:bg-emerald-950/30",
    border: "border-emerald-200 dark:border-emerald-800",
    icon: "✅",
    iconBg: "bg-emerald-100 dark:bg-emerald-900/50",
    titleColor: "text-emerald-800 dark:text-emerald-300",
    defaultTitle: "Tip",
  },
  note: {
    bg: "bg-purple-50 dark:bg-purple-950/30",
    border: "border-purple-200 dark:border-purple-800",
    icon: "📝",
    iconBg: "bg-purple-100 dark:bg-purple-900/50",
    titleColor: "text-purple-800 dark:text-purple-300",
    defaultTitle: "Note",
  },
};

export default function Callout({ type = "info", title, children }: CalloutProps) {
  const style = calloutStyles[type];

  return (
    <div
      className={`${style.bg} ${style.border} border rounded-xl p-5 my-6 not-prose`}
      role="alert"
    >
      <div className="flex items-start gap-3">
        <span className={`${style.iconBg} w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 text-base`}>
          {style.icon}
        </span>
        <div className="min-w-0">
          <p className={`${style.titleColor} font-semibold text-sm mb-1`}>
            {title || style.defaultTitle}
          </p>
          <div className="text-sm text-[var(--foreground)] leading-relaxed [&>p]:mb-2 [&>p:last-child]:mb-0">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
