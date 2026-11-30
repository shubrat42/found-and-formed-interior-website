import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Found + Formed — Interior Design & Architecture",
  description:
    "Found + Formed is a Berlin and Sweden based interior design and architecture studio crafting calm, considered spaces with a focus on the details that matter.",
  icons: { icon: "/sites/found-formed/favicon.svg" },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-cream text-ink">{children}</body>
    </html>
  );
}
