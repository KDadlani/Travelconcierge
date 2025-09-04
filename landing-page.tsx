"use client"
import { Card } from "@/components/ui/card"
import { MapPin, Compass, Sparkles, Users } from "lucide-react"

interface LandingPageProps {
  onStartPlanning: () => void
  onExploreDestinations: () => void
}

export function LandingPage({ onStartPlanning, onExploreDestinations }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="p-4 md:p-6">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-gradient-to-br from-sage-400 to-rose-400 rounded-lg flex items-center justify-center">
              <Compass className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-slate-800">TravelAI</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <div className="flex-1 flex items-center justify-center px-4 py-8">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-4xl md:text-6xl font-bold text-slate-800 mb-4 text-balance">
              Your Perfect Trip,
              <span className="text-transparent bg-gradient-to-r from-sage-500 to-rose-500 bg-clip-text">
                {" "}
                AI-Curated
              </span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto text-pretty">
              Get personalized travel itineraries crafted from the best recommendations across the web
            </p>
          </div>

          {/* Main Action Cards */}
          <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto mb-12">
            <Card
              className="p-8 cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white/80 backdrop-blur-sm border-sage-200"
              onClick={onStartPlanning}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-sage-400 to-sage-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <MapPin className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">Start Planning</h3>
                <p className="text-slate-600 text-sm">Tell us your preferences and get a custom itinerary in minutes</p>
              </div>
            </Card>

            <Card
              className="p-8 cursor-pointer hover:shadow-lg transition-all duration-300 hover:scale-105 bg-white/80 backdrop-blur-sm border-rose-200"
              onClick={onExploreDestinations}
            >
              <div className="text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-rose-400 to-rose-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-slate-800 mb-2">Explore Destinations</h3>
                <p className="text-slate-600 text-sm">
                  Discover trending destinations and get inspired for your next adventure
                </p>
              </div>
            </Card>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap items-center justify-center gap-8 text-slate-500 text-sm">
            <div className="flex items-center gap-2">
              <Users className="w-4 h-4" />
              <span>10K+ Happy Travelers</span>
            </div>
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4" />
              <span>AI-Powered Recommendations</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              <span>200+ Destinations</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
