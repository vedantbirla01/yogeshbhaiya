import { Inter } from "next/font/google";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";

const inter = Inter({ subsets: ["latin"] });

// Enhanced metadata for better SEO
export const metadata = {
  title: "Yogesh Bhaiya - NEET Counseling",
  description: "Expert NEET counseling by Yogesh Bhaiya to guide students through the admission process.",
  keywords: ["NEET counseling", "Yogesh Bhaiya", "medical admission", "NEET guidance"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="light" suppressHydrationWarning>
      <head>
        {/* Google AdSense site verification meta tag */}
        <meta name="google-adsense-account" content="ca-pub-8037803405119119" />
      </head>
      <body className={inter.className}>
        <SiteHeader />
        <main className="min-h-screen">{children}</main>
      </body>
    </html>
  );
}
