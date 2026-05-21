import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "BESTIE_VISUALS — Editing | Designing | Creating",
  description: "Professional photo, video, thumbnail, logo & card design by Bestie Visuals Studio."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-ink-grad min-h-screen">{children}</body>
    </html>
  );
}
