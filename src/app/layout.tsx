import type { Metadata } from "next";
import { Inter, Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Navbar } from "../components/layout/Navbar";
import { Footer } from "../components/layout/Footer";
import { BackToTop } from "../components/ui/BackToTop";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope" });
const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-plus-jakarta",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://pragatiai.kalaakchar.in"),
  title: {
    default: "Pragati AI — AI-Powered WhatsApp Marketing & Automation Platform",
    template: "%s | Pragati AI",
  },
  description:
    "Turn every WhatsApp conversation into business growth. Manage, automate, and scale your WhatsApp marketing campaigns, AI chatbots, and customer communication with Pragati AI.",
  keywords: [
    "Pragati AI",
    "WhatsApp Marketing",
    "WhatsApp Automation",
    "WhatsApp Business API",
    "AI Chatbot for WhatsApp",
    "Bulk WhatsApp Campaigns",
    "WhatsApp CRM",
  ],
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: "/images/pragati-icon.jpg?v=2",
    apple: "/images/pragati-icon.jpg?v=2",
  },
  openGraph: {
    title: "Pragati AI — AI-Powered WhatsApp Marketing & Automation Platform",
    description:
      "From marketing campaigns to AI-powered customer conversations, manage, automate and scale your WhatsApp communication with Pragati AI.",
    type: "website",
    url: "https://pragatiai.kalaakchar.in/",
    siteName: "Pragati AI",
    images: [
      {
        url: "/images/Pragati-logo.png",
        width: 1200,
        height: 630,
        alt: "Pragati AI — WhatsApp Marketing & Automation Platform",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Pragati AI — AI-Powered WhatsApp Marketing & Automation Platform",
    description:
      "Automate WhatsApp marketing campaigns, AI chatbots, and customer engagement with Pragati AI.",
    images: ["/images/Pragati-logo.png"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`scroll-smooth ${inter.variable} ${manrope.variable} ${plusJakarta.variable}`}
    >
      <body className="bg-white text-[#111827] antialiased selection:bg-[#16A34A]/15 selection:text-[#16A34A] min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}
