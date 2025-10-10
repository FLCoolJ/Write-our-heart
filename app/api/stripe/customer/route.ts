import { NextResponse } from "next/server"
import Stripe from "stripe"
import { neon } from "@neondatabase/serverless"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
})
const sql = neon(process.env.POSTGRES_URL!)

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  if (!userId) {
    return NextResponse.json({ error: "User ID is required" }, { status: 400 })
  }

  try {
    const userResult = await sql`SELECT stripe_customer_id FROM users WHERE id = ${userId}`

    if (userResult.length === 0) {
      return NextResponse.json({ error: "User not found" }, { status: 404 })
    }

    const { stripe_customer_id } = userResult[0]

    if (!stripe_customer_id) {
      return NextResponse.json({ error: "Stripe customer ID not found for this user" }, { status: 404 })
    }

    const customer = await stripe.customers.retrieve(stripe_customer_id)
    const subscriptions = await stripe.subscriptions.list({
      customer: stripe_customer_id,
      status: "all",
    })

    return NextResponse.json({ customer, subscriptions: subscriptions.data })
  } catch (error) {
    console.error("Error fetching Stripe customer data:", error)
    const errorMessage = error instanceof Error ? error.message : "Unknown error"
    return NextResponse.json({ error: `Internal Server Error: ${errorMessage}` }, { status: 500 })
  }
}
