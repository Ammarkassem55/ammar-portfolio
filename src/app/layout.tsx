import type { Metadata } from "next";
import type { ReactNode } from "react";
import { IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const ibmPlexSans = IBM_Plex_Sans({
  variable: "--font-ibm-plex-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ammar-portfolio-omega-liart.vercel.app"),

  title: {
    default: "Ammar Qassem | Frontend Developer",
    template: "%s | Ammar Qassem",
  },

  description:
    "I'm Ammar Qassem, a Frontend Developer specializing in React.js, JavaScript, TypeScript, and Next.js. Explore my projects, skills, and experience.",

  keywords: [
    "Ammar Qassem",
    "Frontend Developer",
    "React Developer",
    "React.js",
    "JavaScript",
    "TypeScript",
    "Next.js",
    "Web Development",
    "Frontend Portfolio",
  ],

  authors: [
    {
      name: "Ammar Qassem",
    },
  ],

  creator: "Ammar Qassem",

  openGraph: {
    title: "Ammar Qassem | Frontend Developer",
    description:
      "Explore my portfolio and projects in Frontend Development using React.js and modern web technologies.",
    siteName: "Ammar Qassem Portfolio",
    type: "website",
    locale: "en_US",
  },

  twitter: {
    card: "summary_large_image",
    title: "Ammar Qassem | Frontend Developer",
    description:
      "Explore my portfolio and projects in Frontend Development using React.js and modern web technologies.",
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" className={ibmPlexSans.variable}>
      <body className="min-h-screen antialiased">{children}</body>
    </html>
  );
}
