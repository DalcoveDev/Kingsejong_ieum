import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { StoreProvider } from "@/lib/store";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    default: "Sejong Ieum — One real Korean conversation a week",
    template: "%s · Sejong Ieum",
  },
  description:
    "A practice layer for people already learning Korean at a King Sejong Institute, matched with approved Korean buddies. One real conversation a week, kind corrections, and daily practice between lessons.",
  openGraph: {
    title: "Sejong Ieum",
    description:
      "One real Korean conversation a week for King Sejong Institute learners, with kind corrections and a practice habit that lasts.",
    type: "website",
  },
  applicationName: "Sejong Ieum",
  keywords: [
    "Korean learning",
    "language exchange",
    "King Sejong Institute",
    "TOPIK",
    "speaking practice",
  ],
};

export const viewport: Viewport = {
  themeColor: "#FAF7F2",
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
          href="https://fonts.googleapis.com/css2?family=Gowun+Batang:wght@400;700&family=Inter:wght@400;500;600;700&family=Noto+Sans+KR:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
