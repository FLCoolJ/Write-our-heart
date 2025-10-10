import type React from "react"
import { BetaBanner } from "@/components/beta-banner"
import { SiteHeader } from "@/components/shared/site-header"
import { Footer } from "@/components/footer"

interface BetaLayoutProps {
  children: React.ReactNode
}

export default function BetaLayout({ children }: BetaLayoutProps) {
  return (
    <div className="flex flex-col min-h-screen">
      <BetaBanner />
      <SiteHeader />
      <main className="flex-grow">{children}</main>
      <Footer />
    </div>
  )
}
