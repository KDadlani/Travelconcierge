"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  ExternalLink,
  Shield,
  Star,
  Clock,
  CheckCircle,
  AlertCircle,
  CreditCard,
  Plane,
  Bed,
  Camera,
  Utensils,
  MapPin,
  Calendar,
  ArrowRight,
  Zap,
  Award,
  TrendingUp,
} from "lucide-react"

interface BookingOption {
  id: string
  partner: string
  logo: string
  price: number
  originalPrice?: number
  rating: number
  reviews: number
  features: string[]
  bookingUrl: string
  commission: number
  trustScore: number
  responseTime: string
  cancellation: string
  type: "flight" | "hotel" | "activity" | "dining"
}

interface BookingStatus {
  id: string
  itemName: string
  partner: string
  status: "pending" | "confirmed" | "cancelled"
  bookingRef: string
  totalPaid: number
  bookingDate: string
}

export function BookingIntegration() {
  const [selectedBooking, setSelectedBooking] = useState<BookingOption | null>(null)
  const [bookingProgress, setBookingProgress] = useState(0)
  const [isBooking, setIsBooking] = useState(false)

  // Sample booking options for different partners
  const bookingOptions: BookingOption[] = [
    {
      id: "flight-1",
      partner: "Skyscanner",
      logo: "/placeholder.svg?height=40&width=120&text=Skyscanner",
      price: 2800,
      originalPrice: 3200,
      rating: 4.8,
      reviews: 15420,
      features: ["Free cancellation", "Seat selection", "Meals included"],
      bookingUrl: "https://skyscanner.com",
      commission: 5.2,
      trustScore: 98,
      responseTime: "Instant",
      cancellation: "Free up to 24h",
      type: "flight",
    },
    {
      id: "hotel-1",
      partner: "Booking.com",
      logo: "/placeholder.svg?height=40&width=120&text=Booking.com",
      price: 3600,
      originalPrice: 4000,
      rating: 4.9,
      reviews: 2847,
      features: ["Free WiFi", "Pool access", "Game drives included"],
      bookingUrl: "https://booking.com",
      commission: 8.5,
      trustScore: 96,
      responseTime: "Within 1 hour",
      cancellation: "Free up to 48h",
      type: "hotel",
    },
    {
      id: "activity-1",
      partner: "Viator",
      logo: "/placeholder.svg?height=40&width=120&text=Viator",
      price: 600,
      rating: 4.7,
      reviews: 892,
      features: ["Professional guide", "Transport included", "Small groups"],
      bookingUrl: "https://viator.com",
      commission: 12.0,
      trustScore: 94,
      responseTime: "Within 2 hours",
      cancellation: "Free up to 24h",
      type: "activity",
    },
    {
      id: "dining-1",
      partner: "OpenTable",
      logo: "/placeholder.svg?height=40&width=120&text=OpenTable",
      price: 300,
      rating: 4.6,
      reviews: 456,
      features: ["Wine pairing", "Outdoor seating", "Live entertainment"],
      bookingUrl: "https://opentable.com",
      commission: 15.0,
      trustScore: 92,
      responseTime: "Instant",
      cancellation: "Free up to 2h",
      type: "dining",
    },
  ]

  // Sample booking history
  const bookingHistory: BookingStatus[] = [
    {
      id: "book-1",
      itemName: "Emirates Flight to Nairobi",
      partner: "Skyscanner",
      status: "confirmed",
      bookingRef: "SK-789456123",
      totalPaid: 2800,
      bookingDate: "2024-01-15",
    },
    {
      id: "book-2",
      itemName: "Luxury Safari Lodge",
      partner: "Booking.com",
      status: "pending",
      bookingRef: "BK-456789012",
      totalPaid: 3600,
      bookingDate: "2024-01-16",
    },
  ]

  const handleBookNow = (option: BookingOption) => {
    setSelectedBooking(option)
    setIsBooking(true)
    setBookingProgress(0)

    // Simulate booking progress
    const interval = setInterval(() => {
      setBookingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            setIsBooking(false)
            // Simulate redirect to partner site
            window.open(option.bookingUrl, "_blank")
          }, 1000)
          return 100
        }
        return prev + 20
      })
    }, 500)
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "confirmed":
        return <CheckCircle className="w-4 h-4 text-green-600" />
      case "pending":
        return <Clock className="w-4 h-4 text-yellow-600" />
      case "cancelled":
        return <AlertCircle className="w-4 h-4 text-red-600" />
      default:
        return <Clock className="w-4 h-4" />
    }
  }

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "flight":
        return <Plane className="w-5 h-5" />
      case "hotel":
        return <Bed className="w-5 h-5" />
      case "activity":
        return <Camera className="w-5 h-5" />
      case "dining":
        return <Utensils className="w-5 h-5" />
      default:
        return <MapPin className="w-5 h-5" />
    }
  }

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Book with Trusted Partners</h2>
          <p className="text-muted-foreground text-lg">
            Compare prices and book directly with our verified travel partners
          </p>
        </div>

        <Tabs defaultValue="booking" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="booking">Book Now</TabsTrigger>
            <TabsTrigger value="partners">Our Partners</TabsTrigger>
            <TabsTrigger value="history">Booking History</TabsTrigger>
          </TabsList>

          <TabsContent value="booking" className="mt-8">
            <div className="grid gap-6">
              {bookingOptions.map((option) => (
                <Card key={option.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className={`p-3 rounded-lg bg-primary/10`}>{getTypeIcon(option.type)}</div>
                        <div>
                          <img src={option.logo || "/placeholder.svg"} alt={option.partner} className="h-8 w-auto" />
                          <div className="flex items-center gap-2 mt-1">
                            <div className="flex items-center gap-1">
                              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm font-medium">{option.rating}</span>
                            </div>
                            <span className="text-xs text-muted-foreground">
                              ({option.reviews.toLocaleString()} reviews)
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="text-right">
                        {option.originalPrice && (
                          <div className="text-sm text-muted-foreground line-through">
                            {option.originalPrice.toLocaleString()} AED
                          </div>
                        )}
                        <div className="text-2xl font-bold text-primary">{option.price.toLocaleString()} AED</div>
                        {option.originalPrice && (
                          <Badge variant="secondary" className="text-xs">
                            Save {(((option.originalPrice - option.price) / option.originalPrice) * 100).toFixed(0)}%
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="grid md:grid-cols-3 gap-4 mb-4">
                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Features</h4>
                        <div className="space-y-1">
                          {option.features.map((feature, index) => (
                            <div key={index} className="flex items-center gap-2 text-sm text-muted-foreground">
                              <CheckCircle className="w-3 h-3 text-green-600" />
                              {feature}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Booking Details</h4>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Zap className="w-3 h-3" />
                            Response: {option.responseTime}
                          </div>
                          <div className="flex items-center gap-2">
                            <Shield className="w-3 h-3" />
                            Trust Score: {option.trustScore}%
                          </div>
                          <div className="flex items-center gap-2">
                            <Calendar className="w-3 h-3" />
                            {option.cancellation}
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="font-medium text-sm">Partner Benefits</h4>
                        <div className="space-y-1 text-sm text-muted-foreground">
                          <div className="flex items-center gap-2">
                            <Award className="w-3 h-3" />
                            Verified Partner
                          </div>
                          <div className="flex items-center gap-2">
                            <TrendingUp className="w-3 h-3" />
                            Best Price Guarantee
                          </div>
                          <div className="flex items-center gap-2">
                            <CreditCard className="w-3 h-3" />
                            Secure Payment
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <Dialog>
                        <DialogTrigger asChild>
                          <Button variant="outline" className="flex-1 bg-transparent">
                            View Details
                          </Button>
                        </DialogTrigger>
                        <DialogContent className="max-w-md">
                          <DialogHeader>
                            <DialogTitle>Booking with {option.partner}</DialogTitle>
                          </DialogHeader>
                          <div className="space-y-4">
                            <div className="text-center">
                              <img
                                src={option.logo || "/placeholder.svg"}
                                alt={option.partner}
                                className="h-12 w-auto mx-auto mb-4"
                              />
                              <div className="text-2xl font-bold text-primary">{option.price.toLocaleString()} AED</div>
                            </div>

                            <Separator />

                            <div className="space-y-3">
                              <div className="flex justify-between">
                                <span>Trust Score</span>
                                <span className="font-medium">{option.trustScore}%</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Response Time</span>
                                <span className="font-medium">{option.responseTime}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Cancellation</span>
                                <span className="font-medium">{option.cancellation}</span>
                              </div>
                            </div>

                            <Button className="w-full" onClick={() => handleBookNow(option)}>
                              Continue to {option.partner}
                              <ExternalLink className="w-4 h-4 ml-2" />
                            </Button>
                          </div>
                        </DialogContent>
                      </Dialog>

                      <Button className="flex-1" onClick={() => handleBookNow(option)}>
                        Book Now
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="partners" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { name: "Skyscanner", type: "Flights", logo: "/placeholder.svg?height=60&width=120&text=Skyscanner" },
                { name: "Booking.com", type: "Hotels", logo: "/placeholder.svg?height=60&width=120&text=Booking.com" },
                { name: "Viator", type: "Activities", logo: "/placeholder.svg?height=60&width=120&text=Viator" },
                { name: "OpenTable", type: "Dining", logo: "/placeholder.svg?height=60&width=120&text=OpenTable" },
                { name: "Expedia", type: "Packages", logo: "/placeholder.svg?height=60&width=120&text=Expedia" },
                { name: "Airbnb", type: "Stays", logo: "/placeholder.svg?height=60&width=120&text=Airbnb" },
                { name: "GetYourGuide", type: "Tours", logo: "/placeholder.svg?height=60&width=120&text=GetYourGuide" },
                { name: "Kayak", type: "Travel", logo: "/placeholder.svg?height=60&width=120&text=Kayak" },
              ].map((partner, index) => (
                <Card key={index} className="text-center p-6 hover:shadow-lg transition-shadow">
                  <img
                    src={partner.logo || "/placeholder.svg"}
                    alt={partner.name}
                    className="h-12 w-auto mx-auto mb-4"
                  />
                  <h3 className="font-semibold mb-2">{partner.name}</h3>
                  <Badge variant="secondary">{partner.type}</Badge>
                  <div className="flex items-center justify-center gap-1 mt-3">
                    <Shield className="w-4 h-4 text-green-600" />
                    <span className="text-sm text-muted-foreground">Verified Partner</span>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Your Bookings</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bookingHistory.map((booking) => (
                    <Card key={booking.id} className="p-4">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-4">
                          {getStatusIcon(booking.status)}
                          <div>
                            <h4 className="font-medium">{booking.itemName}</h4>
                            <p className="text-sm text-muted-foreground">
                              Booked via {booking.partner} • {booking.bookingRef}
                            </p>
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-bold">{booking.totalPaid.toLocaleString()} AED</div>
                          <div className="text-sm text-muted-foreground">{booking.bookingDate}</div>
                        </div>
                      </div>
                    </Card>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        {/* Booking Progress Modal */}
        {isBooking && (
          <Dialog open={isBooking} onOpenChange={setIsBooking}>
            <DialogContent className="max-w-md">
              <DialogHeader>
                <DialogTitle>Redirecting to {selectedBooking?.partner}</DialogTitle>
              </DialogHeader>
              <div className="space-y-6 py-4">
                <div className="text-center">
                  <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4">
                    <ExternalLink className="w-8 h-8 text-primary" />
                  </div>
                  <p className="text-muted-foreground">Preparing your booking with our trusted partner...</p>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Progress</span>
                    <span>{bookingProgress}%</span>
                  </div>
                  <Progress value={bookingProgress} className="w-full" />
                </div>

                {bookingProgress === 100 && (
                  <div className="text-center text-green-600">
                    <CheckCircle className="w-8 h-8 mx-auto mb-2" />
                    <p className="font-medium">Ready! Opening {selectedBooking?.partner}...</p>
                  </div>
                )}
              </div>
            </DialogContent>
          </Dialog>
        )}
      </div>
    </section>
  )
}
