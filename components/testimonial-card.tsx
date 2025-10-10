import { Card, CardContent } from "@/components/ui/card"
import Image from "next/image"

interface TestimonialCardProps {
  quote: string
  author: string
  role: string
  avatar: string
}

export default function TestimonialCard({ quote, author, role, avatar }: TestimonialCardProps) {
  return (
    <Card>
      <CardContent className="pt-6">
        <blockquote className="italic text-lg">"{quote}"</blockquote>
        <div className="flex items-center mt-4">
          <Image src={avatar || "/placeholder.svg"} alt={author} width={40} height={40} className="rounded-full" />
          <div className="ml-3">
            <p className="font-semibold">{author}</p>
            <p className="text-sm text-gray-500">{role}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
