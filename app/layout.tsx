import type React from "react"
import type { Metadata } from "next"
import { Urbanist, Caveat } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"
import Preloader from "@/components/homepage/preloader"

const urbanist = Urbanist({ subsets: ["latin"] })
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat" })

export const metadata: Metadata = {
  metadataBase: new URL("https://haskepro.vercel.app"),
  title: {
    default: "L U Z",
    template: "%s | Haske",
  },
  description: "Streamline your contract workflows and accelerate deal closure with intelligent automation. Turn agreements into motion with Haske, the modern platform for contract management.",
  keywords: ["contract management", "legal automation", "workflow automation", "deal closure", "agreement management", "SaaS", "Haske"],
  authors: [{ name: "Haske Team" }],
  creator: "Haske",
  publisher: "Haske",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: "/icon.png",
    shortcut: "/icon.png",
    apple: "/icon.png",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://Haskepro.vercel.app",
    siteName: "Haske",
    title: "Haske | Contract Management Reimagined",
    description: "Streamline your contract workflows and accelerate deal closure with intelligent automation.",
    images: [
      {
        url: "/icon.png",
        width: 1200,
        height: 630,
        alt: "Haske - Contract Management Reimagined",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Haske | Contract Management Reimagined",
    description: "Streamline your contract workflows and accelerate deal closure with intelligent automation.",
    images: ["/icon.png"],
    creator: "@haskepro",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
}

export const viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="loading">
      <head>
        <link rel="stylesheet" href="https://fonts.cdnfonts.com/css/byte-sharp-133638" />
      </head>
      <body className={`${urbanist.className} ${caveat.variable} antialiased relative`}>
        <Preloader />
        {children}
        <Analytics />
      </body>
    </html>
  )
}
