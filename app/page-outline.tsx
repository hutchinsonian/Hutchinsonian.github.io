"use client";

import { useEffect, useState } from "react";

type OutlineLink = { id: string; label: string };
type OutlineSection = OutlineLink & { children?: OutlineLink[] };

export default function PageOutline({ sections }: { sections: OutlineSection[] }) {
  const [activeId, setActiveId] = useState("top");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const links = sections.flatMap((section) => [section, ...(section.children ?? [])]);
    let frame = 0;
    const update = () => {
      let current = links[0].id;
      for (const link of links) {
        const target = document.getElementById(link.id);
        if (target && target.getBoundingClientRect().top <= 144) current = link.id;
      }
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        current = links[links.length - 1].id;
      }
      setActiveId(current);
    };
    const scheduleUpdate = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [sections]);

  const renderLink = (link: OutlineLink) => (
    <a
      className="outline-link"
      href={`#${link.id}`}
      aria-current={activeId === link.id ? "location" : undefined}
      onClick={() => {
        setActiveId(link.id);
        setExpanded(false);
      }}
    >
      {link.label}
    </a>
  );

  return (
    <aside
      className="page-outline"
      data-expanded={expanded}
      onKeyDown={(event) => {
        if (event.key === "Escape") setExpanded(false);
      }}
    >
      <p className="outline-title">On this page</p>
      <button
        className="outline-toggle"
        type="button"
        aria-expanded={expanded}
        aria-controls="page-outline-links"
        onClick={() => setExpanded(!expanded)}
      >
        On this page
        <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
          <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <nav className="outline-links" id="page-outline-links" aria-label="On this page">
        <ul className="outline-list">
          {sections.map((section) => (
            <li key={section.id}>
              {renderLink(section)}
              {section.children && (
                <ul className="outline-children">
                  {section.children.map((child) => <li key={child.id}>{renderLink(child)}</li>)}
                </ul>
              )}
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
