import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Invoice Generator | Garage",
  description: "Turn any Garage listing into a board-ready PDF invoice.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
