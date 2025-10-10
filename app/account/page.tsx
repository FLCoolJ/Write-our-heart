import { PageLayout } from "@/components/shared/page-layout"
import { HeroSection } from "@/components/shared/hero-section"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { NotificationPreferences } from "@/components/notification-preferences"

// This is a mock function. In a real app, you'd fetch this from your database.
async function getUserData() {
  return {
    name: "Alex Doe",
    email: "alex.doe@example.com",
    subscription: {
      plan: "Individual Plan",
      status: "Active",
      nextBillingDate: "July 30, 2025",
    },
  }
}

export default async function AccountPage() {
  const user = await getUserData()

  return (
    <PageLayout>
      <HeroSection title="My Account" subtitle={`Welcome back, ${user.name}!`} />
      <div className="container mx-auto px-4 py-16">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>Subscription Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold">Current Plan</p>
                  <p>{user.subscription.plan}</p>
                </div>
                <div>
                  <p className="font-semibold">Status</p>
                  <p className="text-green-600">{user.subscription.status}</p>
                </div>
                <div>
                  <p className="font-semibold">Next Billing Date</p>
                  <p>{user.subscription.nextBillingDate}</p>
                </div>
                <div className="flex space-x-4 pt-4">
                  <Button>Change Plan</Button>
                  <Button variant="outline">Cancel Subscription</Button>
                </div>
              </CardContent>
            </Card>
            <NotificationPreferences />
          </div>
          <div className="md:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Profile Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <p className="font-semibold">Name</p>
                  <p>{user.name}</p>
                </div>
                <div>
                  <p className="font-semibold">Email</p>
                  <p>{user.email}</p>
                </div>
                <Button variant="outline" className="w-full bg-transparent">
                  Edit Profile
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </PageLayout>
  )
}
