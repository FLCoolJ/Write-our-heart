import { Badge } from "@/components/ui/badge"

type CardStatus = "Writing" | "Needs Review" | "Shipped" | "Delivered" | "Canceled"

interface CardStatusBadgeProps {
  status: CardStatus
}

export function CardStatusBadge({ status }: CardStatusBadgeProps) {
  const statusStyles: Record<CardStatus, string> = {
    Writing: "bg-blue-100 text-blue-800",
    "Needs Review": "bg-yellow-100 text-yellow-800",
    Shipped: "bg-purple-100 text-purple-800",
    Delivered: "bg-green-100 text-green-800",
    Canceled: "bg-red-100 text-red-800",
  }

  return <Badge className={`border-transparent ${statusStyles[status]}`}>{status}</Badge>
}
