import type { Metadata } from "next";
import { Cormorant_Garamond, DM_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Sia Sweet LA | Homemade Mousse Desserts & Custom Sweets",
  description:
    "Handcrafted mousse desserts, bento cakes, and custom sweet creations made with love in Los Angeles. Perfect for birthdays, gifts, and every sweet moment.",
  keywords:
    "mousse desserts, bento cakes, custom desserts, homemade sweets, birthday desserts, LA desserts, Sia Sweet LA",
  openGraph: {
    title: "Sia Sweet LA | Homemade Mousse Desserts & Custom Sweets",
    description:
      "Handcrafted mousse desserts, bento cakes, and custom sweet creations made with love in Los Angeles.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${cormorant.variable} ${dmSans.variable}`}>
      <body className="antialiased min-h-screen flex flex-col">{children}</body>
    </html>
  );
}
