"use client";

import { ReactNode, Children, isValidElement } from "react";

// ─── Simple FAQ wrapper that works with MDX children ───
// Usage in MDX:
// <FAQBox>
//   <FAQItem question="What is X?">Answer text here</FAQItem>
//   <FAQItem question="What is Y?">Answer text here</FAQItem>
// </FAQBox>

interface FAQItemProps {
  question: string;
  children: ReactNode;
}

export function FAQItem({ question, children }: FAQItemProps) {
  return (
    <details className="faq-item bg-[var(--card)] border border-[var(--border)] rounded-xl overflow-hidden group">
      <summary className="flex items-center justify-between p-5 font-semibold text-base hover:bg-[var(--muted)] transition-colors cursor-pointer">
        <span className="pr-4">{question}</span>
        <svg
          className="faq-chevron w-5 h-5 text-[var(--muted-foreground)] flex-shrink-0"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </summary>
      <div className="px-5 pb-5 pt-0 text-[var(--muted-foreground)] leading-relaxed text-[0.95rem] border-t border-[var(--border)]">
        <div className="pt-4">{children}</div>
      </div>
    </details>
  );
}

interface FAQBoxProps {
  children: ReactNode;
}

export function FAQBox({ children }: FAQBoxProps) {
  // Extract question/answer pairs from children for schema
  const faqItems: { question: string; answer: string }[] = [];
  Children.forEach(children, (child) => {
    if (isValidElement<FAQItemProps>(child) && child.props.question) {
      faqItems.push({
        question: child.props.question,
        answer: typeof child.props.children === "string" ? child.props.children : "",
      });
    }
  });

  const schema = faqItems.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqItems.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  } : null;

  return (
    <section className="my-12 not-prose" id="faq-section">
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}

      <div className="flex items-center gap-3 mb-6">
        <div className="w-1 h-8 bg-gradient-to-b from-[var(--primary)] to-[var(--accent)] rounded-full" />
        <h2 className="text-2xl font-bold">Frequently Asked Questions</h2>
      </div>

      <div className="space-y-3">
        {children}
      </div>
    </section>
  );
}

// Legacy prop-based FAQ (for programmatic use)
interface FAQProps {
  items?: { question: string; answer: string }[];
}

export default function FAQ({ items }: FAQProps) {
  if (!items || !Array.isArray(items) || items.length === 0) {
    return null;
  }

  return (
    <FAQBox>
      {items.map((item, index) => (
        <FAQItem key={index} question={item.question}>
          {item.answer}
        </FAQItem>
      ))}
    </FAQBox>
  );
}
