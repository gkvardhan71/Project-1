import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, Space_Grotesk } from "next/font/google";
import { BackToTop } from "@/components/back-to-top";
import { Footer } from "@/components/layout/footer";
import { Navigation } from "@/components/layout/navigation";
import { Providers } from "@/components/providers";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const space = Space_Grotesk({ subsets: ["latin"], variable: "--font-space" });

export const metadata: Metadata = {
  metadataBase: new URL("https://keshavardhan.com"),
  title: {
    default: "Keshavardhan | Looker, BigQuery & Power BI Trainer",
    template: "%s | Keshavardhan"
  },
  description:
    "Premium training and consulting for Looker, BigQuery, Power BI, SQL, analytics engineering, and Generative AI for BI teams.",
  keywords: ["Looker trainer", "BigQuery trainer", "Power BI developer", "LookML", "Business Intelligence", "Data Analytics Consultant"],
  openGraph: {
    title: "Keshavardhan | Senior Looker & BigQuery Trainer",
    description: "Helping professionals become industry-ready Data Analytics Engineers through real-time projects and practical training.",
    url: "https://keshavardhan.com",
    siteName: "Keshavardhan",
    type: "website"
  },
  twitter: {
    card: "summary_large_image",
    title: "Keshavardhan | Looker, BigQuery & Power BI Trainer",
    description: "Premium BI training, consulting, and real-world analytics projects."
  }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${jakarta.variable} ${space.variable} font-sans antialiased`}>
        <Providers>
          <div className="min-h-screen overflow-hidden bg-background">
            <Navigation />
            {children}
            <Footer />
            <BackToTop />
          </div>
        </Providers>
      </body>
    </html>
  );
}
