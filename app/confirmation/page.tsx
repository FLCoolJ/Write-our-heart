import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ConfirmationPage() {
  return (
    <PageLayout>
      <HeroSection title="Card Ordered!" subtitle="Your heartfelt message is on its way to being created." />
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto text-center">
          <CardHeader>
            <div className="mx-auto bg-green-100 rounded-full p-4 w-fit">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <CardTitle className="mt-4">Thank You For Your Order</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg">
              We've received your request and our poets are getting ready to work their magic. You will receive an email
              notification once the writing process begins and another when your card has been shipped.
            </p>
            <p>
              Your order number is <span className="font-semibold">WOH-1024</span>.
            </p>
            <div className="flex justify-center space-x-4 pt-4">
              <Button asChild>
                <Link href="/dashboard">Go to Dashboard</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/my-hearts">View My Hearts</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
