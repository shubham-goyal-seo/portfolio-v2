import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import { siteUrl } from "@/data/portfolio";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--ff-display",
  weight: ["700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--ff-body",
  weight: ["400", "500", "700"],
});

const title = "Shubham Goyal | Business Strategy & Growth";
const description =
  "Business strategy and growth leader, now studying for an MBA at Imperial Business School. Added $13.1M to ARR and cut customer acquisition cost by 36% at Truemeds.";
const image = {
  url: `${siteUrl}/social-preview.png`,
  width: 1200,
  height: 630,
  alt: "Shubham Goyal, business strategy and growth. $13.1M added to ARR, 36% lower acquisition cost, 2x checkout conversion.",
};

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: `${siteUrl}/` },
  openGraph: { title, description, url: `${siteUrl}/`, siteName: "Shubham Goyal", locale: "en_GB", type: "website", images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en-GB" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <body>{children}</body>
    </html>
  );
}
