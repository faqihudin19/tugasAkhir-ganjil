
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FITZONE | Fitness & Gym Center",
  description: "Build your body, build your future with FITZONE.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
