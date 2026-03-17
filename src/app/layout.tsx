import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Property Manager",
  description: "Simple property management for brokers",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
