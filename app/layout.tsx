import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "QA Wizard",
  description: "Your QA testing assistant",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}

