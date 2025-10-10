import { PageLayout } from "@/components/shared/page-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import Image from "next/image"

export default function Onboarding1Page() {
  return (
    <PageLayout>
      <div className="container flex items-center justify-center min-h-[80vh] px-4">
        <Card className="w-full max-w-4xl text-center">
          <CardHeader>
            <CardTitle className="text-3xl md:text-4xl">Welcome to Write Our Heart!</CardTitle>
            <CardDescription className="text-lg md:text-xl text-gray-600 mt-2">
              Let's create your first "Heart" — a special place to keep your feelings for someone you love.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <Image
              src="/images/welcome-page.png"
              alt="Illustration of a heart and a pen"
              width={400}
              height={300}
              className="mx-auto"
            />
            <p className="max-w-2xl mx-auto">
              Think of a person you want to send a card to. We'll guide you through capturing your memories and
              emotions, which our poets will then turn into a beautiful, personalized message.
            </p>
            <Button asChild size="lg">
              <Link href="/onboarding-2">Let's Get Started</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    </PageLayout>
  )
}
