import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { XCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function SubscriptionCancelPage() {
  return (
    <PageLayout>
      <HeroSection title="Order Canceled" subtitle="Your subscription process was not completed." />
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto text-center">
          <CardHeader>
            <div className="mx-auto bg-red-100 rounded-full p-4 w-fit">
              <XCircle className="w-12 h-12 text-red-600" />
            </div>
            <CardTitle className="mt-4">Subscription Canceled</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg">
              It looks like you've canceled the checkout process. Your subscription has not been activated.
            </p>
            <p>If this was a mistake or you've changed your mind, you can always go back and choose a plan.</p>
            <div className="flex justify-center space-x-4 pt-4">
              <Button asChild>
                <Link href="/pricing">View Plans</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/contact">Contact Support</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
