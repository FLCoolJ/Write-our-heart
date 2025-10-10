# Write Our Heart

This is a Next.js project for "Write Our Heart," a personalized poetry card service.

## Getting Started

First, run the development server:

\`\`\`bash
npm run dev
# or
yarn dev
# or
pnpm dev
\`\`\`

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Environment Variables

This project requires the following environment variables to be set. You can create a `.env.local` file in the root of your project to store them.

-   `POSTGRES_URL`: Your PostgreSQL database connection string.
-   `STRIPE_SECRET_KEY`: Your Stripe secret key.
-   `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: Your Stripe publishable key.
-   `STRIPE_PRICE_ID_INDIVIDUAL`: The Stripe Price ID for the individual plan.
-   `STRIPE_PRICE_ID_ENTERPRISE`: The Stripe Price ID for the enterprise plan.
-   `STRIPE_WEBHOOK_SECRET`: Your Stripe webhook signing secret.
-   `NEXT_PUBLIC_APP_URL`: The public URL of your application (e.g., `https://writeourheart.com`).
-   `EMAIL_USER`: The username for your email service.
-   `EMAIL_PASSWORD`: The password for your email service.
-   `TWILIO_ACCOUNT_SID`: Your Twilio Account SID.
-   `TWILIO_AUTH_TOKEN`: Your Twilio Auth Token.
-   `TWILIO_PHONE_NUMBER`: Your Twilio phone number.

## Deployment

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
