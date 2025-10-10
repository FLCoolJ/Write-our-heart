import { PageLayout } from "@/components/shared/page-layout"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Onboarding2Page() {
  return (
    <PageLayout>
      <div className="container flex items-center justify-center min-h-[80vh] px-4">
        <Card className="w-full max-w-2xl">
          <CardHeader>
            <CardTitle>Create Your First Heart</CardTitle>
            <CardDescription>Who is this for? Tell us a little about them and your relationship.</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="space-y-6">
              <div>
                <Label htmlFor="recipientName">Recipient's Name</Label>
                <Input id="recipientName" placeholder="e.g., Mom, Jane Doe, My Love" />
              </div>
              <div>
                <Label htmlFor="relationship">Your Relationship to Them</Label>
                <Input id="relationship" placeholder="e.g., Son, Best Friend, Husband" />
              </div>
              <div>
                <Label htmlFor="sentiments">Share a Favorite Memory or Feeling</Label>
                <Textarea
                  id="sentiments"
                  placeholder="What's a moment that stands out? What do you admire most about them? (You can add more later!)"
                  rows={6}
                />
              </div>
            </form>
          </CardContent>
          <CardFooter className="flex justify-between">
            <Button variant="ghost" asChild>
              <Link href="/dashboard">I'll do this later</Link>
            </Button>
            <Button asChild>
              <Link href="/dashboard">Save and Finish</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </PageLayout>
  )
}
