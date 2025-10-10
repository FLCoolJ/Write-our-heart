import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Stripe from "stripe"
import { notFound } from "next/navigation"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!)

export default async function SubscriptionSuccessPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  const sessionId = searchParams.session_id as string

  if (!sessionId) {
    notFound()
  }

  try {
    const session = await stripe.checkout.sessions.retrieve(sessionId)
    if (session.status !== "complete") {
      // This can happen if the user navigates here directly without completing payment
      return notFound()
    }
  } catch (error) {
    console.error("Invalid session ID:", error)
    return notFound()
  }

  return (
    <PageLayout>
      <HeroSection title="Subscription Successful!" subtitle="Welcome aboard! We're thrilled to have you." />
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto text-center">
          <CardHeader>
            <div className="mx-auto bg-green-100 rounded-full p-4 w-fit">
              <CheckCircle className="w-12 h-12 text-green-600" />
            </div>
            <CardTitle className="mt-4">You're All Set!</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-lg">
              Your subscription is now active. You can start creating Hearts and ordering personalized cards right away.
            </p>
            <p>We've sent a confirmation email with your subscription details to your inbox.</p>
            <div className="flex justify-center space-x-4 pt-4">
              <Button asChild>
                <Link href="/dashboard">Go to My Dashboard</Link>
              </Button>
              <Button asChild variant="outline">
                <Link href="/onboarding-1">Create Your First Heart</Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
