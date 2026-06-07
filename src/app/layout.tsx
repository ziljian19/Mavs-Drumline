import type { Metadata } from "next";
import { Inter, Bebas_Neue } from "next/font/google";
import "./globals.css";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";
import { Providers } from "@/components/providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const bebasNeue = Bebas_Neue({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-bebas",
});

export const metadata: Metadata = {
  title: {
    default: "Mavs Drumline",
    template: "%s | Mavs Drumline",
  },
  description:
    "The official drumline of the Dallas Mavericks. Founded in 2003, bringing high-energy live percussion, crowd engagement, and professional showmanship to Mavs games and events.",
  metadataBase: new URL("https://mavsdrumline.com"),
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mavsdrumline.com",
    siteName: "Mavs Drumline",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} ${bebasNeue.variable}`}>
      <body className="min-h-screen bg-gray-950 text-white antialiased">
        <GoogleAnalytics />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
