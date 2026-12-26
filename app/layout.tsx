import type { Metadata, Viewport } from "next";
import { Caveat, Lilita_One, Outfit } from "next/font/google";
import "./globals.css";

const sign = Lilita_One({ weight: "400", subsets: ["latin"], variable: "--f-sign" });
const chalk = Caveat({ weight: ["500", "700"], subsets: ["latin"], variable: "--f-chalk" });
const body = Outfit({ subsets: ["latin"], variable: "--f-body" });

export const metadata: Metadata = {
  title: "Aryan Samant · Aryan's Espresso",
  description:
    "Portfolio of Aryan Samant, data scientist and ML engineer. Explore an illustrated café: the menu lists skills, counter banners show projects, and the barista tells the story.",
  openGraph: {
    title: "Aryan Samant · Aryan's Espresso",
    description: "Data science, ML and data engineering, served as a café you can explore.",
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  themeColor: "#d5bb9c",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sign.variable} ${chalk.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
