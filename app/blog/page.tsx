import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

const blogPosts = [
  {
    slug: "the-power-of-a-handwritten-note",
    title: "The Power of a Handwritten Note in a Digital Age",
    excerpt: "Discover why taking the time to send a physical card matters more than ever.",
    image: "/images/wedding-card.png",
    date: "May 15, 2025",
  },
  {
    slug: "how-to-express-your-feelings",
    title: "Struggling to Express Yourself? You're Not Alone.",
    excerpt: "We explore the common challenge of articulating deep emotions and how poetry can help.",
    image: "/images/thank-you-card.png",
    date: "May 28, 2025",
  },
]

export default function BlogPage() {
  return (
    <PageLayout>
      <HeroSection title="Our Blog" subtitle="Thoughts on connection, expression, and the art of the written word." />
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((post) => (
            <Card key={post.slug} className="flex flex-col">
              <CardHeader>
                <Image
                  src={post.image || "/placeholder.svg"}
                  alt={post.title}
                  width={500}
                  height={300}
                  className="rounded-t-lg w-full object-cover aspect-video"
                />
                <CardTitle className="pt-4">{post.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-gray-600">{post.excerpt}</p>
              </CardContent>
              <CardFooter className="flex justify-between items-center">
                <span className="text-sm text-gray-500">{post.date}</span>
                <Button asChild variant="link">
                  <Link href={`/blog/${post.slug}`}>Read More</Link>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </PageLayout>
  )
}
