import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Academic TDD Article Manager",
  description: "A professional library for academic articles",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
