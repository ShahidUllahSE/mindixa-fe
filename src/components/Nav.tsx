"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";

const policyLinks = [
  {
    href: "/terms",
    label: "Terms & Conditions",
    icon: (
      <>
        <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
        <path d="M14 3v5h5M9 13h6M9 17h6" />
      </>
    ),
  },
  {
    href: "/privacy",
    label: "Privacy Policy",
    icon: (
      <>
        <path d="M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6z" />
        <path d="M9 12l2 2 4-4" />
      </>
    ),
  },
  {
    href: "/terms#refund-policy",
    label: "Refund Policy",
    icon: (
      <>
        <path d="M3 12a9 9 0 1 0 3-6.7" />
        <path d="M3 4v5h5" />
      </>
    ),
  },
  {
    href: "/faqs",
    label: "FAQs",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 .9-1 1.7M12 17h.01" />
      </>
    ),
  },
] as const;

const sectionHref = (hash: string) => `/${hash}`;

function ChevronDown() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

export default function Nav() {
  const menuId = useId();
  const ddMenuId = useId();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [ddOpen, setDdOpen] = useState(false);
  const ddRef = useRef<HTMLLIElement>(null);
  const ddBtnRef = useRef<HTMLButtonElement>(null);

  const closeAll = useCallback(() => {
    setMobileOpen(false);
    setDdOpen(false);
  }, []);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (ddRef.current && !ddRef.current.contains(e.target as Node)) {
        setDdOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setDdOpen(false);
        setMobileOpen(false);
        ddBtnRef.current?.focus();
      }
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      <div className={`nav-backdrop${mobileOpen ? " open" : ""}`} aria-hidden="true" onClick={closeAll} />
      <nav>
        <Link className="logo" href="/#top" onClick={closeAll}>
          <i />
          Mindexa
        </Link>
        <button
          type="button"
          className="nav-toggle"
          aria-expanded={mobileOpen}
          aria-controls={menuId}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          onClick={() => {
            setMobileOpen((o) => {
              if (o) setDdOpen(false);
              return !o;
            });
          }}
        >
          <span className="sr-only">{mobileOpen ? "Close menu" : "Open menu"}</span>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
            {mobileOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
        <ul id={menuId} className={`nav-links${mobileOpen ? " open" : ""}`}>
          <li>
            <Link href={sectionHref("#criclenz")} onClick={closeAll}>
              CricLenz
            </Link>
          </li>
          <li>
            <Link href={sectionHref("#fair")} onClick={closeAll}>
              Our promise
            </Link>
          </li>
          <li>
            <Link href={sectionHref("#about")} onClick={closeAll}>
              About
            </Link>
          </li>
          <li>
            <Link href={sectionHref("#contact")} onClick={closeAll}>
              Contact
            </Link>
          </li>
          <li ref={ddRef}>
            <button
              ref={ddBtnRef}
              className="dd-btn"
              type="button"
              aria-expanded={ddOpen}
              aria-haspopup="true"
              aria-controls={ddMenuId}
              onClick={(e) => {
                e.stopPropagation();
                setDdOpen((o) => !o);
              }}
            >
              Policies
              <ChevronDown />
            </button>
            <ul className={`dd-menu${ddOpen ? " open" : ""}`} id={ddMenuId}>
              {policyLinks.map((p) => (
                <li key={p.href}>
                  <Link href={p.href} onClick={closeAll}>
                    <span className="dd-ic">
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                        {p.icon}
                      </svg>
                    </span>
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </li>
        </ul>
      </nav>
    </>
  );
}