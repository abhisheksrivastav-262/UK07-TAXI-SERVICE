import type { Metadata } from "next";
import { Playfair_Display, Inter, Manrope } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingActions from "./components/FloatingActions";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "UK07 Taxi Service | Dehradun to Delhi Taxi & Outstation Cabs",
    template: "%s | UK07 Taxi Service",
  },
  description:
    "UK07 Taxi Service, ISBT Haridwar Bypass Road, Namdev Punjabi Colony, Dehradun. WhatsApp +91 78950 17170 for Dehradun, Delhi, Haridwar, Rishikesh, Mussoorie and Chandigarh routes.",
  keywords: [
    "UK07 Taxi Service",
    "Dehradun Taxi Service",
    "Dehradun to Delhi Taxi",
    "Delhi to Dehradun Taxi",
    "Haridwar to Delhi Taxi",
    "Delhi to Haridwar Taxi",
    "Rishikesh to Delhi Taxi",
    "Delhi to Rishikesh Taxi",
    "Mussoorie to Delhi Taxi",
    "Delhi to Mussoorie Taxi",
    "Chandigarh to Dehradun Taxi",
    "Dehradun to Chandigarh Taxi",
    "Wedding Cab Service Dehradun",
    "Mussoorie Taxi Booking",
    "Rishikesh Taxi Service",
    "Haridwar Taxi Service",
    "Nainital Tour Cab",
    "Auli Uttarakhand Tour",
    "Uttarakhand Jungle Safari Car",
    "Uttarakhand Tour and Travels",
    "Jolly Grant Airport Taxi",
    "Dehradun Railway Station to Dehradun Taxi",
    "Dehradun Car Rental",
  ],
  openGraph: {
    title: "UK07 Taxi Service - Uttarakhand Tours & Taxi",
    description: "Explore Uttarakhand with UK07 Taxi Service. Dehradun based cab, wedding transport, sightseeing tours and easy booking by call or WhatsApp.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${inter.variable} ${manrope.variable}`}>
      <body className="min-h-screen flex flex-col antialiased">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <FloatingActions />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "TravelAgency",
              name: "UK07 Taxi Service",
              telephone: "+917895017170",
              address: {
                "@type": "PostalAddress",
                streetAddress: "ISBT Haridwar Bypass Road, Namdev Punjabi Colony, near Ashok Leyland Service Centre",
                addressLocality: "Dehradun",
                addressRegion: "Uttarakhand",
                addressCountry: "IN",
              },
              areaServed: ["Dehradun", "Delhi", "Haridwar", "Rishikesh", "Mussoorie", "Chandigarh"],
              serviceType: ["Dehradun to Delhi Taxi", "Delhi to Dehradun Taxi", "Haridwar to Delhi Taxi", "Delhi to Haridwar Taxi", "Rishikesh to Delhi Taxi", "Delhi to Rishikesh Taxi", "Mussoorie to Delhi Taxi", "Delhi to Mussoorie Taxi", "Chandigarh to Dehradun Taxi", "Dehradun to Chandigarh Taxi", "Wedding Cab and Guest Transfer Service"],
            }),
          }}
        />
      </body>
    </html>
  );
}
