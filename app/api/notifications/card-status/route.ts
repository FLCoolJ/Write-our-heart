import { NextResponse } from "next/server"
import { sendEmail, sendSms } from "@/lib/notifications"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { userId, cardId, status, userPreferences, userDetails } = body

    if (!userId || !cardId || !status || !userPreferences || !userDetails) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 })
    }

    const message = `Update on your card #${cardId}: The status is now "${status}".`

    // Send email if user has opted in
    if (userPreferences.email) {
      await sendEmail({
        to: userDetails.email,
        subject: `Your Write Our Heart Card Status Update`,
        text: message,
        html: `<p>${message}</p>`,
      })
    }

    // Send SMS if user has opted in and has a phone number
    if (userPreferences.sms && userDetails.phone) {
      await sendSms({
        to: userDetails.phone,
        body: message,
      })
    }

    return NextResponse.json({ message: "Notifications sent successfully" }, { status: 200 })
  } catch (error) {
    console.error("Error sending notification:", error)
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 })
  }
}
