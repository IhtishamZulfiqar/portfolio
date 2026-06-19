import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "./components/ThemeProvider";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Hafiz Ihtisham Zulfiqar - Full-Stack Engineer",
  description: "Full-Stack Engineer specializing in Django, Next.js, Stripe metered billing, Azure, and OAuth integrations. Based in Lahore, Pakistan.",
  keywords: ["Full-Stack Engineer", "Django", "Next.js", "Stripe", "Azure", "OAuth", "Pakistan"],
  icons: {
    icon: "/icon",
    apple: "/apple-icon",
  },
  openGraph: {
    title: "Hafiz Ihtisham Zulfiqar - Full-Stack Engineer",
    description: "I build things that connect: APIs, pipelines, payment systems, and data integrations.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{
          __html: `(function(){try{var t=localStorage.getItem('theme');var p=window.matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light';document.documentElement.setAttribute('data-theme',t||p)}catch(e){}})()`,
        }} />
      </head>
      <body>
        <ThemeProvider>{children}</ThemeProvider>
      </body>
    </html>
  );
}
