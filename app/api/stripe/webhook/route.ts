import { NextResponse } from "next/server"
import Stripe from "stripe"
import { headers } from "next/headers"
import { neon } from "@neondatabase/serverless"

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
  apiVersion: "2024-06-20",
})
const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET!
const sql = neon(process.env.POSTGRES_URL!)

async function handleSubscriptionUpdate(subscription: Stripe.Subscription) {
  const { customer, status, items } = subscription
  const priceId = items.data[0]?.price.id

  const userResult = await sql`SELECT id FROM users WHERE stripe_customer_id = ${customer as string}`
  if (userResult.length > 0) {
    const userId = userResult[0].id
    await sql`
      UPDATE users 
      SET subscription_status = ${status}, subscription_price_id = ${priceId}
      WHERE id = ${userId}
    `
    console.log(`Updated subscription status for user ${userId} to ${status}`)
  }
}

async function handleCheckoutSessionCompleted(session: Stripe.Checkout.Session) {
  const { userId } = session.metadata!
  const { customer, subscription } = session

  if (!userId || !customer || !subscription) {
    console.error("Missing data in checkout session")
    return
  }

  const sub = await stripe.subscriptions.retrieve(subscription as string)

  await sql`
    UPDATE users 
    SET stripe_customer_id = ${customer as string}, 
        stripe_subscription_id = ${subscription as string},
        subscription_status = ${sub.status},
        subscription_price_id = ${sub.items.data[0]?.price.id}
    WHERE id = ${userId}
  `
  console.log(`Linked user ${userId} to Stripe customer ${customer}`)
}

export async function POST(request: Request) {
  const body = await request.text()
  const signature = headers().get("stripe-signature")!

  let event: Stripe.Event

  try {
    event = stripe.webhooks.constructEvent(body, signature, webhookSecret)
  } catch (err) {
    const errorMessage = err instanceof Error ? err.message : "Unknown error"
    console.log(`❌ Error message: ${errorMessage}`)
    return NextResponse.json({ error: `Webhook Error: ${errorMessage}` }, { status: 400 })
  }

  try {
    switch (event.type) {
      case "checkout.session.completed":
        await handleCheckoutSessionCompleted(event.data.object as Stripe.Checkout.Session)
        break
      case "customer.subscription.updated":
      case "customer.subscription.deleted":
      case "customer.subscription.created":
        await handleSubscriptionUpdate(event.data.object as Stripe.Subscription)
        break
      default:
        console.log(`Unhandled event type ${event.type}`)
    }
  } catch (error) {
    console.error("Error handling webhook event:", error)
    return NextResponse.json({ error: "Webhook handler failed" }, { status: 500 })
  }

  return NextResponse.json({ received: true })
}
