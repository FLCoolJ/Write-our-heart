"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { CheckCircle, ArrowRight, XCircle, Lock, MessageSquare, Gift, Zap } from "lucide-react"
import TestimonialCard from "@/components/testimonial-card"
import HowItWorksStep from "@/components/how-it-works-step"
import Footer from "@/components/footer"

export default function Home() {
  return (
    <div className="min-h-screen bg-black text-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 bg-gradient-to-br from-yellow-400 to-yellow-600"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <h1 className="text-4xl md:text-6xl font-bold leading-tight">
                Help Us Perfect Personalized Poetry Cards
              </h1>
              <p className="text-lg md:text-xl text-gray-200">
                Join 50 beta families testing Write Our Heart - Get founding member pricing locked in forever
              </p>
              <ul className="space-y-4 text-lg md:text-xl text-gray-200">
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-7 w-7 text-yellow-500 flex-shrink-0" />
                  <span>
                    <span className="font-bold text-white">Personalized Poetry</span> Written Just For You
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-7 w-7 text-yellow-500 flex-shrink-0" />
                  <span>
                    <span className="font-bold text-white">Delivered On Time</span>, Every Time
                  </span>
                </li>
                <li className="flex items-center gap-3">
                  <CheckCircle className="h-7 w-7 text-yellow-500 flex-shrink-0" />
                  <span>
                    <span className="font-bold text-white">All-Inclusive:</span> Cards + Postage Included
                  </span>
                </li>
              </ul>
              <div className="pt-4">
                <button
                  onClick={() => window.dispatchEvent(new Event("openBetaPopup"))}
                  className="bg-yellow-500 hover:bg-yellow-600 text-black text-lg font-bold py-6 px-8 w-full sm:w-auto tracking-wider rounded-md transition-colors cursor-pointer"
                >
                  GET STARTED
                </button>
              </div>
            </div>
            <div className="relative">
              <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl transform rotate-3 transition-transform hover:rotate-0">
                <img
                  src="/images/valentine-card-sample.png"
                  alt="Personalized Valentine's Day greeting card with red cardinals and roses"
                  className="w-full h-auto"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 z-0 rounded-lg overflow-hidden shadow-2xl bg-black border border-yellow-500/30 w-full h-full"></div>
            </div>
          </div>
        </div>
      </section>

      {/* What Beta Testers Get Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">What Beta Testers Get</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Lock className="h-12 w-12 text-yellow-500" />
              </div>
              <h3 className="text-lg font-bold">Founding Member Pricing Forever</h3>
              <p className="text-base text-gray-300">Lock in $8.99/month vs $11.99 launch price</p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <MessageSquare className="h-12 w-12 text-yellow-500" />
              </div>
              <h3 className="text-lg font-bold">Direct Input on Features</h3>
              <p className="text-base text-gray-300">Shape the product with your feedback</p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Gift className="h-12 w-12 text-yellow-500" />
              </div>
              <h3 className="text-lg font-bold">2 Bonus Cards</h3>
              <p className="text-base text-gray-300">Extra cards to try the service</p>
            </div>

            <div className="text-center space-y-4">
              <div className="flex justify-center">
                <Zap className="h-12 w-12 text-yellow-500" />
              </div>
              <h3 className="text-lg font-bold">First Access to New Features</h3>
              <p className="text-base text-gray-300">Be first to try everything new</p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Need From You Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-black">What We Need From You</h2>

          <div className="max-w-3xl mx-auto space-y-6">
            <div className="flex items-start gap-4">
              <span className="text-2xl text-[#F59E0B]">✓</span>
              <p className="text-lg font-bold text-black">Send at least 3 cards in your first month</p>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-2xl text-[#F59E0B]">✓</span>
              <p className="text-lg font-bold text-black">Give us feedback via 5-minute survey</p>
            </div>

            <div className="flex items-start gap-4">
              <span className="text-2xl text-[#F59E0B]">✓</span>
              <p className="text-lg font-bold text-black">Tell us what works and what doesn't</p>
            </div>
          </div>

          <p className="text-lg text-center text-gray-600 mt-8 max-w-2xl mx-auto">
            The Commitment: Help us nail the poetry tone and test our scheduling system
          </p>
        </div>
      </section>

      {/* Why Choose Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Why Choose Write Our Heart</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="text-center space-y-4">
              <div className="text-yellow-500 text-4xl mb-4">✍️</div>
              <h3 className="text-xl font-bold">Personalized Poetry</h3>
              <p className="text-gray-400">
                Every card features custom poetry based on your relationship and sentiment, not generic pre-written
                text.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="text-yellow-500 text-4xl mb-4">💰</div>
              <h3 className="text-xl font-bold">All-Inclusive Pricing</h3>
              <p className="text-gray-400">
                Cards, envelopes, and US postage included in every subscription. No hidden fees or extra charges.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="text-yellow-500 text-4xl mb-4">📅</div>
              <h3 className="text-xl font-bold">Never Miss an Occasion</h3>
              <p className="text-gray-400">
                Our system tracks important dates and ensures cards arrive on time, every time.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="text-yellow-500 text-4xl mb-4">🖨️</div>
              <h3 className="text-xl font-bold">Weekly Batch Processing</h3>
              <p className="text-gray-400">
                Cards printed every Monday and mailed Tuesday, ensuring consistent quality and reliable delivery.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="text-yellow-500 text-4xl mb-4">💼</div>
              <h3 className="text-xl font-bold">Business Solutions</h3>
              <p className="text-gray-400">
                Add your logo to cards and envelopes. Perfect for client appreciation and relationship building.
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="text-yellow-500 text-4xl mb-4">✅</div>
              <h3 className="text-xl font-bold">Satisfaction Guaranteed</h3>
              <p className="text-gray-400">
                If your card is damaged or undelivered, we'll resend at no charge. Your satisfaction is our priority.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-10">Why Store-Bought Cards Fail You</h2>
          <div className="text-left inline-block">
            <ul className="space-y-4 text-xl text-gray-300">
              <li className="flex items-start gap-3">
                <XCircle className="h-6 w-6 text-red-400 flex-shrink-0 mt-1" />
                <span>
                  <span className="font-bold text-white">Generic messages</span> everyone uses
                </span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="h-6 w-6 text-red-400 flex-shrink-0 mt-1" />
                <span>
                  <span className="font-bold text-white">Forgotten</span> important dates
                </span>
              </li>
              <li className="flex items-start gap-3">
                <XCircle className="h-6 w-6 text-red-400 flex-shrink-0 mt-1" />
                <span>
                  <span className="font-bold text-white">Can't find</span> the right words
                </span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">How We Solve It</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <HowItWorksStep step={1} title="ADD YOUR PEOPLE" description="→ Enter names & occasions" />
            <HowItWorksStep step={2} title="TELL US YOUR FEELINGS" description="→ We write custom poetry" />
            <HowItWorksStep step={3} title="WE HANDLE EVERYTHING" description="→ Print, mail, deliver perfectly" />
          </div>
          <div className="mt-16 text-center">
            <Button asChild className="bg-yellow-500 hover:bg-yellow-600 text-black text-lg py-6 px-8">
              <Link href="/how-it-works">
                Learn More <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6">What Our Users Say</h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Join our growing community of people who never miss an important occasion.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <TestimonialCard
              quote="The poetry they created captured exactly what I wanted to say to my mom on her birthday. It was like they read my mind!"
              author="Sarah K."
              role="Marketing Director"
              rating={5}
            />
            <TestimonialCard
              quote="As a small business owner, I use Write Our Heart to send thank you cards to clients. The personalized touch has helped me retain more customers."
              author="Michael T."
              role="Financial Advisor"
              rating={5}
            />
            <TestimonialCard
              quote="I'm terrible with words but wanted to tell my wife how much she means to me. The card they created brought her to tears - in a good way!"
              author="David L."
              role="Software Engineer"
              rating={5}
            />
          </div>
        </div>
      </section>

      {/* Sample Cards Section */}
      <section className="py-20 px-4 bg-gray-900">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-6">See Real Poetry Examples</h2>
          <p className="text-xl text-gray-300 text-center mb-12 max-w-2xl mx-auto">
            Every card features personalized poetry written just for you and your relationship.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto mb-12">
            {/* Mother's Day Card */}
            <div className="space-y-4">
              <div className="rounded-lg overflow-hidden shadow-xl border-2 border-gray-700 hover:border-yellow-500 transition-colors">
                <img
                  src="/images/mothers-day-card.png"
                  alt="Mother's Day card with mother and child"
                  className="w-full h-auto"
                />
              </div>
              <div className="text-sm text-gray-400 italic leading-relaxed">
                "Through sleepless nights and endless days, You held my hand in gentle ways..."
              </div>
            </div>

            {/* Valentine's Day Card */}
            <div className="space-y-4">
              <div className="rounded-lg overflow-hidden shadow-xl border-2 border-yellow-500">
                <img
                  src="/images/valentine-card-sample.png"
                  alt="Valentine's Day card with cardinals"
                  className="w-full h-auto"
                />
              </div>
              <div className="text-sm text-gray-400 italic leading-relaxed">
                "Two hearts that beat as one today, Like cardinals in love's sweet play..."
              </div>
            </div>

            {/* Sympathy Card */}
            <div className="space-y-4">
              <div className="rounded-lg overflow-hidden shadow-xl border-2 border-gray-700 hover:border-yellow-500 transition-colors">
                <img
                  src="/images/sympathy-card.png"
                  alt="Sympathy card with peaceful doves"
                  className="w-full h-auto"
                />
              </div>
              <div className="text-sm text-gray-400 italic leading-relaxed">
                "Like doves that rise on peaceful wings, May memories bring you gentler things..."
              </div>
            </div>
          </div>

          <div className="text-center">
            <Link href="/samples" className="text-yellow-500 hover:underline text-lg inline-flex items-center gap-2">
              View Full Sample Gallery & Complete Poems <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20 px-4 bg-black">
        <div className="container mx-auto px-4 max-w-3xl">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">Beta Tester Questions</h2>

          <div className="space-y-6">
            <div className="border-b border-gray-800 pb-6">
              <h3 className="text-xl font-bold mb-3">When does the beta start?</h3>
              <p className="text-gray-400">
                We're launching with the first 50 sign-ups on October 15th, 2025. Once we hit 50 testers, beta closes.
              </p>
            </div>

            <div className="border-b border-gray-800 pb-6">
              <h3 className="text-xl font-bold mb-3">How long is the beta period?</h3>
              <p className="text-gray-400">
                3 months of testing, then we launch publicly in January 2026. Your locked-in pricing continues forever.
              </p>
            </div>

            <div className="border-b border-gray-800 pb-6">
              <h3 className="text-xl font-bold mb-3">How does the subscription work?</h3>
              <p className="text-gray-400">
                You'll receive card credits each month based on your plan. Cards are printed every Monday and mailed
                Tuesday. Unused credits expire after 6 months.
              </p>
            </div>

            <div className="border-b border-gray-800 pb-6">
              <h3 className="text-xl font-bold mb-3">How long does delivery take?</h3>
              <p className="text-gray-400">
                Cards are printed every Monday and mailed every Tuesday. Delivery typically takes 3-5 business days
                within the US.
              </p>
            </div>

            <div className="border-b border-gray-800 pb-6">
              <h3 className="text-xl font-bold mb-3">Can I cancel anytime?</h3>
              <p className="text-gray-400">
                Yes, but your locked-in beta pricing ends if you cancel. If you rejoin later, you'll pay regular launch
                prices.
              </p>
            </div>

            <div className="border-b border-gray-800 pb-6">
              <h3 className="text-xl font-bold mb-3">What if I hate my card?</h3>
              <p className="text-gray-400">
                We'll rewrite it free or give you a full refund. During beta, we especially want to know what's not
                working so we can fix it.
              </p>
            </div>

            <div className="pb-6">
              <h3 className="text-xl font-bold mb-3">Can I see examples of the poetry?</h3>
              <p className="text-gray-400">
                Yes! Visit our{" "}
                <Link href="/samples" className="text-yellow-500 hover:underline">
                  sample gallery
                </Link>{" "}
                to see personalized poetry for different occasions and relationships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-yellow-500 text-black">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Never Miss Another Important Occasion</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Start sending meaningful, personalized poetry cards to the people who matter most.
          </p>
          <button
            onClick={() => window.dispatchEvent(new Event("openBetaPopup"))}
            className="bg-black hover:bg-gray-800 text-white text-lg py-6 px-8 rounded-md transition-colors cursor-pointer font-semibold"
          >
            Get Started Now
          </button>
        </div>
      </section>

      <Footer />
    </div>
  )
}
