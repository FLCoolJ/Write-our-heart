import type React from "react"
import type { Metadata } from "next"
import { Inter } from "next/font/google"
import "./globals.css"
import { BetaPopup } from "@/components/beta-popup"
import Footer from "@/components/footer"

const inter = Inter({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Write Our Heart - Personalized Poetry Cards",
  description:
    "Express what you actually feel—without struggling to find the words. We turn your sentiments into beautiful, personalized greeting cards.",
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className}>
        {children}
        <Footer />
        <BetaPopup />
      </body>
    </html>
  )
}
