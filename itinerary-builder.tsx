"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  Calendar,
  Clock,
  MapPin,
  DollarSign,
  Plus,
  Trash2,
  Share2,
  Download,
  Star,
  Plane,
  Bed,
  Utensils,
  Camera,
  ChevronRight,
  GripVertical,
} from "lucide-react"

interface ItineraryItem {
  id: string
  type: "flight" | "accommodation" | "activity" | "dining" | "transport"
  title: string
  description: string
  location: string
  time: string
  duration: string
  price: number
  rating?: number
  image?: string
  day: number
}

export function ItineraryBuilder() {
  const [selectedTab, setSelectedTab] = useState("builder")
  const [itineraryName, setItineraryName] = useState("My African Safari Adventure")
  const [totalDays, setTotalDays] = useState(7)
  const [draggedItem, setDraggedItem] = useState<ItineraryItem | null>(null)

  // Sample itinerary items
  const [itineraryItems, setItineraryItems] = useState<ItineraryItem[]>([
    {
      id: "1",
      type: "flight",
      title: "Flight to Nairobi",
      description: "Emirates flight with 1 stop",
      location: "Dubai → Nairobi",
      time: "14:30",
      duration: "8h 45m",
      price: 2800,
      day: 1,
    },
    {
      id: "2",
      type: "accommodation",
      title: "Luxury Safari Lodge",
      description: "Premium tented accommodation with game drives",
      location: "Maasai Mara, Kenya",
      time: "Check-in 15:00",
      duration: "3 nights",
      price: 3600,
      rating: 4.9,
      day: 1,
    },
    {
      id: "3",
      type: "activity",
      title: "Private Safari Game Drive",
      description: "Full day safari with professional guide",
      location: "Maasai Mara National Reserve",
      time: "06:00",
      duration: "8 hours",
      price: 600,
      rating: 4.8,
      day: 2,
    },
    {
      id: "4",
      type: "dining",
      title: "Bush Dinner Experience",
      description: "Traditional African cuisine under the stars",
      location: "Safari Lodge",
      time: "19:30",
      duration: "2 hours",
      price: 300,
      rating: 4.9,
      day: 2,
    },
  ])

  // Available items to add to itinerary
  const availableItems: ItineraryItem[] = [
    {
      id: "avail-1",
      type: "activity",
      title: "Maasai Village Visit",
      description: "Cultural experience with local community",
      location: "Maasai Village",
      time: "Flexible",
      duration: "3 hours",
      price: 150,
      rating: 4.6,
      day: 0,
    },
    {
      id: "avail-2",
      type: "activity",
      title: "Hot Air Balloon Safari",
      description: "Sunrise balloon ride over the savanna",
      location: "Maasai Mara",
      time: "05:30",
      duration: "3 hours",
      price: 450,
      rating: 4.9,
      day: 0,
    },
    {
      id: "avail-3",
      type: "transport",
      title: "Private Transfer",
      description: "Comfortable vehicle with driver",
      location: "Nairobi Airport → Lodge",
      time: "Flexible",
      duration: "4 hours",
      price: 200,
      day: 0,
    },
  ]

  const getItemIcon = (type: string) => {
    switch (type) {
      case "flight":
        return <Plane className="w-4 h-4" />
      case "accommodation":
        return <Bed className="w-4 h-4" />
      case "activity":
        return <Camera className="w-4 h-4" />
      case "dining":
        return <Utensils className="w-4 h-4" />
      case "transport":
        return <MapPin className="w-4 h-4" />
      default:
        return <Calendar className="w-4 h-4" />
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "flight":
        return "bg-blue-100 text-blue-800"
      case "accommodation":
        return "bg-green-100 text-green-800"
      case "activity":
        return "bg-purple-100 text-purple-800"
      case "dining":
        return "bg-orange-100 text-orange-800"
      case "transport":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const addItemToDay = (item: ItineraryItem, day: number) => {
    const newItem = { ...item, id: `${item.id}-${Date.now()}`, day }
    setItineraryItems([...itineraryItems, newItem])
  }

  const removeItem = (itemId: string) => {
    setItineraryItems(itineraryItems.filter((item) => item.id !== itemId))
  }

  const getTotalCost = () => {
    return itineraryItems.reduce((total, item) => total + item.price, 0)
  }

  const getItemsForDay = (day: number) => {
    return itineraryItems.filter((item) => item.day === day).sort((a, b) => a.time.localeCompare(b.time))
  }

  return (
    <section className="py-16 px-4 bg-muted/30">
      <div className="container mx-auto max-w-7xl">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold mb-4">Build Your Perfect Itinerary</h2>
          <p className="text-muted-foreground text-lg">
            Drag and drop activities, accommodations, and experiences to create your ideal travel plan
          </p>
        </div>

        <Tabs value={selectedTab} onValueChange={setSelectedTab} className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="builder">Itinerary Builder</TabsTrigger>
            <TabsTrigger value="timeline">Timeline View</TabsTrigger>
            <TabsTrigger value="summary">Trip Summary</TabsTrigger>
          </TabsList>

          <TabsContent value="builder" className="mt-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Available Items */}
              <div className="lg:col-span-1">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Plus className="w-5 h-5" />
                      Available Options
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-96">
                      <div className="space-y-3">
                        {availableItems.map((item) => (
                          <Card
                            key={item.id}
                            className="p-3 cursor-move hover:shadow-md transition-shadow"
                            draggable
                            onDragStart={() => setDraggedItem(item)}
                          >
                            <div className="flex items-start gap-3">
                              <div className={`p-2 rounded-full ${getTypeColor(item.type)}`}>
                                {getItemIcon(item.type)}
                              </div>
                              <div className="flex-1 min-w-0">
                                <h4 className="font-medium text-sm">{item.title}</h4>
                                <p className="text-xs text-muted-foreground">{item.description}</p>
                                <div className="flex items-center justify-between mt-2">
                                  <span className="text-sm font-bold text-primary">{item.price} AED</span>
                                  {item.rating && (
                                    <div className="flex items-center gap-1">
                                      <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                      <span className="text-xs">{item.rating}</span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            </div>
                          </Card>
                        ))}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>

              {/* Itinerary Builder */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="space-y-1">
                        <Input
                          value={itineraryName}
                          onChange={(e) => setItineraryName(e.target.value)}
                          className="text-lg font-semibold border-none p-0 h-auto"
                        />
                        <p className="text-sm text-muted-foreground">
                          {totalDays} days • Total: {getTotalCost().toLocaleString()} AED
                        </p>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share
                        </Button>
                        <Button variant="outline" size="sm">
                          <Download className="w-4 h-4 mr-2" />
                          Export
                        </Button>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ScrollArea className="h-96">
                      <div className="space-y-6">
                        {Array.from({ length: totalDays }).map((_, dayIndex) => {
                          const dayNumber = dayIndex + 1
                          const dayItems = getItemsForDay(dayNumber)

                          return (
                            <div key={dayNumber}>
                              <div className="flex items-center gap-3 mb-4">
                                <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                                  {dayNumber}
                                </div>
                                <h3 className="text-lg font-semibold">Day {dayNumber}</h3>
                                <div className="text-sm text-muted-foreground">
                                  {dayItems.reduce((sum, item) => sum + item.price, 0).toLocaleString()} AED
                                </div>
                              </div>

                              <div
                                className="min-h-24 border-2 border-dashed border-muted-foreground/20 rounded-lg p-4 space-y-3"
                                onDragOver={(e) => e.preventDefault()}
                                onDrop={(e) => {
                                  e.preventDefault()
                                  if (draggedItem) {
                                    addItemToDay(draggedItem, dayNumber)
                                    setDraggedItem(null)
                                  }
                                }}
                              >
                                {dayItems.length === 0 ? (
                                  <div className="text-center text-muted-foreground py-8">
                                    <Plus className="w-8 h-8 mx-auto mb-2 opacity-50" />
                                    <p>Drop items here or click to add</p>
                                  </div>
                                ) : (
                                  dayItems.map((item) => (
                                    <Card key={item.id} className="p-3">
                                      <div className="flex items-center gap-3">
                                        <GripVertical className="w-4 h-4 text-muted-foreground cursor-move" />
                                        <div className={`p-2 rounded-full ${getTypeColor(item.type)}`}>
                                          {getItemIcon(item.type)}
                                        </div>
                                        <div className="flex-1">
                                          <div className="flex items-center justify-between">
                                            <h4 className="font-medium">{item.title}</h4>
                                            <Button variant="ghost" size="sm" onClick={() => removeItem(item.id)}>
                                              <Trash2 className="w-4 h-4" />
                                            </Button>
                                          </div>
                                          <p className="text-sm text-muted-foreground">{item.description}</p>
                                          <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                            <span className="flex items-center gap-1">
                                              <Clock className="w-3 h-3" />
                                              {item.time}
                                            </span>
                                            <span className="flex items-center gap-1">
                                              <MapPin className="w-3 h-3" />
                                              {item.location}
                                            </span>
                                            <span className="flex items-center gap-1">
                                              <DollarSign className="w-3 h-3" />
                                              {item.price} AED
                                            </span>
                                          </div>
                                        </div>
                                      </div>
                                    </Card>
                                  ))
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </ScrollArea>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="timeline" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle>Timeline View</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-8">
                  {Array.from({ length: totalDays }).map((_, dayIndex) => {
                    const dayNumber = dayIndex + 1
                    const dayItems = getItemsForDay(dayNumber)

                    return (
                      <div key={dayNumber} className="relative">
                        <div className="flex items-center gap-4 mb-4">
                          <div className="flex items-center justify-center w-10 h-10 bg-primary text-primary-foreground rounded-full font-bold">
                            {dayNumber}
                          </div>
                          <div>
                            <h3 className="text-xl font-semibold">Day {dayNumber}</h3>
                            <p className="text-muted-foreground">
                              {dayItems.length} activities •{" "}
                              {dayItems.reduce((sum, item) => sum + item.price, 0).toLocaleString()} AED
                            </p>
                          </div>
                        </div>

                        <div className="ml-14 space-y-4">
                          {dayItems.map((item, index) => (
                            <div key={item.id} className="flex items-center gap-4">
                              <div className="flex items-center gap-2 min-w-20">
                                <Clock className="w-4 h-4 text-muted-foreground" />
                                <span className="text-sm font-medium">{item.time}</span>
                              </div>
                              <ChevronRight className="w-4 h-4 text-muted-foreground" />
                              <Card className="flex-1 p-4">
                                <div className="flex items-center gap-3">
                                  <div className={`p-2 rounded-full ${getTypeColor(item.type)}`}>
                                    {getItemIcon(item.type)}
                                  </div>
                                  <div className="flex-1">
                                    <h4 className="font-medium">{item.title}</h4>
                                    <p className="text-sm text-muted-foreground">{item.description}</p>
                                    <div className="flex items-center gap-4 mt-2 text-xs text-muted-foreground">
                                      <span>{item.location}</span>
                                      <span>{item.duration}</span>
                                      <span className="font-medium text-primary">{item.price} AED</span>
                                    </div>
                                  </div>
                                </div>
                              </Card>
                            </div>
                          ))}
                        </div>

                        {dayIndex < totalDays - 1 && <div className="ml-5 mt-6 h-8 w-px bg-border"></div>}
                      </div>
                    )
                  })}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="summary" className="mt-8">
            <div className="grid md:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle>Trip Overview</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex justify-between">
                    <span>Trip Name:</span>
                    <span className="font-medium">{itineraryName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Duration:</span>
                    <span className="font-medium">{totalDays} days</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Total Activities:</span>
                    <span className="font-medium">{itineraryItems.length}</span>
                  </div>
                  <Separator />
                  <div className="flex justify-between text-lg font-bold">
                    <span>Total Cost:</span>
                    <span className="text-primary">{getTotalCost().toLocaleString()} AED</span>
                  </div>
                  <div className="text-sm text-muted-foreground">Per person cost (estimated)</div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Cost Breakdown</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {["flight", "accommodation", "activity", "dining", "transport"].map((type) => {
                      const typeItems = itineraryItems.filter((item) => item.type === type)
                      const typeCost = typeItems.reduce((sum, item) => sum + item.price, 0)

                      if (typeCost === 0) return null

                      return (
                        <div key={type} className="flex justify-between items-center">
                          <div className="flex items-center gap-2">
                            <div className={`p-1 rounded ${getTypeColor(type)}`}>{getItemIcon(type)}</div>
                            <span className="capitalize">{type}s</span>
                          </div>
                          <span className="font-medium">{typeCost.toLocaleString()} AED</span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  )
}
