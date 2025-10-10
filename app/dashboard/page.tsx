import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import Link from "next/link"
import { PlusCircle, Eye } from "lucide-react"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { CardStatusBadge } from "@/components/card-status-badge"

// Mock data
const recentCards = [
  { id: "C1024", recipient: "Mom", status: "Writing", date: "2025-06-04" },
  { id: "C1020", recipient: "Jane (Anniversary)", status: "Shipped", date: "2025-05-20" },
  { id: "C1018", recipient: "Dad (Birthday)", status: "Delivered", date: "2025-05-10" },
]

const hearts = [
  { id: "H001", name: "Mom" },
  { id: "H002", name: "Jane (Anniversary)" },
  { id: "H003", name: "Dad (Birthday)" },
]

export default function DashboardPage() {
  return (
    <PageLayout>
      <HeroSection title="Dashboard" subtitle="Here's what's happening with your hearts and cards." />
      <div className="container mx-auto px-4 py-16 space-y-8">
        <div className="grid md:grid-cols-3 gap-6">
          <Card className="md:col-span-1">
            <CardHeader>
              <CardTitle>Your Hearts</CardTitle>
              <CardDescription>Collections of sentiments for your loved ones.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {hearts.map((heart) => (
                  <li key={heart.id} className="flex justify-between items-center">
                    <span>{heart.name}</span>
                    <Button variant="ghost" size="sm">
                      <Eye className="w-4 h-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter className="flex flex-col space-y-2">
              <Button asChild className="w-full">
                <Link href="/add-heart">
                  <PlusCircle className="w-4 h-4 mr-2" />
                  Add New Heart
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full bg-transparent">
                <Link href="/my-hearts">Manage All Hearts</Link>
              </Button>
            </CardFooter>
          </Card>

          <Card className="md:col-span-2">
            <CardHeader>
              <CardTitle>Recent Card Activity</CardTitle>
              <CardDescription>Track the status of your recent orders.</CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Recipient</TableHead>
                    <TableHead>Date Ordered</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {recentCards.map((card) => (
                    <TableRow key={card.id}>
                      <TableCell className="font-medium">{card.recipient}</TableCell>
                      <TableCell>{card.date}</TableCell>
                      <TableCell>
                        <CardStatusBadge status={card.status as any} />
                      </TableCell>
                      <TableCell>
                        <Button variant="outline" size="sm">
                          View Details
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </div>
      </div>
    </PageLayout>
  )
}
