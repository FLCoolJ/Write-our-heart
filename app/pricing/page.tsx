import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Check, X } from "lucide-react"
import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { PricingCard } from "@/components/pricing-card"

export default function PricingPage() {
  return (
    <PageLayout>
      {/* Hero Section */}
      <HeroSection
        title="Our Pricing Plans"
        subtitle="Choose the perfect subscription to start sending heartfelt, personalized cards."
      />

      {/* Pricing Table */}
      <section className="py-10 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-xl font-bold text-center mb-6 text-white">Beta Tester Pricing (Locked In Forever)</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Whisper Plan */}
            <Card className="bg-black border border-gray-800 h-full flex flex-col">
              <CardHeader className="pt-8 pb-6 text-center">
                <h3 className="text-xl font-bold text-white">Whisper Plan</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">$11.99</span>
                  <span className="text-gray-400">/month</span>
                  <p className="text-sm text-gray-500 mt-2">(Regular: $11.99 after launch)</p>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-3 flex-grow">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">2 Premium cards per month</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">US Postage included</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Personalized poetry</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Occasion reminders</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Cards expire after 2 months</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Additional cards: $4.99 each</span>
                  </li>
                  <li className="flex items-start">
                    <X className="h-5 w-5 text-gray-600 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-500">Custom Logo placement</span>
                  </li>
                </ul>
                <a href="https://launch.writeourheart.com" className="block w-full mt-6">
                  <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white">Get Started</Button>
                </a>
              </CardContent>
            </Card>

            {/* Heartbeat Plan */}
            <Card className="bg-black border border-yellow-500 h-full relative flex flex-col">
              <div className="absolute -top-4 left-0 right-0 flex justify-center">
                <Badge className="bg-yellow-500 text-black px-3 py-1">Most Popular</Badge>
              </div>
              <CardHeader className="pt-8 pb-4 text-center">
                <h3 className="text-xl font-bold text-white">Heartbeat Plan</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">$19.99</span>
                  <span className="text-gray-400">/month</span>
                  <p className="text-sm text-gray-500 mt-2">(Regular: $34.99 after launch)</p>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-3 flex-grow">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">4 Premium cards per month</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">US Postage included</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Personalized poetry</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Occasion reminders</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Cards expire after 2 months</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Additional cards: $4.99 each</span>
                  </li>
                  <li className="flex items-start">
                    <X className="h-5 w-5 text-gray-600 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-500">Custom Logo placement</span>
                  </li>
                </ul>
                <a href="https://launch.writeourheart.com" className="block w-full mt-6">
                  <Button className="w-full bg-yellow-500 hover:bg-yellow-600 text-black">Get Started</Button>
                </a>
              </CardContent>
            </Card>

            {/* Legacy Plan */}
            <Card className="bg-black border border-gray-800 h-full flex flex-col">
              <CardHeader className="pt-8 pb-6 text-center">
                <h3 className="text-xl font-bold text-white">Legacy Plan</h3>
                <div className="mt-4">
                  <span className="text-4xl font-bold text-white">$34.99</span>
                  <span className="text-gray-400">/month</span>
                  <p className="text-sm text-gray-500 mt-2">(Regular: $34.99 after launch)</p>
                </div>
              </CardHeader>
              <CardContent className="flex flex-col flex-grow">
                <ul className="space-y-3 flex-grow">
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">7 Premium cards per month</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">US Postage included</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Personalized poetry</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Occasion reminders</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Cards expire after 2 months</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Additional cards: $4.99 each</span>
                  </li>
                  <li className="flex items-start">
                    <Check className="h-5 w-5 text-yellow-500 flex-shrink-0 mt-1" />
                    <span className="ml-3 text-gray-300">Custom Logo placement</span>
                  </li>
                </ul>
                <a href="https://launch.writeourheart.com" className="block w-full mt-6">
                  <Button className="w-full bg-gray-800 hover:bg-gray-700 text-white">Get Started</Button>
                </a>
              </CardContent>
            </Card>

            {/* New Individual Plan */}
            <PricingCard
              planName="Individual"
              price="$25"
              priceId={process.env.STRIPE_PRICE_ID_INDIVIDUAL!}
              features={[
                "Up to 3 cards per month",
                "Personal poet assigned",
                "Review & revise poems",
                "Includes card, envelope & postage",
              ]}
              isPopular={false}
            />

            {/* New Enterprise Plan */}
            <PricingCard
              planName="Enterprise"
              price="$75"
              priceId={process.env.STRIPE_PRICE_ID_ENTERPRISE!}
              features={[
                "Up to 10 cards per month",
                "Dedicated poet & account manager",
                "Priority support",
                "Perfect for families & businesses",
              ]}
              isPopular={true}
            />
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">How We Compare</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              See how Write Our Heart stacks up against other greeting card services.
            </p>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full border-collapse">
              <thead>
                <tr className="border-b border-gray-800">
                  <th className="py-4 px-6 text-left text-gray-300">Feature</th>
                  <th className="py-4 px-6 text-center text-white">Write Our Heart</th>
                  <th className="py-4 px-6 text-center text-gray-400">Handwrytten</th>
                  <th className="py-4 px-6 text-center text-gray-400">SendOutCards</th>
                  <th className="py-4 px-6 text-center text-gray-400">American Greetings</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 text-gray-300">Price per card</td>
                  <td className="py-4 px-6 text-center text-white font-medium">$4.99 - $5.99</td>
                  <td className="py-4 px-6 text-center text-gray-400">$3.25 - $12+</td>
                  <td className="py-4 px-6 text-center text-gray-400">$2.98 - $4.18</td>
                  <td className="py-4 px-6 text-center text-gray-400">$3 - $5</td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 text-gray-300">Postage included</td>
                  <td className="py-4 px-6 text-center text-white">
                    <Check className="h-5 w-5 text-yellow-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 text-gray-300">Personalized poetry</td>
                  <td className="py-4 px-6 text-center text-white">
                    <Check className="h-5 w-5 text-yellow-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 text-gray-300">Occasion reminders</td>
                  <td className="py-4 px-6 text-center text-white">
                    <Check className="h-5 w-5 text-yellow-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                </tr>
                <tr className="border-b border-gray-800">
                  <td className="py-4 px-6 text-gray-300">Business branding</td>
                  <td className="py-4 px-6 text-center text-white">
                    <Check className="h-5 w-5 text-yellow-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <Check className="h-5 w-5 text-gray-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                </tr>
                <tr>
                  <td className="py-4 px-6 text-gray-300">Weekly batch processing</td>
                  <td className="py-4 px-6 text-center text-white">
                    <Check className="h-5 w-5 text-yellow-500 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                  <td className="py-4 px-6 text-center text-gray-400">
                    <X className="h-5 w-5 text-gray-600 mx-auto" />
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Everything you need to know about our pricing and subscription model.
            </p>
          </div>

          <div className="space-y-6">
            <Card className="bg-black border border-gray-800">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">How does the subscription work?</h3>
                <p className="text-gray-400">
                  You'll receive a set number of card credits each month based on your plan. You can use them anytime
                  you like.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-black border border-gray-800">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Do unused cards roll over?</h3>
                <p className="text-gray-400">
                  Yes, unused card credits from your monthly plan expire after 2 months. This gives you flexibility
                  while ensuring you're always sending fresh, timely content.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-black border border-gray-800">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">What happens if I need more cards than my plan includes?</h3>
                <p className="text-gray-400">
                  You can purchase additional cards for $4.99 each, which includes the card, envelope, and US postage.
                  International shipping is an additional $2.00 per card.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-black border border-gray-800">
              <CardContent className="p-6">
                <h3 className="text-xl font-bold mb-2">Can I cancel my subscription anytime?</h3>
                <p className="text-gray-400">
                  Yes, you can cancel your subscription at any time. Your plan will remain active until the end of your
                  current billing cycle.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-yellow-500 text-black">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Ready to Express What's in Your Heart?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Join today and start sending personalized poetry cards to the people who matter most.
          </p>
          <a href="https://launch.writeourheart.com" target="_blank" rel="noopener noreferrer">
            <Button className="bg-black hover:bg-gray-800 text-white text-lg py-6 px-8">Get Started</Button>
          </a>
          <p className="mt-4">
            Questions?{" "}
            <Link href="/contact" className="underline">
              Contact us
            </Link>
          </p>
        </div>
      </section>
    </PageLayout>
  )
}
