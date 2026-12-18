import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "for you",
  description: "a message",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
