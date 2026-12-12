
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ayat Mulla | Computer Engineering Portfolio",

  description:
    "Portfolio of Ayat Mulla, Computer Engineering student at Mumbai University. Explore projects, technical skills and certifications.",

  keywords: [
    "Ayat Mulla",
    "Computer Engineering",
    "Developer Portfolio",
    "Next.js",
    "React",
    "Web Development",
    "Academic Projects",
  ],

  authors: [
    {
      name: "Ayat Mulla",
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
