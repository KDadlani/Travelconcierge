"use client"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Sparkles, Globe, MapPin } from "lucide-react"

export function HeroSection() {
  const scrollToQuestionnaire = () => {
    const questionnaire = document.getElementById("travel-questionnaire")
    questionnaire?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-secondary/10 py-20 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center space-y-8">
          <Badge variant="secondary" className="mx-auto bg-secondary/20 text-secondary-foreground border-secondary/30">
            <Sparkles className="w-4 h-4 mr-2" />
            AI-Powered Travel Planning
          </Badge>

          <h1 className="text-4xl md:text-6xl font-bold text-balance leading-tight">
            Your Personal
            <span className="text-primary block">Travel Concierge</span>
          </h1>

          <p className="text-xl text-muted-foreground max-w-3xl mx-auto text-pretty">
            Discover curated travel experiences from across the web. Our AI scans Instagram, TikTok, YouTube, Reddit,
            and more to build your perfect itinerary.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button size="lg" className="text-lg px-8 bg-primary hover:bg-primary/90" onClick={scrollToQuestionnaire}>
              <Globe className="w-5 h-5 mr-2" />
              Start Planning
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="text-lg px-8 bg-transparent border-border hover:bg-secondary/20"
            >
              <MapPin className="w-5 h-5 mr-2" />
              Explore Destinations
            </Button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pt-12 text-center">
            <div>
              <div className="text-2xl font-bold text-primary">50K+</div>
              <div className="text-sm text-muted-foreground">Destinations</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">1M+</div>
              <div className="text-sm text-muted-foreground">Experiences</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">24/7</div>
              <div className="text-sm text-muted-foreground">AI Support</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-primary">98%</div>
              <div className="text-sm text-muted-foreground">Satisfaction</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
