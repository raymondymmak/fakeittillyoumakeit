import type { Metadata } from "next";
import Link from "next/link";
import { Navigation } from "../components/navigation";
import { site } from "../lib/site";
import "@fontsource-variable/inter";
import "@fontsource-variable/fraunces";
import "@fontsource-variable/source-serif-4";
import "@fontsource-variable/source-serif-4/standard-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.title}` },
  description: `${site.subtitle} Raymond Mak’s UC Berkeley COLWRIT R4A writing portfolio, Fall 2026.`,
  authors: [{ name: site.author }],
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navigation />
        <main id="main-content">{children}</main>
        <footer>
          <div className="site-width footer-inner">
            <div>
              <Link href="/" className="footer-title">{site.title}</Link>
              <p>{site.author} · UC Berkeley · {site.course} · {site.term}</p>
            </div>
            <nav aria-label="Footer">
              <Link href="/reflection">Reflection</Link>
              <Link href="/works-cited">Works Cited</Link>
              <Link href="/about">About</Link>
            </nav>
          </div>
        </footer>
      </body>
    </html>
  );
}
