import type { Metadata } from "next";
import "./globals.css";
import { ThemeProvider } from "@/context/theme-context";
import Preloader from "@/components/Preloader";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import BackToTop from "@/components/BackToTop";

export const metadata: Metadata = {
  metadataBase: new URL("https://semasalam.com"),
  title: "SEM-ASALAM DESIGN LTD | Premium Creative Agency | Kigali, Rwanda",
  description: "SEM-ASALAM DESIGN LTD is a multidisciplinary creative design and technology agency in Kigali, Rwanda. We deliver bespoke Website Development, iOS/Android Applications, Brand Identities, High-End Interiors, and Sustainable Landscape Architecture.",
  keywords: ["SEM-ASALAM DESIGN", "Creative Agency Kigali", "Software Development Rwanda", "Interior Design Kigali", "Landscape Architecture Rwanda", "Print Services Kigali", "Next.js Development Rwanda", "Fintech Mobile Apps"],
  authors: [{ name: "SEM-ASALAM DESIGN LTD" }],
  openGraph: {
    title: "SEM-ASALAM DESIGN LTD | Premium Creative Agency | Kigali, Rwanda",
    description: "Bespoke digital engineering and physical design solutions. Elevating corporate brands through award-winning technology, luxury interior arts, and sustainable landscaping.",
    url: "https://semasalam.com",
    siteName: "SEM-ASALAM DESIGN LTD",
    images: [
      {
        url: "/logo.png",
        width: 800,
        height: 800,
        alt: "SEM-ASALAM DESIGN Logo",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SEM-ASALAM DESIGN LTD | Premium Creative Agency",
    description: "Bespoke technology and architecture design solutions in Kigali, Rwanda.",
    images: ["/logo.png"],
  },
  robots: {
    index: true,
    follow: true,
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body style={{ minHeight: "100vh", display: "flex", flexDirection: "column", position: "relative" }}>
        <ThemeProvider>
          <Preloader />
          <Navbar />
          <main style={{ flexGrow: 1, paddingTop: "84px" }}>
            {children}
          </main>
          <Footer />
          <WhatsAppButton />
          <BackToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
