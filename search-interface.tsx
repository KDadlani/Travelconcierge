"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Search, Loader2 } from "lucide-react"

export function SearchInterface() {
  const [searchQuery, setSearchQuery] = useState("")
  const [isSearching, setIsSearching] = useState(false)
  const [searchResults, setSearchResults] = useState<any[]>([])

  const handleSearch = async () => {
    if (!searchQuery.trim()) return

    setIsSearching(true)
    // Simulate AI search across platforms
    setTimeout(() => {
      setSearchResults([
        {
          id: 1,
          title: "Luxury Safari Experience in Kenya",
          source: "Instagram Reels",
          description: "Private safari with glamping accommodation, perfect for families",
          price: "4,800 AED per person",
          rating: 4.9,
          tags: ["Safari", "Glamping", "Family-friendly", "Luxury"],
        },
        {
          id: 2,
          title: "Serengeti Trekking Adventure",
          source: "YouTube",
          description: "Multi-day trekking experience with local guides and cultural immersion",
          price: "3,200 AED per person",
          rating: 4.7,
          tags: ["Trekking", "Adventure", "Cultural", "Wildlife"],
        },
        {
          id: 3,
          title: "Family Safari with Nanny Service",
          source: "TikTok",
          description: "Complete family package including childcare and kid-friendly activities",
          price: "5,500 AED per person",
          rating: 4.8,
          tags: ["Family", "Childcare", "Safari", "All-inclusive"],
        },
      ])
      setIsSearching(false)
    }, 2000)
  }

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-4xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">AI-Powered Travel Search</h2>
          <p className="text-muted-foreground text-lg">
            Tell us about your dream trip and we'll scan the entire web for the best recommendations
          </p>
        </div>

        <Card className="mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="w-5 h-5" />
              Describe Your Perfect Trip
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex gap-2">
              <Input
                placeholder="e.g., Family trip to Africa with safari and glamping, budget 5000 AED per person"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1"
                onKeyPress={(e) => e.key === "Enter" && handleSearch()}
              />
              <Button onClick={handleSearch} disabled={isSearching}>
                {isSearching ? <Loader2 className="w-4 h-4 animate-spin" /> : <Search className="w-4 h-4" />}
              </Button>
            </div>

            <div className="flex flex-wrap gap-2">
              <Badge variant="outline">Instagram Reels</Badge>
              <Badge variant="outline">TikTok</Badge>
              <Badge variant="outline">YouTube</Badge>
              <Badge variant="outline">Reddit</Badge>
              <Badge variant="outline">Quora</Badge>
              <Badge variant="outline">TripAdvisor</Badge>
            </div>
          </CardContent>
        </Card>

        {searchResults.length > 0 && (
          <div className="space-y-4">
            <h3 className="text-xl font-semibold">AI Recommendations</h3>
            {searchResults.map((result) => (
              <Card key={result.id} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-lg">{result.title}</h4>
                        <Badge variant="secondary" className="text-xs">
                          {result.source}
                        </Badge>
                      </div>
                      <p className="text-muted-foreground mb-3">{result.description}</p>

                      <div className="flex flex-wrap gap-2 mb-4">
                        {result.tags.map((tag: string) => (
                          <Badge key={tag} variant="outline" className="text-xs">
                            {tag}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="text-right ml-4">
                      <div className="text-lg font-bold text-primary">{result.price}</div>
                      <div className="text-sm text-muted-foreground">⭐ {result.rating}</div>
                    </div>
                  </div>

                  <div className="flex gap-2">
                    <Button size="sm" className="flex-1">
                      Add to Itinerary
                    </Button>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
