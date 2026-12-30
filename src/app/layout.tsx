import type { Metadata } from "next";
import { Plus_Jakarta_Sans, DM_Sans } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--ff-display",
  weight: ["300", "400", "500", "600", "700", "800"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--ff-body",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "Shubham Goyal | Business Strategy & Growth",
  description:
    "Shubham Goyal is a business strategy and growth leader studying for a Full-Time MBA at Imperial Business School. Added $13.1M to ARR and cut CAC by 36% at Truemeds.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${plusJakarta.variable} ${dmSans.variable}`}>
      <body style={{ fontFamily: "var(--ff-body), sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
