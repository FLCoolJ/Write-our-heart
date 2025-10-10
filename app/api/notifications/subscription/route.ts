import { NextResponse } from "next/server"
import { sendEmail } from "@/lib/notifications"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { eventType, userDetails, subscriptionDetails } = body

    if (!eventType || !userDetails) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    let subject = ""
    let text = ""

    switch (eventType) {
      case "subscription.created":
        subject = "Welcome to Write Our Heart!"
        text = `Hi ${userDetails.name}, your subscription for the ${subscriptionDetails.plan} is now active. We're so happy to have you!`
        break
      case "subscription.canceled":
        subject = "Your Write Our Heart Subscription has been canceled"
        text = `Hi ${userDetails.name}, we're sorry to see you go. Your subscription has been successfully canceled.`
        break
      case "payment.succeeded":
        subject = "Your Write Our Heart Payment Receipt"
        text = `Hi ${userDetails.name}, we've successfully processed your payment of ${subscriptionDetails.amount} for your ${subscriptionDetails.plan}. Thank you for your business!`
        break
      case "payment.failed":
        subject = "Action Required: Your Write Our Heart Payment Failed"
        text = `Hi ${userDetails.name}, we were unable to process your payment for your subscription. Please update your payment information to keep your account active.`
        break
      default:
        return NextResponse.json({ message: "Unknown event type" }, { status: 400 })
    }

    await sendEmail({
      to: userDetails.email,
      subject,
      text,
      html: `<p>${text}</p>`,
    })

    return NextResponse.json({ message: "Notification sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error sending subscription notification:", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}
