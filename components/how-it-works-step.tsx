interface HowItWorksStepProps {
  step: number
  title: string
  description: string
}

export default function HowItWorksStep({ step, title, description }: HowItWorksStepProps) {
  return (
    <div className="space-y-3 text-center">
      <div className="flex items-center justify-center gap-4">
        <div className="bg-yellow-500 text-black rounded-full h-10 w-10 flex items-center justify-center font-bold text-xl flex-shrink-0">
          {step}
        </div>
        <h3 className="text-2xl font-bold">{title}</h3>
      </div>
      <p className="text-lg text-gray-400">{description}</p>
    </div>
  )
}
