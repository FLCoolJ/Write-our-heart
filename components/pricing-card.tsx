"use client"

import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Check } from "lucide-react"

interface PricingCardProps {
  planName: string
  price: string
  priceId: string
  features: string[]
  isPopular?: boolean
  onSubscribe?: () => void
  loading?: boolean
}

export default function PricingCard({
  planName,
  price,
  priceId,
  features,
  isPopular = false,
  onSubscribe,
  loading = false,
}: PricingCardProps) {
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
        <Button onClick={onSubscribe} disabled={loading} className="w-full" variant={isPopular ? "default" : "outline"}>
          {loading ? "Processing..." : "Choose Plan"}
        </Button>
      </CardFooter>
    </Card>
  )
}

export { PricingCard }
