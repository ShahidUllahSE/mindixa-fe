import type { Metadata, Viewport } from "next";
import Script from "next/script";
import ScrollReveal from "@/components/ScrollReveal";
import "./globals.css";

export const metadata: Metadata = {
  title: "Mindexa Technologies — We build and run CricLenz",
  description:
    "Mindexa builds and runs CricLenz: live cricket scores, ball-by-ball and stats, without the betting noise.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <Script id="js-enhance" strategy="beforeInteractive">
          {`document.documentElement.classList.add('js')`}
        </Script>
        <ScrollReveal />
        {children}
      </body>
    </html>
  );
}