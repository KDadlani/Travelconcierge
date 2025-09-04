"use client"

import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Star, Heart, Plus } from "lucide-react"

interface ExploreDestinationsProps {
  onStartPlanning: () => void
  onBack: () => void
}

const destinations = [
  {
    id: 1,
    name: "Santorini, Greece",
    image: "/santorini-sunset-white-buildings.png",
    rating: 4.9,
    highlights: ["Stunning Sunsets", "White Architecture", "Wine Tasting"],
    vibe: "Romantic",
    budget: "$$$$",
  },
  {
    id: 2,
    name: "Kyoto, Japan",
    image: "/kyoto-temple-cherry-blossoms.png",
    rating: 4.8,
    highlights: ["Ancient Temples", "Cherry Blossoms", "Traditional Culture"],
    vibe: "Cultural",
    budget: "$$$",
  },
  {
    id: 3,
    name: "Bali, Indonesia",
    image: "/placeholder-frb3v.png",
    rating: 4.7,
    highlights: ["Rice Terraces", "Beach Clubs", "Yoga Retreats"],
    vibe: "Relaxation",
    budget: "$$",
  },
  {
    id: 4,
    name: "Patagonia, Chile",
    image: "/placeholder-pmzq0.png",
    rating: 4.9,
    highlights: ["Epic Hiking", "Glaciers", "Wildlife"],
    vibe: "Adventure",
    budget: "$$$",
  },
  {
    id: 5,
    name: "Marrakech, Morocco",
    image: "/placeholder-29ftn.png",
    rating: 4.6,
    highlights: ["Vibrant Markets", "Riads", "Desert Tours"],
    vibe: "Exotic",
    budget: "$$",
  },
  {
    id: 6,
    name: "Maldives",
    image: "/maldives-overwater-bungalows-crystal-clear-water.jpg",
    rating: 4.8,
    highlights: ["Overwater Villas", "Pristine Beaches", "Diving"],
    vibe: "Luxury",
    budget: "$$$$",
  },
]

export function ExploreDestinations({ onStartPlanning, onBack }: ExploreDestinationsProps) {
  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="p-4 md:p-6 border-b border-sage-200">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Button variant="ghost" onClick={onBack} className="text-slate-600">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <h1 className="text-lg font-semibold text-slate-800">Explore Destinations</h1>
          <div></div>
        </div>
      </header>

      {/* Content */}
      <div className="px-4 md:px-6 py-8">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-slate-800 mb-2">Trending Destinations</h2>
            <p className="text-slate-600">Discover where travelers are going next</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {destinations.map((destination) => (
              <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-all duration-300 group">
                <div className="relative">
                  <img
                    src={destination.image || "/placeholder.svg"}
                    alt={destination.name}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <Button size="sm" variant="secondary" className="absolute top-3 right-3 bg-white/90 hover:bg-white">
                    <Heart className="w-4 h-4" />
                  </Button>
                  <Badge className="absolute bottom-3 left-3 bg-black/70 text-white">{destination.vibe}</Badge>
                </div>

                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="font-semibold text-slate-800">{destination.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm text-slate-600">{destination.rating}</span>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1 mb-3">
                    {destination.highlights.map((highlight, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {highlight}
                      </Badge>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">{destination.budget}</span>
                    <Button
                      size="sm"
                      onClick={onStartPlanning}
                      className="bg-gradient-to-r from-sage-500 to-rose-500 hover:from-sage-600 hover:to-rose-600"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Plan Trip
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
