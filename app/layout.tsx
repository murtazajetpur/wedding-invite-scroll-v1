import type { Metadata } from "next";
import "./globals.css";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Laxmi & Mahesh | Wedding Invitation",
  description: "Request the pleasure of your company",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="no-scrollbar">
      <body className={cn(
        "antialiased bg-black text-ivory"
      )}>
        {children}
      </body>
    </html>
  );
}
