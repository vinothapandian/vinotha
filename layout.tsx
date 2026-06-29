import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arka Studio — Where Design Meets Purpose",
  description:
    "Arka is a premium design agency crafting bold digital experiences for startups and forward-thinking brands. UI/UX, Web Development, Branding & Digital Strategy.",
  keywords: [
    "design agency",
    "UI/UX design",
    "web development",
    "branding",
    "digital marketing",
  ],
  authors: [{ name: "Arka Studio" }],
  openGraph: {
    title: "Arka Studio — Where Design Meets Purpose",
    description:
      "Premium digital design agency crafting bold, purposeful experiences.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Arka Studio",
    description: "Premium digital design agency.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="antialiased">{children}</body>
    </html>
  );
}
