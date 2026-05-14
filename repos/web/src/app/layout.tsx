import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const font_pls = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-pls",
});

export const metadata: Metadata = {
  title: "Trackr",
  description: "Want to get paid? Track it.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${font_pls.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
