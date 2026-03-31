"use client";

import { useEffect, useState } from "react";
import { TOCItem } from "@/lib/mdx";

interface TableOfContentsProps {
  items: TOCItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  const [activeId, setActiveId] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-100px 0px -80% 0px",
        threshold: 0,
      }
    );

    items.forEach((item) => {
      const element = document.getElementById(item.id);
      if (element) observer.observe(element);
    });

    return () => observer.disconnect();
  }, [items]);

  if (items.length === 0) return null;

  return (
    <nav
      id="table-of-contents"
      className="sticky top-28 max-h-[calc(100vh-140px)] overflow-y-auto"
      aria-label="Table of contents"
    >
      <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--foreground)] mb-4">
        On this page
      </h3>
      <ul className="space-y-1.5">
        {items.map((item) => (
          <li
            key={item.id}
            style={{ paddingLeft: item.level === 3 ? "16px" : "0px" }}
          >
            <a
              href={`#${item.id}`}
              className={`toc-link block text-sm py-1 transition-all ${
                activeId === item.id ? "active" : ""
              }`}
            >
              {item.text}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
