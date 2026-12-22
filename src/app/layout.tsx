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
  title: "Maitri AI — AI-Powered WhatsApp Marketing & Automation Platform",
  description:
    "Turn every WhatsApp conversation into business growth. Manage, automate, and scale your WhatsApp marketing campaigns and customer communication with Maitri AI.",
  icons: {
    icon: "/images/maitri-icon.png",
    apple: "/images/maitri-icon.png",
  },
  openGraph: {
    title: "Maitri AI — AI-Powered WhatsApp Marketing & Automation Platform",
    description:
      "From marketing campaigns to AI-powered customer conversations, manage, automate and scale your WhatsApp communication with Maitri AI.",
    type: "website",
    url: "https://maitriai.example.com/",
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
