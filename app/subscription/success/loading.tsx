import { PageLayout } from "@/components/shared/page-layout"
import { Loader2 } from "lucide-react"

export default function Loading() {
  return (
    <PageLayout>
      <div className="flex flex-col items-center justify-center min-h-[80vh] text-center">
        <Loader2 className="w-12 h-12 animate-spin mb-4" />
        <h1 className="text-2xl font-semibold">Finalizing Your Subscription...</h1>
        <p className="text-gray-500">Please wait while we set up your account.</p>
      </div>
    </PageLayout>
  )
}
