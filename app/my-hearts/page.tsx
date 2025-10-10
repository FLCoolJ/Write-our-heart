"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { PlusCircle, Edit, Trash2 } from "lucide-react"
import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import Link from "next/link"

// Update the HeartData interface to match our new structure
interface HeartData {
  id: string
  name: string
  relationship: string
  email: string
  phone: string
  addressLine: string
  city: string
  state: string
  zipCode: string
  occasions: string[]
  occasionDates: { [key: string]: string }
  otherOccasion?: string
  date: string
  tone: string
  message: string
  interests: string
}

export default function MyHearts() {
  const router = useRouter()
  const [hearts, setHearts] = useState<HeartData[]>([])
  const [userName, setUserName] = useState("User")
  const [freeCards, setFreeCards] = useState(0)
  const [referralCards, setReferralCards] = useState(0)

  useEffect(() => {
    const storedHearts = localStorage.getItem("hearts")
    if (storedHearts) {
      setHearts(JSON.parse(storedHearts))
    }

    // Get the user's name from localStorage
    const storedUserName = localStorage.getItem("userName")
    if (storedUserName) {
      setUserName(storedUserName)
    }

    // Get card credits
    const storedFreeCards = localStorage.getItem("freeCards")
    const storedReferralCards = localStorage.getItem("referralCards")

    if (storedFreeCards) {
      setFreeCards(Number.parseInt(storedFreeCards))
    }
    if (storedReferralCards) {
      setReferralCards(Number.parseInt(storedReferralCards))
    }
  }, [])

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    })
  }

  const getOccasionColor = (occasion: string) => {
    const colors: { [key: string]: string } = {
      birthday: "bg-pink-100 text-pink-800",
      anniversary: "bg-red-100 text-red-800",
      congratulations: "bg-green-100 text-green-800",
      "thank-you": "bg-blue-100 text-blue-800",
      "get-well": "bg-purple-100 text-purple-800",
      holiday: "bg-orange-100 text-orange-800",
      "just-because": "bg-yellow-100 text-yellow-800",
    }
    return colors[occasion] || "bg-gray-100 text-gray-800"
  }

  const totalCards = freeCards + referralCards

  return (
    <PageLayout>
      <HeroSection title="My Hearts" subtitle="Manage all your collections of sentiments for your loved ones." />
      <div className="container mx-auto px-4 py-16">
        <div className="flex justify-end mb-6">
          <Button asChild>
            <Link href="/add-heart">
              <PlusCircle className="w-4 h-4 mr-2" />
              Add New Heart
            </Link>
          </Button>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hearts.length === 0 ? (
            <Card>
              <CardContent className="text-center py-12">
                <img src="/images/logo.png" alt="Write Our Heart Logo" className="w-16 h-16 mx-auto mb-4 opacity-50" />
                <h3 className="text-xl font-semibold text-gray-600 mb-2">No Hearts Added Yet</h3>
                <p className="text-gray-500 mb-6">Start by adding someone special to send them personalized cards</p>
                <Button
                  onClick={() => router.push("/add-heart")}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black"
                >
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Add Your First Heart
                </Button>
              </CardContent>
            </Card>
          ) : (
            hearts.map((heart) => (
              <Card key={heart.id} className="flex flex-col hover:shadow-lg transition-shadow">
                <CardHeader>
                  <CardTitle>{heart.name}</CardTitle>
                  <CardDescription>
                    {/* Display the number of cards created and last updated date */}
                    {heart.occasions.length} cards created • Last updated: {formatDate(heart.date)}
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex-grow">
                  {/* Maybe a snippet of the sentiments could go here */}
                  <p className="text-sm text-gray-500 italic">"She always knows how to make me laugh..."</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => {
                      localStorage.setItem("editingHeart", JSON.stringify(heart))
                      router.push(`/add-heart?edit=${heart.id}`)
                    }}
                  >
                    <Edit className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => {
                      if (confirm(`Are you sure you want to delete ${heart.name}?`)) {
                        const updatedHearts = hearts.filter((h) => h.id !== heart.id)
                        setHearts(updatedHearts)
                        localStorage.setItem("hearts", JSON.stringify(updatedHearts))
                      }
                    }}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </CardFooter>
              </Card>
            ))
          )}
        </div>
      </div>
    </PageLayout>
  )
}
