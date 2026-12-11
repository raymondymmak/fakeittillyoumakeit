import type { Metadata } from "next";
import { Navigation } from "../components/navigation";
import { site } from "../lib/site";
import "@fontsource-variable/inter";
import "@fontsource-variable/inter/wght-italic.css";
import "@fontsource-variable/fraunces";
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
          <p className="site-width footer-attribution">Raymond Mak · COLWRIT R4A</p>
        </footer>
      </body>
    </html>
  );
}
