"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { useState } from "react"

export function NotificationPreferences() {
  const [emailNotifications, setEmailNotifications] = useState({
    cardStatus: true,
    subscriptionUpdates: true,
    promotions: false,
  })

  const [smsNotifications, setSmsNotifications] = useState({
    cardStatus: true,
  })

  const handleEmailChange = (id: keyof typeof emailNotifications) => {
    setEmailNotifications((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  const handleSmsChange = (id: keyof typeof smsNotifications) => {
    setSmsNotifications((prev) => ({ ...prev, [id]: !prev[id] }))
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notification Preferences</CardTitle>
        <CardDescription>Manage how you receive updates from us.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <h3 className="font-semibold mb-4">Email Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="email-card-status">Card Status Updates</Label>
              <Switch
                id="email-card-status"
                checked={emailNotifications.cardStatus}
                onCheckedChange={() => handleEmailChange("cardStatus")}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="email-subscription">Subscription & Billing</Label>
              <Switch
                id="email-subscription"
                checked={emailNotifications.subscriptionUpdates}
                onCheckedChange={() => handleEmailChange("subscriptionUpdates")}
              />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="email-promotions">Promotions & News</Label>
              <Switch
                id="email-promotions"
                checked={emailNotifications.promotions}
                onCheckedChange={() => handleEmailChange("promotions")}
              />
            </div>
          </div>
        </div>
        <div>
          <h3 className="font-semibold mb-4">SMS Notifications</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="sms-card-status">Card Status Updates</Label>
              <Switch
                id="sms-card-status"
                checked={smsNotifications.cardStatus}
                onCheckedChange={() => handleSmsChange("cardStatus")}
              />
            </div>
          </div>
        </div>
        <div className="pt-4">
          <Button>Save Preferences</Button>
        </div>
      </CardContent>
    </Card>
  )
}
