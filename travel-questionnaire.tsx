"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Progress } from "@/components/ui/progress"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Slider } from "@/components/ui/slider"
import {
  ChevronLeft,
  ChevronRight,
  Users,
  MapPin,
  Calendar,
  DollarSign,
  Heart,
  Mountain,
  Bed,
  Plane,
  Star,
} from "lucide-react"

interface QuestionnaireData {
  destination: string
  travelStyle: string[]
  groupSize: number
  adults: number
  children: number
  infants: number
  childAges: number[]
  infantAges: number[]
  budget: number[]
  duration: string
  accommodation: string[]
  activities: string[]
  specialRequests: string
  dietaryRestrictions: string[]
  accessibility: string[]
}

export function TravelQuestionnaire() {
  const [currentStep, setCurrentStep] = useState(0)
  const [isOpen, setIsOpen] = useState(false)
  const [formData, setFormData] = useState<QuestionnaireData>({
    destination: "",
    travelStyle: [],
    groupSize: 2,
    adults: 2,
    children: 0,
    infants: 0,
    childAges: [],
    infantAges: [],
    budget: [5000],
    duration: "",
    accommodation: [],
    activities: [],
    specialRequests: "",
    dietaryRestrictions: [],
    accessibility: [],
  })

  const totalSteps = 7
  const progress = ((currentStep + 1) / totalSteps) * 100

  const updateFormData = (field: keyof QuestionnaireData, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const toggleArrayItem = (field: keyof QuestionnaireData, item: string) => {
    const currentArray = formData[field] as string[]
    const newArray = currentArray.includes(item) ? currentArray.filter((i) => i !== item) : [...currentArray, item]
    updateFormData(field, newArray)
  }

  const nextStep = () => {
    if (currentStep < totalSteps - 1) {
      setCurrentStep(currentStep + 1)
    }
  }

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSubmit = () => {
    console.log("Questionnaire submitted:", formData)
    setIsOpen(false)
    // Scroll to recommendations section
    const recommendations = document.getElementById("recommendations-section")
    recommendations?.scrollIntoView({ behavior: "smooth" })
  }

  if (!isOpen) {
    return (
      <section id="travel-questionnaire" className="py-16 px-4 bg-gradient-to-r from-primary/5 to-secondary/5">
        <div className="container mx-auto max-w-4xl text-center">
          <div className="space-y-6">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Heart className="w-8 h-8 text-primary" />
            </div>
            <h2 className="text-3xl font-bold">Tell Us About Your Dream Trip</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Answer a few quick questions and our AI will create personalized recommendations from across the web,
              tailored specifically to your preferences and budget.
            </p>
            <Button size="lg" onClick={() => setIsOpen(true)} className="text-lg px-8 bg-primary hover:bg-primary/90">
              Start Planning Your Journey
            </Button>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-r from-primary/5 to-secondary/5">
      <div className="container mx-auto max-w-2xl">
        <Card className="shadow-xl border-border bg-card">
          <CardHeader className="text-center">
            <CardTitle className="text-2xl text-card-foreground">Travel Preferences</CardTitle>
            <div className="space-y-2">
              <Progress value={progress} className="w-full" />
              <p className="text-sm text-muted-foreground">
                Step {currentStep + 1} of {totalSteps}
              </p>
            </div>
          </CardHeader>

          <CardContent className="space-y-6">
            {/* Step 1: Destination */}
            {currentStep === 0 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <MapPin className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">Where would you like to go?</h3>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="destination">Destination</Label>
                  <Input
                    id="destination"
                    placeholder="e.g., Africa, Kenya, Maasai Mara"
                    value={formData.destination}
                    onChange={(e) => updateFormData("destination", e.target.value)}
                  />
                </div>
                <div className="space-y-3">
                  <Label>Travel Style</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {["Adventure", "Luxury", "Budget", "Family", "Romantic", "Solo", "Cultural", "Relaxation"].map(
                      (style) => (
                        <Button
                          key={style}
                          variant={formData.travelStyle.includes(style) ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleArrayItem("travelStyle", style)}
                        >
                          {style}
                        </Button>
                      ),
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Group Details */}
            {currentStep === 1 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <Users className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">Who's traveling?</h3>
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="adults">Adults</Label>
                    <Input
                      id="adults"
                      type="number"
                      min="1"
                      value={formData.adults}
                      onChange={(e) => updateFormData("adults", Number.parseInt(e.target.value))}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="children">Children (2-17)</Label>
                    <Input
                      id="children"
                      type="number"
                      min="0"
                      value={formData.children}
                      onChange={(e) => {
                        const childCount = Number.parseInt(e.target.value)
                        updateFormData("children", childCount)
                        updateFormData("childAges", Array(childCount).fill(5))
                      }}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="infants">Infants (0-2)</Label>
                    <Input
                      id="infants"
                      type="number"
                      min="0"
                      value={formData.infants}
                      onChange={(e) => {
                        const infantCount = Number.parseInt(e.target.value)
                        updateFormData("infants", infantCount)
                        updateFormData("infantAges", Array(infantCount).fill(1))
                      }}
                    />
                  </div>
                </div>
                {formData.children > 0 && (
                  <div className="space-y-2">
                    <Label>Children's Ages</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {Array.from({ length: formData.children }).map((_, index) => (
                        <Input
                          key={index}
                          type="number"
                          min="2"
                          max="17"
                          placeholder={`Child ${index + 1}`}
                          value={formData.childAges[index] || ""}
                          onChange={(e) => {
                            const newAges = [...formData.childAges]
                            newAges[index] = Number.parseInt(e.target.value)
                            updateFormData("childAges", newAges)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
                {formData.infants > 0 && (
                  <div className="space-y-2">
                    <Label>Infants' Ages (in months)</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {Array.from({ length: formData.infants }).map((_, index) => (
                        <Input
                          key={index}
                          type="number"
                          min="0"
                          max="24"
                          placeholder={`Infant ${index + 1}`}
                          value={formData.infantAges[index] || ""}
                          onChange={(e) => {
                            const newAges = [...formData.infantAges]
                            newAges[index] = Number.parseInt(e.target.value)
                            updateFormData("infantAges", newAges)
                          }}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 3: Budget */}
            {currentStep === 2 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <DollarSign className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">What's your budget?</h3>
                  <p className="text-sm text-muted-foreground">Per person in AED</p>
                </div>
                <div className="space-y-4">
                  <div className="px-4">
                    <Slider
                      value={formData.budget}
                      onValueChange={(value) => updateFormData("budget", value)}
                      max={20000}
                      min={1000}
                      step={500}
                      className="w-full"
                    />
                  </div>
                  <div className="text-center">
                    <div className="text-2xl font-bold text-primary">{formData.budget[0].toLocaleString()} AED</div>
                    <div className="text-sm text-muted-foreground">per person</div>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs">
                    <Button
                      variant={formData.budget[0] <= 3000 ? "default" : "outline"}
                      size="sm"
                      onClick={() => updateFormData("budget", [2500])}
                    >
                      Budget
                    </Button>
                    <Button
                      variant={formData.budget[0] > 3000 && formData.budget[0] <= 8000 ? "default" : "outline"}
                      size="sm"
                      onClick={() => updateFormData("budget", [5500])}
                    >
                      Mid-range
                    </Button>
                    <Button
                      variant={formData.budget[0] > 8000 ? "default" : "outline"}
                      size="sm"
                      onClick={() => updateFormData("budget", [12000])}
                    >
                      Luxury
                    </Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Duration */}
            {currentStep === 3 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <Calendar className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">How long is your trip?</h3>
                </div>
                <RadioGroup value={formData.duration} onValueChange={(value) => updateFormData("duration", value)}>
                  {["1-3 days", "4-7 days", "1-2 weeks", "2-3 weeks", "1 month+", "Flexible"].map((duration) => (
                    <div key={duration} className="flex items-center space-x-2">
                      <RadioGroupItem value={duration} id={duration} />
                      <Label htmlFor={duration}>{duration}</Label>
                    </div>
                  ))}
                </RadioGroup>
              </div>
            )}

            {/* Step 5: Accommodation */}
            {currentStep === 4 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <Bed className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">Where would you like to stay?</h3>
                  <p className="text-sm text-muted-foreground">Select all that interest you</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Luxury Hotels",
                    "Boutique Hotels",
                    "Safari Lodges",
                    "Glamping",
                    "Eco Lodges",
                    "Resorts",
                    "Vacation Rentals",
                    "Hostels",
                  ].map((accommodation) => (
                    <Button
                      key={accommodation}
                      variant={formData.accommodation.includes(accommodation) ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleArrayItem("accommodation", accommodation)}
                    >
                      {accommodation}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 6: Activities */}
            {currentStep === 5 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <Mountain className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">What activities interest you?</h3>
                  <p className="text-sm text-muted-foreground">Select all that apply</p>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    "Safari",
                    "Trekking",
                    "Photography",
                    "Cultural Tours",
                    "Wildlife Viewing",
                    "Adventure Sports",
                    "Spa & Wellness",
                    "Local Cuisine",
                    "Shopping",
                    "Nightlife",
                    "Museums",
                    "Beach Activities",
                  ].map((activity) => (
                    <Button
                      key={activity}
                      variant={formData.activities.includes(activity) ? "default" : "outline"}
                      size="sm"
                      onClick={() => toggleArrayItem("activities", activity)}
                    >
                      {activity}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Step 7: Special Requirements */}
            {currentStep === 6 && (
              <div className="space-y-4">
                <div className="text-center space-y-2">
                  <Star className="w-12 h-12 text-primary mx-auto" />
                  <h3 className="text-xl font-semibold">Any special requirements?</h3>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label>Dietary Restrictions</Label>
                    <div className="flex flex-wrap gap-2">
                      {["Vegetarian", "Vegan", "Halal", "Kosher", "Gluten-free", "No restrictions"].map((diet) => (
                        <Button
                          key={diet}
                          variant={formData.dietaryRestrictions.includes(diet) ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleArrayItem("dietaryRestrictions", diet)}
                        >
                          {diet}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Accessibility Needs</Label>
                    <div className="flex flex-wrap gap-2">
                      {[
                        "Wheelchair accessible",
                        "Mobility assistance",
                        "Visual assistance",
                        "Hearing assistance",
                        "None",
                      ].map((access) => (
                        <Button
                          key={access}
                          variant={formData.accessibility.includes(access) ? "default" : "outline"}
                          size="sm"
                          onClick={() => toggleArrayItem("accessibility", access)}
                        >
                          {access}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="special-requests">Additional Requests</Label>
                    <Textarea
                      id="special-requests"
                      placeholder="e.g., Need nanny service, prefer Michelin star restaurants, private guides..."
                      value={formData.specialRequests}
                      onChange={(e) => updateFormData("specialRequests", e.target.value)}
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Navigation */}
            <div className="flex justify-between pt-6">
              <Button
                variant="outline"
                onClick={prevStep}
                disabled={currentStep === 0}
                className="border-border bg-transparent"
              >
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>

              {currentStep === totalSteps - 1 ? (
                <Button onClick={handleSubmit} className="px-8 bg-primary hover:bg-primary/90">
                  Get My Recommendations
                  <Plane className="w-4 h-4 ml-2" />
                </Button>
              ) : (
                <Button onClick={nextStep} className="bg-primary hover:bg-primary/90">
                  Next
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  )
}
