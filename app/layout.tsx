import type { Metadata } from "next";
import "./globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";

export const metadata: Metadata = {
  title: { default: "Mancino's Pizza & Grinders | Columbus, Indiana", template: "%s | Mancino's" },
  description: "Family-owned pizza, grinders, kal-zones and pasta in Columbus, Indiana. Order online for pickup or delivery.",
  metadataBase: new URL("https://mancinospizzagrinderscolumbus.com"),
  openGraph: {
    type: "website", locale: "en_US",
    siteName: "Mancino's Pizza & Grinders",
    title: "Mancino's Pizza & Grinders | Columbus, Indiana",
    description: "Family-owned pizza, grinders, kal-zones and pasta in Columbus, Indiana.",
  },
  robots: { index: true, follow: true },
};

const schema = {
  "@context": "https://schema.org", "@type": "Restaurant",
  name: "Mancino's Pizza & Grinders",
  url: "https://mancinospizzagrinderscolumbus.com",
  telephone: "+1-812-555-0200",
  address: { "@type": "PostalAddress", streetAddress: "1301 N National Rd", addressLocality: "Columbus", addressRegion: "IN", postalCode: "47201", addressCountry: "US" },
  servesCuisine: ["Italian", "Pizza", "Sandwiches"],
  priceRange: "$",
  hasMenu: "https://mancinospizzagrinderscolumbus.com/menu",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,700;0,900;1,400;1,700&family=Lato:wght@300;400;700&display=swap" rel="stylesheet" />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>
        <Nav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
