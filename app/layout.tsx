import type { Metadata } from "next";
import "./globals.css";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Debangan Roy — Developer",
  description:
    "Debangan Roy. B.Tech CSE student building full-stack apps, AI-powered tools, and browser extensions. Based in India.",
  keywords: ["Debangan Roy", "developer", "portfolio", "React", "TypeScript", "Next.js", "AI"],
  authors: [{ name: "Debangan Roy" }],
  openGraph: {
    title: "Debangan Roy — Developer",
    description: "Developer who loves turning ideas into real products.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Syne:wght@400;500;600;700;800&family=Inter:wght@300;400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="noise">
        <CustomCursor />
        {children}
      </body>
    </html>
  );
}
