"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { MapPin, Star, Clock, Utensils, Bed, Instagram, Youtube, MessageCircle } from "lucide-react"

export function RecommendationEngine() {
  const recommendations = {
    accommodations: [
      {
        name: "Luxury Safari Lodge",
        location: "Maasai Mara, Kenya",
        rating: 4.9,
        price: "1,200 AED/night",
        features: ["Glamping", "All-inclusive", "Game drives"],
        image: "/luxury-safari-lodge.png",
        source: "Instagram @luxurysafaris",
        sourceIcon: Instagram,
      },
      {
        name: "Eco Tented Camp",
        location: "Serengeti, Tanzania",
        rating: 4.7,
        price: "800 AED/night",
        features: ["Eco-friendly", "Cultural tours", "Stargazing"],
        image: "/eco-tented-camp.jpg",
        source: "YouTube @EcoTravel",
        sourceIcon: Youtube,
      },
      {
        name: "Boutique Tree Lodge",
        location: "Amboseli, Kenya",
        rating: 4.8,
        price: "950 AED/night",
        features: ["Treetop views", "Spa", "Photography tours"],
        image: "/tree-lodge-africa.jpg",
        source: "TikTok @africaadventures",
        sourceIcon: MessageCircle,
      },
      {
        name: "Desert Glamping Site",
        location: "Sahara, Morocco",
        rating: 4.6,
        price: "650 AED/night",
        features: ["Camel trekking", "Stargazing", "Traditional meals"],
        image: "/desert-glamping-morocco.jpg",
        source: "Reddit r/travel",
        sourceIcon: MessageCircle,
      },
    ],
    experiences: [
      {
        name: "Private Safari with Guide",
        duration: "Full Day",
        rating: 4.8,
        price: "600 AED/person",
        highlights: ["Big 5 viewing", "Photography", "Lunch included"],
        image: "/private-safari-guide.jpg",
        source: "Instagram @safariguides",
        sourceIcon: Instagram,
      },
      {
        name: "Maasai Village Visit",
        duration: "3 hours",
        rating: 4.6,
        price: "150 AED/person",
        highlights: ["Cultural immersion", "Traditional crafts", "Local cuisine"],
        image: "/maasai-village.jpg",
        source: "YouTube @CulturalExperiences",
        sourceIcon: Youtube,
      },
      {
        name: "Hot Air Balloon Safari",
        duration: "4 hours",
        rating: 4.9,
        price: "800 AED/person",
        highlights: ["Aerial views", "Champagne breakfast", "Wildlife spotting"],
        image: "/hot-air-balloon-safari-africa.jpg",
        source: "TikTok @balloonrides",
        sourceIcon: MessageCircle,
      },
      {
        name: "Mountain Trekking Adventure",
        duration: "2 days",
        rating: 4.7,
        price: "450 AED/person",
        highlights: ["Kilimanjaro base", "Camping", "Local guides"],
        image: "/kilimanjaro-trekking.jpg",
        source: "Reddit r/hiking",
        sourceIcon: MessageCircle,
      },
      {
        name: "Photography Workshop",
        duration: "6 hours",
        rating: 4.8,
        price: "350 AED/person",
        highlights: ["Wildlife photography", "Professional tips", "Equipment provided"],
        image: "/wildlife-photography-africa.jpg",
        source: "Instagram @wildlifephotographers",
        sourceIcon: Instagram,
      },
    ],
    dining: [
      {
        name: "Bush Dinner Experience",
        cuisine: "African Fusion",
        rating: 4.9,
        price: "300 AED/person",
        features: ["Outdoor dining", "Live music", "Wine pairing"],
        image: "/bush-dinner-africa.jpg",
        source: "YouTube @AfricanCuisine",
        sourceIcon: Youtube,
      },
      {
        name: "Rooftop Restaurant Nairobi",
        cuisine: "Contemporary African",
        rating: 4.7,
        price: "180 AED/person",
        features: ["City views", "Craft cocktails", "Local ingredients"],
        image: "/rooftop-restaurant-nairobi.jpg",
        source: "TikTok @nairobieats",
        sourceIcon: MessageCircle,
      },
      {
        name: "Traditional Boma Dinner",
        cuisine: "Traditional African",
        rating: 4.6,
        price: "220 AED/person",
        features: ["Cultural show", "Traditional cooking", "Family style"],
        image: "/boma-dinner-africa.jpg",
        source: "Instagram @traditionaldining",
        sourceIcon: Instagram,
      },
    ],
  }

  return (
    <section id="recommendations-section" className="py-16 px-4 bg-gradient-to-r from-secondary/5 to-accent/5">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Curated Recommendations</h2>
          <p className="text-muted-foreground text-lg">
            Based on your preferences and trending content from social platforms
          </p>
          <div className="flex justify-center items-center gap-4 mt-4 text-sm text-muted-foreground">
            <span>Sources:</span>
            <div className="flex gap-2">
              <Badge variant="outline" className="text-xs">
                Instagram
              </Badge>
              <Badge variant="outline" className="text-xs">
                TikTok
              </Badge>
              <Badge variant="outline" className="text-xs">
                YouTube
              </Badge>
              <Badge variant="outline" className="text-xs">
                Reddit
              </Badge>
            </div>
          </div>
        </div>

        <Tabs defaultValue="accommodations" className="w-full">
          <TabsList className="grid w-full grid-cols-3 bg-muted/50">
            <TabsTrigger value="accommodations" className="flex items-center gap-2">
              <Bed className="w-4 h-4" />
              Stay
            </TabsTrigger>
            <TabsTrigger value="experiences" className="flex items-center gap-2">
              <MapPin className="w-4 h-4" />
              Experiences
            </TabsTrigger>
            <TabsTrigger value="dining" className="flex items-center gap-2">
              <Utensils className="w-4 h-4" />
              Dining
            </TabsTrigger>
          </TabsList>

          <TabsContent value="accommodations" className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
              {recommendations.accommodations.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border-border bg-card">
                  <div className="aspect-video bg-muted">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg text-card-foreground">{item.name}</CardTitle>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <MapPin className="w-3 h-3" />
                          {item.location}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <item.sourceIcon className="w-3 h-3" />
                          {item.source}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary">{item.price}</div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          {item.rating}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs bg-secondary/20">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90">Add to Itinerary</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="experiences" className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
              {recommendations.experiences.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border-border bg-card">
                  <div className="aspect-video bg-muted">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg text-card-foreground">{item.name}</CardTitle>
                        <div className="flex items-center gap-1 text-sm text-muted-foreground">
                          <Clock className="w-3 h-3" />
                          {item.duration}
                        </div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <item.sourceIcon className="w-3 h-3" />
                          {item.source}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary">{item.price}</div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          {item.rating}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.highlights.map((highlight) => (
                        <Badge key={highlight} variant="secondary" className="text-xs bg-secondary/20">
                          {highlight}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90">Add to Itinerary</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="dining" className="mt-8">
            <div className="grid md:grid-cols-2 gap-6">
              {recommendations.dining.map((item, index) => (
                <Card key={index} className="overflow-hidden hover:shadow-lg transition-shadow border-border bg-card">
                  <div className="aspect-video bg-muted">
                    <img
                      src={item.image || "/placeholder.svg"}
                      alt={item.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div>
                        <CardTitle className="text-lg text-card-foreground">{item.name}</CardTitle>
                        <div className="text-sm text-muted-foreground">{item.cuisine}</div>
                        <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                          <item.sourceIcon className="w-3 h-3" />
                          {item.source}
                        </div>
                      </div>
                      <div className="text-right">
                        <div className="font-bold text-primary">{item.price}</div>
                        <div className="flex items-center gap-1 text-sm">
                          <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                          {item.rating}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {item.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="text-xs bg-secondary/20">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                    <Button className="w-full bg-primary hover:bg-primary/90">Reserve Table</Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
