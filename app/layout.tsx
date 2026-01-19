import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { StarfieldBackground, Navbar, Footer } from "@/components/layout";
import { AuthProvider } from "@/context/AuthContext";

const inter = Inter({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Astronix | Multi-Event Fest",
  description: "Join us for three days of innovation, culture, and competition at Astronix - the ultimate multi-event fest experience.",
  keywords: ["fest", "college fest", "events", "hackathon", "cultural", "sports"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} antialiased min-h-screen flex flex-col`}>
        <AuthProvider>
          <StarfieldBackground />
          <Navbar />
          <main className="flex-1 pt-16">
            {children}
          </main>
          <Footer />
        </AuthProvider>
      </body>
    </html>
  );
}
