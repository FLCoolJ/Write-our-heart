"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { PricingCard } from "@/components/pricing-card"

export default function SubscriptionPage() {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)

  // Mock user data - in a real app, this would come from your auth system
  const user = {
    id: "user_123",
    email: "test@example.com",
    name: "Test User",
  }

  const handleSubscribe = async (planName: string) => {
    setLoading(planName)

    try {
      // For beta, we'll just redirect to a coming soon page
      // In production, this would integrate with your payment provider
      alert(`Thanks for your interest in the ${planName}! Payment integration coming soon.`)
      router.push("/beta-signup")
    } catch (error) {
      console.error("Error subscribing:", error)
      alert("There was an error processing your subscription. Please try again.")
    } finally {
      setLoading(null)
    }
  }

  return (
    <PageLayout>
      <HeroSection
        title="Choose Your Plan"
        subtitle="Select the perfect subscription to start sending heartfelt cards."
      />
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <PricingCard
            planName="Individual"
            price="$25"
            priceId="individual"
            features={[
              "Up to 3 cards per month",
              "Personal poet assigned",
              "Review & revise poems",
              "Includes card, envelope & postage",
            ]}
            isPopular={false}
            onSubscribe={() => handleSubscribe("Individual Plan")}
            loading={loading === "Individual Plan"}
          />
          <PricingCard
            planName="Enterprise"
            price="$75"
            priceId="enterprise"
            features={[
              "Up to 10 cards per month",
              "Dedicated poet & account manager",
              "Priority support",
              "Perfect for families & businesses",
            ]}
            isPopular={true}
            onSubscribe={() => handleSubscribe("Enterprise Plan")}
            loading={loading === "Enterprise Plan"}
          />
        </div>
      </div>
    </PageLayout>
  )
}
