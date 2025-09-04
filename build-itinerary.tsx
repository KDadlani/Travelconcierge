"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Slider } from "@/components/ui/slider"
import { ArrowLeft, ArrowRight, MapPin, Users, Heart, Calendar, DollarSign } from "lucide-react"

interface BuildItineraryProps {
  onComplete: (data: any) => void
  onBack: () => void
}

export function BuildItinerary({ onComplete, onBack }: BuildItineraryProps) {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    destination: "",
    adults: 2,
    children: 0,
    infants: 0,
    tripType: "",
    customTripType: "",
    budget: [2000],
    duration: 7,
  })

  const totalSteps = 5

  const handleNext = () => {
    if (step < totalSteps) {
      setStep(step + 1)
    } else {
      // Generate itinerary
      onComplete(formData)
    }
  }

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1)
    } else {
      onBack()
    }
  }

  const updateFormData = (key: string, value: any) => {
    setFormData((prev) => ({ ...prev, [key]: value }))
  }

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-4 md:p-6 border-b border-sage-200">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <Button variant="ghost" onClick={handleBack} className="text-slate-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-lg font-semibold text-slate-800">Build Your Itinerary</h1>
          <div className="text-sm text-slate-500">
            {step}/{totalSteps}
          </div>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="px-4 md:px-6 py-4">
        <div className="max-w-2xl mx-auto">
          <div className="w-full bg-sage-100 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-sage-400 to-rose-400 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="max-w-2xl mx-auto w-full">
          <Card className="p-8 bg-white/80 backdrop-blur-sm">
            {step === 1 && (
              <div className="text-center">
                <MapPin className="w-12 h-12 text-sage-500 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">Where are you going?</h2>
                <p className="text-slate-600 mb-6">Tell us your dream destination</p>
                <Input
                  placeholder="e.g., Tokyo, Japan"
                  value={formData.destination}
                  onChange={(e) => updateFormData("destination", e.target.value)}
                  className="text-center text-lg py-6"
                />
              </div>
            )}

            {step === 2 && (
              <div className="text-center">
                <Users className="w-12 h-12 text-sage-500 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">Who's traveling?</h2>
                <p className="text-slate-600 mb-6">Let us know your group size</p>

                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Adults</span>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateFormData("adults", Math.max(1, formData.adults - 1))}
                      >
                        -
                      </Button>
                      <span className="w-8 text-center">{formData.adults}</span>
                      <Button variant="outline" size="sm" onClick={() => updateFormData("adults", formData.adults + 1)}>
                        +
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Children (3-17)</span>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateFormData("children", Math.max(0, formData.children - 1))}
                      >
                        -
                      </Button>
                      <span className="w-8 text-center">{formData.children}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateFormData("children", formData.children + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-slate-700">Infants (0-2)</span>
                    <div className="flex items-center gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateFormData("infants", Math.max(0, formData.infants - 1))}
                      >
                        -
                      </Button>
                      <span className="w-8 text-center">{formData.infants}</span>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => updateFormData("infants", formData.infants + 1)}
                      >
                        +
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {step === 3 && (
              <div className="text-center">
                <Heart className="w-12 h-12 text-rose-500 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">What type of trip?</h2>
                <p className="text-slate-600 mb-6">Choose your travel style</p>

                <div className="grid grid-cols-1 gap-3 mb-4">
                  {["Family", "Friends", "Romantic"].map((type) => (
                    <Button
                      key={type}
                      variant={formData.tripType === type ? "default" : "outline"}
                      className="py-4"
                      onClick={() => updateFormData("tripType", type)}
                    >
                      {type}
                    </Button>
                  ))}
                  <Button
                    variant={formData.tripType === "Other" ? "default" : "outline"}
                    className="py-4"
                    onClick={() => updateFormData("tripType", "Other")}
                  >
                    Other
                  </Button>
                </div>

                {formData.tripType === "Other" && (
                  <Input
                    placeholder="e.g., Babymoon, Bachelorette, Anniversary"
                    value={formData.customTripType}
                    onChange={(e) => updateFormData("customTripType", e.target.value)}
                    className="mt-4"
                  />
                )}
              </div>
            )}

            {step === 4 && (
              <div className="text-center">
                <Calendar className="w-12 h-12 text-sage-500 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">How long is your trip?</h2>
                <p className="text-slate-600 mb-6">Number of days</p>

                <div className="space-y-6">
                  <div className="text-4xl font-bold text-sage-600">{formData.duration} days</div>
                  <Slider
                    value={[formData.duration]}
                    onValueChange={(value) => updateFormData("duration", value[0])}
                    max={30}
                    min={1}
                    step={1}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>1 day</span>
                    <span>30 days</span>
                  </div>
                </div>
              </div>
            )}

            {step === 5 && (
              <div className="text-center">
                <DollarSign className="w-12 h-12 text-sage-500 mx-auto mb-4" />
                <h2 className="text-2xl font-semibold text-slate-800 mb-2">What's your budget?</h2>
                <p className="text-slate-600 mb-6">Per person (USD)</p>

                <div className="space-y-6">
                  <div className="text-4xl font-bold text-sage-600">${formData.budget[0].toLocaleString()}</div>
                  <Slider
                    value={formData.budget}
                    onValueChange={(value) => updateFormData("budget", value)}
                    max={10000}
                    min={500}
                    step={100}
                    className="w-full"
                  />
                  <div className="flex justify-between text-sm text-slate-500">
                    <span>$500</span>
                    <span>$10,000+</span>
                  </div>
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-center">
              <Button
                onClick={handleNext}
                className="px-8 py-3 bg-gradient-to-r from-sage-500 to-rose-500 hover:from-sage-600 hover:to-rose-600"
                disabled={step === 1 && !formData.destination}
              >
                {step === totalSteps ? "Generate Itinerary" : "Continue"}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
