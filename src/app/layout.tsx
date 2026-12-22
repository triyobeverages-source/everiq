import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import "@/styles/base.css";

export const metadata: Metadata = {
  title: "Everiq — Perfectly Balanced, Thoughtfully Made",
  description:
    "Everiq makes mixers and sparkling drinks that complement what is in your glass instead of overpowering it. Tonic waters and ginger ale for coffee, mocktails, everyday refreshment and more.",
  icons: { icon: { url: "/favicon.svg", type: "image/svg+xml" } },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    // The "js" class is added before first paint (as in the original); suppressHydrationWarning
    // stops React complaining that <html> gained a class it did not render.
    <html lang="en-IN" data-astro-cid-z4jru4n3="" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js');" }} />
      </head>
      <body data-astro-cid-z4jru4n3="">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
