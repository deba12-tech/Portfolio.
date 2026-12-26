import type { Metadata } from "next";
import "@fontsource/poppins/latin-400.css";
import "@fontsource/poppins/latin-500.css";
import "@fontsource/poppins/latin-600.css";
import "@fontsource/poppins/latin-700.css";
import "@fontsource/anton/latin-400.css";
import "@fontsource/dm-mono/latin-400.css";
import "@fontsource/cormorant-garamond/latin-500-italic.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Debangan Roy — Designer & Developer",
  description: "Debangan Roy, creative developer and designer. A collection of interface design, frontend engineering, AI experiments, and independent projects.",
  keywords: ["Debangan Roy", "creative developer", "UI UX", "frontend developer", "design", "React", "TypeScript", "AI"],
  authors: [{ name: "Debangan Roy" }],
  openGraph: {
    title: "Debangan Roy — Designer & Developer",
    description: "Designing interfaces and building the systems behind them.",
    type: "website",
  },
  icons: { icon: "/editorial/mark.svg" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
