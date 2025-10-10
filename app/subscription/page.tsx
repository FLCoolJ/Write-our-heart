"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { PricingCard } from "@/components/pricing-card"
import { loadStripe } from "@stripe/stripe-js"

// Initialize Stripe
const stripePromise = loadStripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!)

export default function SubscriptionPage() {
  const router = useRouter()
  const [loading, setLoading] = useState<string | null>(null)

  // Mock user data - in a real app, this would come from your auth system
  const user = {
    id: "user_123",
    email: "test@example.com",
    name: "Test User",
  }

  const handleSubscribe = async (priceId: string) => {
    setLoading(priceId)

    try {
      // 1. Create or get Stripe customer
      const customerResponse = await fetch("/api/stripe/customer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: user.email,
          name: user.name,
        }),
      })

      const { customerId, error: customerError } = await customerResponse.json()

      if (customerError) {
        throw new Error(customerError)
      }

      // 2. Create checkout session
      const checkoutResponse = await fetch("/api/stripe/create-checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          priceId: priceId,
          userId: user.id,
          userEmail: user.email,
        }),
      })

      const { url, error: checkoutError } = await checkoutResponse.json()

      if (checkoutError) {
        throw new Error(checkoutError)
      }

      // 3. Redirect to checkout
      window.location.href = url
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
            priceId={process.env.STRIPE_PRICE_ID_INDIVIDUAL!}
            features={[
              "Up to 3 cards per month",
              "Personal poet assigned",
              "Review & revise poems",
              "Includes card, envelope & postage",
            ]}
            isPopular={false}
            onSubscribe={() => handleSubscribe(process.env.STRIPE_PRICE_ID_INDIVIDUAL!)}
            loading={loading === process.env.STRIPE_PRICE_ID_INDIVIDUAL!}
          />
          <PricingCard
            planName="Enterprise"
            price="$75"
            priceId={process.env.STRIPE_PRICE_ID_ENTERPRISE!}
            features={[
              "Up to 10 cards per month",
              "Dedicated poet & account manager",
              "Priority support",
              "Perfect for families & businesses",
            ]}
            isPopular={true}
            onSubscribe={() => handleSubscribe(process.env.STRIPE_PRICE_ID_ENTERPRISE!)}
            loading={loading === process.env.STRIPE_PRICE_ID_ENTERPRISE!}
          />
        </div>
      </div>
    </PageLayout>
  )
}
