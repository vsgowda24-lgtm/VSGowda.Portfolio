import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Vilas Sagara Gowda | Portfolio",
  description: "Portfolio of Vilas Sagara Gowda",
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
