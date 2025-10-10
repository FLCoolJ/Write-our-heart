"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"
import { useState } from "react"

interface PricingCardProps {
  planName: string
  price: string
  priceId: string
  features: string[]
  isPopular?: boolean
}

export function PricingCard({ planName, price, priceId, features, isPopular = false }: PricingCardProps) {
  const [isLoading, setIsLoading] = useState(false)

  const handleCheckout = async () => {
    setIsLoading(true)
    try {
      // In a real app, you'd get the userId from an auth context
      const userId = "user_mock_id_123"
      const response = await fetch("/api/stripe/create-checkout", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ priceId, userId }),
      })

      const { sessionId } = await response.json()
      window.location.href = `https://checkout.stripe.com/pay/${sessionId}`
    } catch (error) {
      console.error("Checkout failed:", error)
      setIsLoading(false)
    }
  }

  return (
    <Card className={`flex flex-col ${isPopular ? "border-yellow-400 border-2" : ""}`}>
      {isPopular && <div className="bg-yellow-400 text-center py-1 text-black font-semibold">Most Popular</div>}
      <CardHeader>
        <CardTitle>{planName}</CardTitle>
        <CardDescription>
          <span className="text-4xl font-bold">{price}</span>/month
        </CardDescription>
      </CardHeader>
      <CardContent className="flex-grow">
        <ul className="space-y-3">
          {features.map((feature, index) => (
            <li key={index} className="flex items-center">
              <Check className="w-5 h-5 text-green-500 mr-2" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </CardContent>
      <CardFooter>
        <Button
          onClick={handleCheckout}
          disabled={isLoading}
          className="w-full"
          variant={isPopular ? "default" : "outline"}
        >
          {isLoading ? "Redirecting..." : "Choose Plan"}
        </Button>
      </CardFooter>
    </Card>
  )
}
