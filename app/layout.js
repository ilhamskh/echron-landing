import { Inter, Playfair_Display, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
});

export const metadata = {
  title: "ECHRON — Soil Intelligence Platform",
  description:
    "Precision soil intelligence for every farm on earth. Low-cost, mesh-connected, offline-capable sensors with explainable AI. Built for the field.",
  keywords: [
    "soil intelligence",
    "precision agriculture",
    "agri-tech",
    "mesh network",
    "offline sensors",
    "smart farming",
    "ECHRON",
  ],
  openGraph: {
    title: "ECHRON — The Field Has Been Waiting",
    description:
      "Precision soil intelligence for every farm on earth — not just the ones with Wi-Fi.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${playfair.variable} ${jetbrains.variable}`}
    >
      <body style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
        {children}
      </body>
    </html>
  );
}
