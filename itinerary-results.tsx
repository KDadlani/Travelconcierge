"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Download, Share2, Edit, MapPin, Clock, DollarSign } from "lucide-react"

interface ItineraryResultsProps {
  data: any
  onBack: () => void
  onEdit: () => void
}

export function ItineraryResults({ data, onBack, onEdit }: ItineraryResultsProps) {
  const [selectedTemplate, setSelectedTemplate] = useState("beach")

  // Mock itinerary data based on user input
  const itinerary = {
    destination: data?.destination || "Tokyo, Japan",
    duration: data?.duration || 7,
    budget: data?.budget?.[0] || 3000,
    days: [
      {
        day: 1,
        title: "Arrival & Shibuya Exploration",
        activities: [
          { time: "10:00 AM", title: "Arrive at Narita Airport", type: "transport", icon: "✈️" },
          { time: "2:00 PM", title: "Check into Hotel in Shibuya", type: "accommodation", icon: "🏨" },
          { time: "4:00 PM", title: "Shibuya Crossing Experience", type: "sightseeing", icon: "📸" },
          { time: "7:00 PM", title: "Dinner at Izakaya Torikizoku", type: "dining", icon: "🍜" },
        ],
      },
      {
        day: 2,
        title: "Traditional Tokyo",
        activities: [
          { time: "9:00 AM", title: "Visit Senso-ji Temple", type: "sightseeing", icon: "⛩️" },
          { time: "11:00 AM", title: "Explore Nakamise Shopping Street", type: "shopping", icon: "🛍️" },
          { time: "1:00 PM", title: "Lunch at Tempura Daikokuya", type: "dining", icon: "🍤" },
          { time: "3:00 PM", title: "Tokyo National Museum", type: "culture", icon: "🏛️" },
        ],
      },
      {
        day: 3,
        title: "Modern Tokyo & Pop Culture",
        activities: [
          { time: "10:00 AM", title: "Harajuku & Takeshita Street", type: "shopping", icon: "🌈" },
          { time: "12:00 PM", title: "Meiji Shrine", type: "sightseeing", icon: "🌳" },
          { time: "2:00 PM", title: "Lunch in Omotesando", type: "dining", icon: "🥗" },
          { time: "4:00 PM", title: "TeamLab Borderless", type: "experience", icon: "🎨" },
        ],
      },
    ],
  }

  const templates = [
    { id: "beach", name: "Beach Vibes", preview: "/placeholder-i25cg.png" },
    { id: "mountain", name: "Mountain Adventure", preview: "/placeholder-ry5bd.png" },
    { id: "city", name: "Urban Explorer", preview: "/placeholder-0a7qo.png" },
    { id: "cultural", name: "Cultural Journey", preview: "/placeholder-mld0l.png" },
  ]

  const handleDownload = () => {
    // Mock download functionality
    alert(`Downloading itinerary with ${templates.find((t) => t.id === selectedTemplate)?.name} template...`)
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="p-4 md:p-6 border-b border-sage-200 bg-white/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} className="text-slate-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-lg font-semibold text-slate-800">Your Itinerary</h1>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" onClick={onEdit}>
              <Edit className="w-4 h-4 mr-1" />
              Edit
            </Button>
            <Button size="sm" className="bg-gradient-to-r from-sage-500 to-rose-500">
              <Share2 className="w-4 h-4 mr-1" />
              Share
            </Button>
          </div>
        </div>
      </header>

      <div className="px-4 md:px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Trip Overview */}
          <Card className="p-6 mb-8 bg-gradient-to-r from-sage-50 to-rose-50">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-800 mb-2">{itinerary.destination}</h2>
                <div className="flex flex-wrap gap-4 text-sm text-slate-600">
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {itinerary.duration} days
                  </div>
                  <div className="flex items-center gap-1">
                    <DollarSign className="w-4 h-4" />${itinerary.budget.toLocaleString()} per person
                  </div>
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4" />
                    {data?.adults + data?.children + data?.infants || 2} travelers
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-2xl font-bold text-sage-600">
                  ${(itinerary.budget * (data?.adults + data?.children || 2)).toLocaleString()}
                </div>
                <div className="text-sm text-slate-600">Total estimated cost</div>
              </div>
            </div>
          </Card>

          <Tabs defaultValue="itinerary" className="space-y-6">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="itinerary">Day by Day</TabsTrigger>
              <TabsTrigger value="templates">Download Templates</TabsTrigger>
            </TabsList>

            <TabsContent value="itinerary" className="space-y-6">
              {itinerary.days.map((day) => (
                <Card key={day.day} className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-10 h-10 bg-gradient-to-r from-sage-500 to-rose-500 rounded-full flex items-center justify-center text-white font-semibold">
                      {day.day}
                    </div>
                    <h3 className="text-xl font-semibold text-slate-800">{day.title}</h3>
                  </div>

                  <div className="space-y-3">
                    {day.activities.map((activity, index) => (
                      <div key={index} className="flex items-center gap-4 p-3 rounded-lg bg-slate-50">
                        <div className="text-2xl">{activity.icon}</div>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-sm font-medium text-sage-600">{activity.time}</span>
                            <Badge variant="secondary" className="text-xs">
                              {activity.type}
                            </Badge>
                          </div>
                          <h4 className="font-medium text-slate-800">{activity.title}</h4>
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              ))}
            </TabsContent>

            <TabsContent value="templates" className="space-y-6">
              <div>
                <h3 className="text-xl font-semibold text-slate-800 mb-4">Choose Your Template Style</h3>
                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {templates.map((template) => (
                    <Card
                      key={template.id}
                      className={`cursor-pointer transition-all duration-200 ${
                        selectedTemplate === template.id ? "ring-2 ring-sage-500 shadow-lg" : "hover:shadow-md"
                      }`}
                      onClick={() => setSelectedTemplate(template.id)}
                    >
                      <img
                        src={template.preview || "/placeholder.svg"}
                        alt={template.name}
                        className="w-full h-32 object-cover rounded-t-lg"
                      />
                      <div className="p-3 text-center">
                        <h4 className="font-medium text-slate-800">{template.name}</h4>
                      </div>
                    </Card>
                  ))}
                </div>

                <div className="flex justify-center">
                  <Button
                    onClick={handleDownload}
                    className="px-8 py-3 bg-gradient-to-r from-sage-500 to-rose-500 hover:from-sage-600 hover:to-rose-600"
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download PDF Itinerary
                  </Button>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
