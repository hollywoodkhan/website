import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Production Design Studio — Selected Work",
  description: "Production design, art direction and world building for film, commercial and music.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
