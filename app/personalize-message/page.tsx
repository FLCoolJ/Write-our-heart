import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function PersonalizeMessagePage() {
  return (
    <PageLayout>
      <HeroSection
        title="Personalize Your Card"
        subtitle="Select a Heart and add any specific details for this occasion."
      />
      <div className="container mx-auto px-4 py-16">
        <Card className="max-w-2xl mx-auto">
          <CardHeader>
            <CardTitle>Create a New Card</CardTitle>
            <CardDescription>Let's turn your saved sentiments into the perfect message.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <Label htmlFor="heart-select">Choose a Heart</Label>
              <Select>
                <SelectTrigger id="heart-select">
                  <SelectValue placeholder="Select a person..." />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="mom">Mom</SelectItem>
                  <SelectItem value="jane">Jane (Anniversary)</SelectItem>
                  <SelectItem value="dad">Dad (Birthday)</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="occasion">Occasion (Optional)</Label>
              <Select>
                <SelectTrigger id="occasion">
                  <SelectValue placeholder="e.g., Birthday, Anniversary, Thank You" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="birthday">Birthday</SelectItem>
                  <SelectItem value="anniversary">Anniversary</SelectItem>
                  <SelectItem value="thank-you">Thank You</SelectItem>
                  <SelectItem value="valentines">Valentine's Day</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              <Label htmlFor="specific-notes">Specific Notes for This Card</Label>
              <Textarea
                id="specific-notes"
                placeholder="Is there anything you want to emphasize for this specific card? e.g., 'Please mention her 50th birthday' or 'Focus on how she supported me last year.'"
                rows={4}
              />
            </div>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/confirmation">Generate Poem & Order Card</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </PageLayout>
  )
}
