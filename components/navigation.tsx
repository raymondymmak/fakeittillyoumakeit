"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { projects, site } from "../lib/site";

const pages = [
  { href: "/reflection", text: "Reflection" },
  { href: "/works-cited", text: "Works Cited" },
  { href: "/about", text: "About" },
];

export function Navigation() {
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const [mobile, setMobile] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  useEffect(() => {
    const dismiss = (event: PointerEvent) => {
      if (!header.current?.contains(event.target as Node)) {
        setOpen(null);
        setMobile(false);
      }
    };
    document.addEventListener("pointerdown", dismiss);
    return () => document.removeEventListener("pointerdown", dismiss);
  }, []);

  function close() {
    setOpen(null);
    setMobile(false);
  }

  const navLink = (href: string, text: string) => (
    <Link className="nav-link" href={href} aria-current={pathname === href ? "page" : undefined} onClick={close}>{text}</Link>
  );

  return (
    <header
      ref={header}
      className="site-header"
      onKeyDown={(event) => {
        if (event.key !== "Escape") return;
        if (open) {
          header.current?.querySelector<HTMLButtonElement>(`[aria-controls="${open}-menu"]`)?.focus();
          setOpen(null);
        } else if (mobile) {
          toggle.current?.focus();
          setMobile(false);
        }
      }}
    >
      <div className="site-width header-inner">
        <Link href="/" className="masthead" aria-label={`${site.title} — home`} onClick={close}>
          {site.title}
        </Link>
        <button ref={toggle} className="mobile-toggle" type="button" aria-expanded={mobile} aria-controls="primary-navigation" onClick={() => {
          setMobile(!mobile);
          setOpen(null);
        }}>{mobile ? "Close" : "Menu"} <span aria-hidden="true">{mobile ? "×" : "☰"}</span></button>
        <nav id="primary-navigation" aria-label="Primary" className={`primary-nav ${mobile ? "is-open" : ""}`}>
          {navLink("/", "Home")}
          {projects.map((project) => {
            const base = `/${project.slug}`;
            return (
              <div key={project.slug} className="nav-group">
                <button type="button"
                  className={`nav-link ${pathname === base || pathname.startsWith(`${base}/`) ? "is-current" : ""}`}
                  aria-expanded={open === project.slug}
                  aria-controls={`${project.slug}-menu`}
                  onClick={() => setOpen(open === project.slug ? null : project.slug)}>
                  Project {project.numeral} <span className="chevron" aria-hidden="true" />
                </button>
                <div id={`${project.slug}-menu`} className="nav-dropdown" hidden={open !== project.slug}>
                  {navLink(base, "Final essay")}
                  {project.number === "01" && navLink(`${base}/original`, "Original draft")}
                  {navLink(`${base}/process`, "Process")}
                </div>
              </div>
            );
          })}
          {pages.map(({ href, text }) => <div key={href}>{navLink(href, text)}</div>)}
        </nav>
      </div>
    </header>
  );
}
