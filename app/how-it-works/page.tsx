import { PenTool, Heart, Send } from "lucide-react"
import PageLayout from "@/components/shared/page-layout"
import HeroSection from "@/components/shared/hero-section"
import HowItWorksStep from "@/components/how-it-works-step"

const steps = [
  {
    icon: Heart,
    title: "1. Share Your Sentiments",
    description:
      'Fill out a simple form about the person you\'re writing to. Tell us about your relationship, share memories, and what they mean to you. This is the "Heart" of your card.',
  },
  {
    icon: PenTool,
    title: "2. We Write Your Poem",
    description:
      "Our talented poets take your notes and craft a beautiful, one-of-a-kind poem. We then send it to you for approval, and you can request revisions until it's perfect.",
  },
  {
    icon: Send,
    title: "3. We Print & Ship",
    description:
      "Once you approve the poem, we print it on a high-quality card, place it in a premium envelope, and ship it directly to you, ready to be given to your loved one.",
  },
]

export default function HowItWorksPage() {
  return (
    <PageLayout>
      <HeroSection title="How It Works" subtitle="Three simple steps to a perfect, personalized card." />
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto space-y-12">
          {steps.map((step, index) => (
            <HowItWorksStep key={index} {...step} />
          ))}
        </div>
      </div>
    </PageLayout>
  )
}
