import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "One Second Club",
  description: "One second of a song. Three plays. Three guesses.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased font-sans">
        {children}
      </body>
    </html>
  );
}
