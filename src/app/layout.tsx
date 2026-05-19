import type { Metadata } from "next";
import { Outfit, Cinzel } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const cinzel = Cinzel({
  variable: "--font-cinzel",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Spirit Embassy Nairobi | The Good News World",
  description: "Official page of Spirit Embassy Nairobi Branch under Prophets Uebert & BeBe Angel. Led by Senior Minister Silas Angel. Join us for a life-changing encounter with God.",
  keywords: ["Spirit Embassy", "Nairobi", "Uebert Angel", "Silas Angel", "Church in Nairobi", "Good News World"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${outfit.variable} ${cinzel.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground flex flex-col">
        {children}
      </body>
    </html>
  );
}
