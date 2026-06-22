import type { Metadata } from "next";
import { Sofia_Sans } from "next/font/google";
import "./globals.css";

const sofiaSans = Sofia_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-sofia",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Continuum — Deploy persistent AI agents that work 24/7",
  description:
    "Deploy persistent AI agents powered by Hermes-Agent. No VPS setup, no Docker config. Create, deploy, and let your agents run forever.",
  keywords: ["AI agents", "persistent agents", "AI automation", "agent cloud"],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={sofiaSans.variable}>
      <body style={{ fontFamily: "var(--font-sofia), Arial, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
