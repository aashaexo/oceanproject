import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Ocean - Launch Your Apps",
  description: "A platform where vibe coders can launch their apps as self-sustaining companies",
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
