import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { CaseProvider } from "@/lib/case-state";
import "./globals.css";

export const metadata: Metadata = {
  title: "The Quiet Floor — A murder at the Ministry of Records",
  description:
    "An interactive murder mystery in eight chapters. A civil servant is found at the bottom of the archive stair, the Ministry calls it a fall, and an auditor has until Thursday to name the hand.",
  openGraph: {
    title: "The Quiet Floor",
    description:
      "A murder at the Ministry of Records, told in eight chapters and thirteen exhibits.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0D0C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Inter:wght@300;400;500;600&family=JetBrains+Mono:wght@400;500&family=Spectral:ital,wght@0,300;0,400;0,500;1,300;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <CaseProvider>{children}</CaseProvider>
      </body>
    </html>
  );
}
