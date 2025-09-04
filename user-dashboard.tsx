"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Switch } from "@/components/ui/switch"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  MapPin,
  Calendar,
  Star,
  Share2,
  Download,
  Edit,
  Bell,
  Shield,
  Plane,
  Camera,
  TrendingUp,
  Clock,
  CheckCircle,
  Plus,
  Eye,
  Bookmark,
} from "lucide-react"

interface TravelHistory {
  id: string
  destination: string
  dates: string
  duration: string
  status: "completed" | "upcoming" | "cancelled"
  rating?: number
  photos: number
  spent: number
  highlights: string[]
}

interface SavedItinerary {
  id: string
  name: string
  destination: string
  duration: string
  created: string
  shared: boolean
  items: number
  cost: number
}

export function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [isEditing, setIsEditing] = useState(false)

  const [userProfile, setUserProfile] = useState({
    name: "Alex Thompson",
    email: "alex.thompson@email.com",
    avatar: "/placeholder.svg?height=100&width=100&text=AT",
    bio: "Adventure seeker and culture enthusiast. Love exploring hidden gems and authentic local experiences.",
    location: "Dubai, UAE",
    joinDate: "January 2023",
    preferences: {
      travelStyle: ["Adventure", "Cultural", "Luxury"],
      budget: "Mid-range to Luxury",
      notifications: true,
      privacy: "Friends",
      currency: "AED",
    },
  })

  const travelHistory: TravelHistory[] = [
    {
      id: "trip-1",
      destination: "Maasai Mara, Kenya",
      dates: "Dec 15-22, 2023",
      duration: "7 days",
      status: "completed",
      rating: 5,
      photos: 127,
      spent: 15400,
      highlights: ["Big 5 Safari", "Maasai Village", "Hot Air Balloon"],
    },
    {
      id: "trip-2",
      destination: "Santorini, Greece",
      dates: "Aug 10-17, 2023",
      duration: "7 days",
      status: "completed",
      rating: 4,
      photos: 89,
      spent: 8900,
      highlights: ["Sunset Views", "Wine Tasting", "Oia Village"],
    },
    {
      id: "trip-3",
      destination: "Tokyo, Japan",
      dates: "Mar 20-30, 2024",
      duration: "10 days",
      status: "upcoming",
      photos: 0,
      spent: 12500,
      highlights: ["Cherry Blossoms", "Sushi Experience", "Mount Fuji"],
    },
  ]

  const savedItineraries: SavedItinerary[] = [
    {
      id: "itin-1",
      name: "African Safari Adventure",
      destination: "Kenya & Tanzania",
      duration: "14 days",
      created: "2024-01-15",
      shared: true,
      items: 12,
      cost: 18500,
    },
    {
      id: "itin-2",
      name: "European City Hopping",
      destination: "Paris, Rome, Barcelona",
      duration: "10 days",
      created: "2024-01-10",
      shared: false,
      items: 8,
      cost: 9200,
    },
    {
      id: "itin-3",
      name: "Southeast Asia Explorer",
      destination: "Thailand, Vietnam, Cambodia",
      duration: "21 days",
      created: "2024-01-05",
      shared: true,
      items: 15,
      cost: 7800,
    },
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-800"
      case "upcoming":
        return "bg-blue-100 text-blue-800"
      case "cancelled":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const handleSaveProfile = () => {
    setIsEditing(false)
    // Here you would typically save to backend
  }

  return (
    <section className="py-16 px-4">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Your Travel Hub</h2>
          <p className="text-muted-foreground text-lg">
            Manage your profile, track your journeys, and plan your next adventure
          </p>
        </div>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="history">Travel History</TabsTrigger>
            <TabsTrigger value="itineraries">Saved Plans</TabsTrigger>
            <TabsTrigger value="settings">Settings</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-8">
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Profile Summary */}
              <Card className="lg:col-span-1">
                <CardHeader className="text-center">
                  <Avatar className="w-24 h-24 mx-auto mb-4">
                    <AvatarImage src={userProfile.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl">
                      {userProfile.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <CardTitle>{userProfile.name}</CardTitle>
                  <p className="text-muted-foreground">{userProfile.location}</p>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-primary">{travelHistory.length}</div>
                      <div className="text-sm text-muted-foreground">Trips</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-primary">15</div>
                      <div className="text-sm text-muted-foreground">Countries</div>
                    </div>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {userProfile.preferences.travelStyle.map((style) => (
                      <Badge key={style} variant="secondary" className="text-xs">
                        {style}
                      </Badge>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Stats & Actions */}
              <div className="lg:col-span-2 space-y-6">
                {/* Stats Cards */}
                <div className="grid md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <TrendingUp className="w-8 h-8 text-primary mx-auto mb-2" />
                      <div className="text-2xl font-bold">Level 12</div>
                      <div className="text-sm text-muted-foreground">Explorer Rank</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Star className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">4.8</div>
                      <div className="text-sm text-muted-foreground">Avg Rating</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <Camera className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                      <div className="text-2xl font-bold">216</div>
                      <div className="text-sm text-muted-foreground">Photos</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Activity */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Clock className="w-5 h-5" />
                      Recent Activity
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      {
                        action: "Completed trip to Maasai Mara",
                        time: "2 days ago",
                        icon: <CheckCircle className="w-4 h-4 text-green-600" />,
                      },
                      {
                        action: "Shared itinerary: African Safari",
                        time: "1 week ago",
                        icon: <Share2 className="w-4 h-4 text-blue-600" />,
                      },
                      {
                        action: "Earned 'Globe Trotter' achievement",
                        time: "2 weeks ago",
                        icon: <Star className="w-4 h-4 text-yellow-600" />,
                      },
                      {
                        action: "Booked flight to Tokyo",
                        time: "3 weeks ago",
                        icon: <Plane className="w-4 h-4 text-purple-600" />,
                      },
                    ].map((activity, index) => (
                      <div key={index} className="flex items-center gap-3 p-2 rounded-lg bg-muted/30">
                        {activity.icon}
                        <div className="flex-1">
                          <div className="text-sm">{activity.action}</div>
                          <div className="text-xs text-muted-foreground">{activity.time}</div>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Quick Actions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-3">
                      <Button className="justify-start bg-transparent" variant="outline">
                        <Plus className="w-4 h-4 mr-2" />
                        Plan New Trip
                      </Button>
                      <Button className="justify-start bg-transparent" variant="outline">
                        <Bookmark className="w-4 h-4 mr-2" />
                        View Saved Plans
                      </Button>
                      <Button className="justify-start bg-transparent" variant="outline">
                        <Share2 className="w-4 h-4 mr-2" />
                        Share Experience
                      </Button>
                      <Button className="justify-start bg-transparent" variant="outline">
                        <Eye className="w-4 h-4 mr-2" />
                        Explore Destinations
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="profile" className="mt-8">
            <Card>
              <CardHeader className="flex flex-row items-center justify-between">
                <CardTitle>Profile Information</CardTitle>
                <Button variant="outline" onClick={() => setIsEditing(!isEditing)}>
                  <Edit className="w-4 h-4 mr-2" />
                  {isEditing ? "Cancel" : "Edit"}
                </Button>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center gap-6">
                  <Avatar className="w-24 h-24">
                    <AvatarImage src={userProfile.avatar || "/placeholder.svg"} />
                    <AvatarFallback className="text-2xl">
                      {userProfile.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  {isEditing && (
                    <Button variant="outline">
                      <Camera className="w-4 h-4 mr-2" />
                      Change Photo
                    </Button>
                  )}
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Full Name</Label>
                    <Input
                      id="name"
                      value={userProfile.name}
                      onChange={(e) => setUserProfile({ ...userProfile, name: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      value={userProfile.email}
                      onChange={(e) => setUserProfile({ ...userProfile, email: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="location">Location</Label>
                    <Input
                      id="location"
                      value={userProfile.location}
                      onChange={(e) => setUserProfile({ ...userProfile, location: e.target.value })}
                      disabled={!isEditing}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="budget">Preferred Budget</Label>
                    <Select disabled={!isEditing}>
                      <SelectTrigger>
                        <SelectValue placeholder={userProfile.preferences.budget} />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="budget">Budget</SelectItem>
                        <SelectItem value="mid-range">Mid-range</SelectItem>
                        <SelectItem value="luxury">Luxury</SelectItem>
                        <SelectItem value="mixed">Mixed</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="bio">Bio</Label>
                  <Textarea
                    id="bio"
                    value={userProfile.bio}
                    onChange={(e) => setUserProfile({ ...userProfile, bio: e.target.value })}
                    disabled={!isEditing}
                    rows={3}
                  />
                </div>

                <div className="space-y-3">
                  <Label>Travel Preferences</Label>
                  <div className="flex flex-wrap gap-2">
                    {["Adventure", "Cultural", "Luxury", "Budget", "Family", "Solo", "Romantic", "Business"].map(
                      (style) => (
                        <Badge
                          key={style}
                          variant={userProfile.preferences.travelStyle.includes(style) ? "default" : "outline"}
                          className={`cursor-pointer ${isEditing ? "hover:bg-primary/80" : ""}`}
                          onClick={() => {
                            if (isEditing) {
                              const newStyles = userProfile.preferences.travelStyle.includes(style)
                                ? userProfile.preferences.travelStyle.filter((s) => s !== style)
                                : [...userProfile.preferences.travelStyle, style]
                              setUserProfile({
                                ...userProfile,
                                preferences: { ...userProfile.preferences, travelStyle: newStyles },
                              })
                            }
                          }}
                        >
                          {style}
                        </Badge>
                      ),
                    )}
                  </div>
                </div>

                {isEditing && (
                  <div className="flex gap-3">
                    <Button onClick={handleSaveProfile}>Save Changes</Button>
                    <Button variant="outline" onClick={() => setIsEditing(false)}>
                      Cancel
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="history" className="mt-8">
            <div className="space-y-6">
              {travelHistory.map((trip) => (
                <Card key={trip.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 text-primary rounded-full">
                          <MapPin className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="text-lg font-semibold">{trip.destination}</h3>
                          <p className="text-muted-foreground">
                            {trip.dates} • {trip.duration}
                          </p>
                        </div>
                      </div>
                      <Badge className={getStatusColor(trip.status)}>{trip.status}</Badge>
                    </div>

                    <div className="grid md:grid-cols-4 gap-4 mb-4">
                      {trip.rating && (
                        <div className="text-center">
                          <div className="flex items-center justify-center gap-1 mb-1">
                            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                            <span className="font-medium">{trip.rating}</span>
                          </div>
                          <div className="text-xs text-muted-foreground">Rating</div>
                        </div>
                      )}
                      <div className="text-center">
                        <div className="font-medium">{trip.photos}</div>
                        <div className="text-xs text-muted-foreground">Photos</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{trip.spent.toLocaleString()} AED</div>
                        <div className="text-xs text-muted-foreground">Spent</div>
                      </div>
                      <div className="text-center">
                        <div className="font-medium">{trip.highlights.length}</div>
                        <div className="text-xs text-muted-foreground">Highlights</div>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label className="text-sm font-medium">Trip Highlights</Label>
                      <div className="flex flex-wrap gap-2">
                        {trip.highlights.map((highlight, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {highlight}
                          </Badge>
                        ))}
                      </div>
                    </div>

                    <div className="flex gap-2 mt-4">
                      <Button variant="outline" size="sm">
                        <Eye className="w-4 h-4 mr-2" />
                        View Details
                      </Button>
                      {trip.status === "completed" && (
                        <Button variant="outline" size="sm">
                          <Share2 className="w-4 h-4 mr-2" />
                          Share Experience
                        </Button>
                      )}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="itineraries" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedItineraries.map((itinerary) => (
                <Card key={itinerary.id} className="hover:shadow-lg transition-shadow">
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-accent/10 text-accent rounded-full">
                        <Calendar className="w-6 h-6" />
                      </div>
                      {itinerary.shared && (
                        <Badge variant="secondary" className="text-xs">
                          <Share2 className="w-3 h-3 mr-1" />
                          Shared
                        </Badge>
                      )}
                    </div>

                    <h3 className="font-semibold mb-2">{itinerary.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{itinerary.destination}</p>

                    <div className="space-y-2 mb-4">
                      <div className="flex justify-between text-sm">
                        <span>Duration:</span>
                        <span>{itinerary.duration}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Items:</span>
                        <span>{itinerary.items}</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Cost:</span>
                        <span className="font-medium">{itinerary.cost.toLocaleString()} AED</span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <Button size="sm" className="flex-1">
                        <Eye className="w-4 h-4 mr-2" />
                        View
                      </Button>
                      <Button variant="outline" size="sm">
                        <Edit className="w-4 h-4" />
                      </Button>
                      <Button variant="outline" size="sm">
                        <Download className="w-4 h-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="settings" className="mt-8">
            <div className="grid lg:grid-cols-2 gap-8">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Bell className="w-5 h-5" />
                    Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {[
                    { label: "Email notifications", description: "Receive updates via email" },
                    { label: "Push notifications", description: "Get mobile app notifications" },
                    { label: "Travel deals", description: "Special offers and discounts" },
                    { label: "Trip reminders", description: "Upcoming trip notifications" },
                  ].map((setting, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div>
                        <div className="font-medium">{setting.label}</div>
                        <div className="text-sm text-muted-foreground">{setting.description}</div>
                      </div>
                      <Switch defaultChecked={index < 2} />
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Shield className="w-5 h-5" />
                    Privacy & Security
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <Label>Profile Visibility</Label>
                    <Select defaultValue="friends">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="public">Public</SelectItem>
                        <SelectItem value="friends">Friends Only</SelectItem>
                        <SelectItem value="private">Private</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>Currency</Label>
                    <Select defaultValue="aed">
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="aed">AED</SelectItem>
                        <SelectItem value="usd">USD</SelectItem>
                        <SelectItem value="eur">EUR</SelectItem>
                        <SelectItem value="gbp">GBP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <div className="font-medium">Two-factor authentication</div>
                      <div className="text-sm text-muted-foreground">Add extra security to your account</div>
                    </div>
                    <Switch />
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
