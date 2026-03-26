import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Hillary Tyler | Portfolio",
  description:
    "Software engineer portfolio showcasing full-stack projects, design leadership, and professional experience."
};

export default function RootLayout({
  children
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-[#0b0b0c] font-sans text-zinc-100 antialiased selection:bg-zinc-200 selection:text-zinc-900">{children}</body>
    </html>
  );
}
