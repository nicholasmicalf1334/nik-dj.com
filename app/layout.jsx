import { Barlow_Condensed, Space_Grotesk } from "next/font/google";
import "./globals.css";
import { site } from "./site";

const display = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["600", "800"],
  style: ["italic", "normal"],
  variable: "--font-display",
});
const body = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-body",
});

export const metadata = {
  metadataBase: new URL(site.url),
  title: "NIK | DJ & Producer, Malta",
  description:
    "NIK is a Malta-based DJ and producer blending Afro house, tech house and house. Resident at Barracuda Rooftop Lounge. Founder of Noise Complaint.",
  openGraph: {
    title: "NIK | DJ & Producer, Malta",
    description: "Afro house · Tech house · House. Malta & international bookings.",
    images: ["/images/hero.jpg"],
    type: "website",
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport = { themeColor: "#0a0a0a" };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${display.variable} ${body.variable}`}>
      <body>{children}</body>
    </html>
  );
}
