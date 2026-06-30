import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "./providers";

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
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
