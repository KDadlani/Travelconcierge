"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Trophy,
  Star,
  Zap,
  Target,
  Award,
  Crown,
  Flame,
  Plane,
  Users,
  Calendar,
  Gift,
  Medal,
  Sparkles,
  Globe,
  Mountain,
  Lock,
  CheckCircle,
} from "lucide-react"

interface Achievement {
  id: string
  title: string
  description: string
  icon: React.ReactNode
  points: number
  unlocked: boolean
  progress?: number
  maxProgress?: number
  rarity: "common" | "rare" | "epic" | "legendary"
}

interface Challenge {
  id: string
  title: string
  description: string
  reward: number
  deadline: string
  progress: number
  maxProgress: number
  type: "daily" | "weekly" | "monthly"
  completed: boolean
}

interface UserStats {
  level: number
  xp: number
  xpToNext: number
  totalTrips: number
  countriesVisited: number
  totalSpent: number
  rank: string
  streak: number
}

export function GamificationHub() {
  const [userStats] = useState<UserStats>({
    level: 12,
    xp: 2450,
    xpToNext: 550,
    totalTrips: 8,
    countriesVisited: 15,
    totalSpent: 45000,
    rank: "Explorer",
    streak: 7,
  })

  const achievements: Achievement[] = [
    {
      id: "first-trip",
      title: "First Adventure",
      description: "Complete your first trip booking",
      icon: <Plane className="w-6 h-6" />,
      points: 100,
      unlocked: true,
      rarity: "common",
    },
    {
      id: "questionnaire-master",
      title: "Detail Oriented",
      description: "Complete the travel questionnaire",
      icon: <Target className="w-6 h-6" />,
      points: 50,
      unlocked: true,
      rarity: "common",
    },
    {
      id: "itinerary-builder",
      title: "Master Planner",
      description: "Create your first custom itinerary",
      icon: <Calendar className="w-6 h-6" />,
      points: 150,
      unlocked: true,
      rarity: "rare",
    },
    {
      id: "globe-trotter",
      title: "Globe Trotter",
      description: "Visit 10 different countries",
      icon: <Globe className="w-6 h-6" />,
      points: 500,
      unlocked: true,
      progress: 15,
      maxProgress: 10,
      rarity: "epic",
    },
    {
      id: "adventure-seeker",
      title: "Adventure Seeker",
      description: "Book 5 adventure activities",
      icon: <Mountain className="w-6 h-6" />,
      points: 300,
      unlocked: false,
      progress: 3,
      maxProgress: 5,
      rarity: "rare",
    },
    {
      id: "luxury-traveler",
      title: "Luxury Connoisseur",
      description: "Spend over 50,000 AED on trips",
      icon: <Crown className="w-6 h-6" />,
      points: 1000,
      unlocked: false,
      progress: 45000,
      maxProgress: 50000,
      rarity: "legendary",
    },
  ]

  const challenges: Challenge[] = [
    {
      id: "daily-search",
      title: "Daily Explorer",
      description: "Search for destinations 3 times today",
      reward: 25,
      deadline: "Today",
      progress: 2,
      maxProgress: 3,
      type: "daily",
      completed: false,
    },
    {
      id: "weekly-booking",
      title: "Weekly Wanderer",
      description: "Complete 2 bookings this week",
      reward: 200,
      deadline: "6 days left",
      progress: 1,
      maxProgress: 2,
      type: "weekly",
      completed: false,
    },
    {
      id: "monthly-countries",
      title: "Country Collector",
      description: "Research 5 new countries this month",
      reward: 500,
      deadline: "18 days left",
      progress: 3,
      maxProgress: 5,
      type: "monthly",
      completed: false,
    },
  ]

  const leaderboard = [
    { rank: 1, name: "Sarah Chen", level: 28, xp: 15420, avatar: "/placeholder.svg?height=40&width=40&text=SC" },
    { rank: 2, name: "Ahmed Al-Rashid", level: 25, xp: 12890, avatar: "/placeholder.svg?height=40&width=40&text=AR" },
    { rank: 3, name: "You", level: 12, xp: 2450, avatar: "/placeholder.svg?height=40&width=40&text=ME" },
    { rank: 4, name: "Emma Johnson", level: 11, xp: 2200, avatar: "/placeholder.svg?height=40&width=40&text=EJ" },
    { rank: 5, name: "Carlos Rodriguez", level: 9, xp: 1850, avatar: "/placeholder.svg?height=40&width=40&text=CR" },
  ]

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case "common":
        return "bg-gray-100 text-gray-800 border-gray-300"
      case "rare":
        return "bg-blue-100 text-blue-800 border-blue-300"
      case "epic":
        return "bg-purple-100 text-purple-800 border-purple-300"
      case "legendary":
        return "bg-yellow-100 text-yellow-800 border-yellow-300"
      default:
        return "bg-gray-100 text-gray-800 border-gray-300"
    }
  }

  const getChallengeTypeColor = (type: string) => {
    switch (type) {
      case "daily":
        return "bg-green-100 text-green-800"
      case "weekly":
        return "bg-blue-100 text-blue-800"
      case "monthly":
        return "bg-purple-100 text-purple-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <section className="py-16 px-4 bg-gradient-to-br from-primary/5 to-accent/5">
      <div className="container mx-auto max-w-6xl">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold mb-4">Your Travel Journey</h2>
          <p className="text-muted-foreground text-lg">
            Earn points, unlock achievements, and compete with fellow travelers
          </p>
        </div>

        {/* User Stats Overview */}
        <Card className="mb-8 bg-gradient-to-r from-primary to-accent text-primary-foreground">
          <CardContent className="p-6">
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-3 mx-auto">
                  <Trophy className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold">Level {userStats.level}</div>
                <div className="text-sm opacity-90">{userStats.rank}</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-3 mx-auto">
                  <Zap className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold">{userStats.xp.toLocaleString()}</div>
                <div className="text-sm opacity-90">XP Points</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-3 mx-auto">
                  <Globe className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold">{userStats.countriesVisited}</div>
                <div className="text-sm opacity-90">Countries</div>
              </div>

              <div className="text-center">
                <div className="flex items-center justify-center w-16 h-16 bg-white/20 rounded-full mb-3 mx-auto">
                  <Flame className="w-8 h-8" />
                </div>
                <div className="text-2xl font-bold">{userStats.streak}</div>
                <div className="text-sm opacity-90">Day Streak</div>
              </div>
            </div>

            <div className="mt-6">
              <div className="flex justify-between text-sm mb-2">
                <span>Progress to Level {userStats.level + 1}</span>
                <span>
                  {userStats.xp} / {userStats.xp + userStats.xpToNext} XP
                </span>
              </div>
              <Progress value={(userStats.xp / (userStats.xp + userStats.xpToNext)) * 100} className="bg-white/20" />
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="achievements" className="w-full">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="achievements">Achievements</TabsTrigger>
            <TabsTrigger value="challenges">Challenges</TabsTrigger>
            <TabsTrigger value="leaderboard">Leaderboard</TabsTrigger>
            <TabsTrigger value="rewards">Rewards</TabsTrigger>
          </TabsList>

          <TabsContent value="achievements" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {achievements.map((achievement) => (
                <Card
                  key={achievement.id}
                  className={`relative overflow-hidden transition-all hover:shadow-lg ${
                    achievement.unlocked ? "bg-card" : "bg-muted/50"
                  }`}
                >
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div
                        className={`p-3 rounded-full ${
                          achievement.unlocked ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {achievement.unlocked ? achievement.icon : <Lock className="w-6 h-6" />}
                      </div>
                      <Badge className={`${getRarityColor(achievement.rarity)} border`}>{achievement.rarity}</Badge>
                    </div>

                    <h3 className={`font-semibold mb-2 ${achievement.unlocked ? "" : "text-muted-foreground"}`}>
                      {achievement.title}
                    </h3>
                    <p
                      className={`text-sm mb-4 ${achievement.unlocked ? "text-muted-foreground" : "text-muted-foreground/70"}`}
                    >
                      {achievement.description}
                    </p>

                    {achievement.progress !== undefined && achievement.maxProgress && (
                      <div className="mb-4">
                        <div className="flex justify-between text-sm mb-1">
                          <span>Progress</span>
                          <span>
                            {achievement.progress}/{achievement.maxProgress}
                          </span>
                        </div>
                        <Progress value={(achievement.progress / achievement.maxProgress) * 100} />
                      </div>
                    )}

                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500" />
                        <span className="text-sm font-medium">{achievement.points} XP</span>
                      </div>
                      {achievement.unlocked && <CheckCircle className="w-5 h-5 text-green-600" />}
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="challenges" className="mt-8">
            <div className="space-y-4">
              {challenges.map((challenge) => (
                <Card key={challenge.id} className="overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-4">
                        <div className="p-3 bg-primary/10 text-primary rounded-full">
                          <Target className="w-6 h-6" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{challenge.title}</h3>
                          <p className="text-sm text-muted-foreground">{challenge.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <Badge className={getChallengeTypeColor(challenge.type)}>{challenge.type}</Badge>
                        <div className="text-sm text-muted-foreground mt-1">{challenge.deadline}</div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <span className="text-sm">Progress:</span>
                        <span className="text-sm font-medium">
                          {challenge.progress}/{challenge.maxProgress}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        <Gift className="w-4 h-4 text-primary" />
                        <span className="text-sm font-medium">{challenge.reward} XP</span>
                      </div>
                    </div>

                    <Progress value={(challenge.progress / challenge.maxProgress) * 100} />

                    {challenge.completed && (
                      <div className="flex items-center gap-2 mt-3 text-green-600">
                        <CheckCircle className="w-4 h-4" />
                        <span className="text-sm font-medium">Completed!</span>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="leaderboard" className="mt-8">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Trophy className="w-5 h-5" />
                  Global Leaderboard
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {leaderboard.map((user) => (
                    <div
                      key={user.rank}
                      className={`flex items-center gap-4 p-4 rounded-lg ${
                        user.name === "You" ? "bg-primary/10 border border-primary/20" : "bg-muted/30"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                            user.rank === 1
                              ? "bg-yellow-500 text-white"
                              : user.rank === 2
                                ? "bg-gray-400 text-white"
                                : user.rank === 3
                                  ? "bg-amber-600 text-white"
                                  : "bg-muted text-muted-foreground"
                          }`}
                        >
                          {user.rank}
                        </div>
                        <Avatar>
                          <AvatarImage src={user.avatar || "/placeholder.svg"} />
                          <AvatarFallback>
                            {user.name
                              .split(" ")
                              .map((n) => n[0])
                              .join("")}
                          </AvatarFallback>
                        </Avatar>
                      </div>

                      <div className="flex-1">
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-muted-foreground">Level {user.level}</div>
                      </div>

                      <div className="text-right">
                        <div className="font-bold">{user.xp.toLocaleString()}</div>
                        <div className="text-sm text-muted-foreground">XP</div>
                      </div>

                      {user.rank <= 3 && (
                        <Medal
                          className={`w-6 h-6 ${
                            user.rank === 1 ? "text-yellow-500" : user.rank === 2 ? "text-gray-400" : "text-amber-600"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rewards" className="mt-8">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                {
                  title: "10% Booking Discount",
                  description: "Get 10% off your next booking",
                  cost: 500,
                  icon: <Gift className="w-6 h-6" />,
                  available: true,
                },
                {
                  title: "Priority Support",
                  description: "24/7 premium customer support",
                  cost: 1000,
                  icon: <Crown className="w-6 h-6" />,
                  available: true,
                },
                {
                  title: "Exclusive Destinations",
                  description: "Access to VIP-only travel packages",
                  cost: 2000,
                  icon: <Sparkles className="w-6 h-6" />,
                  available: false,
                },
                {
                  title: "Travel Insurance",
                  description: "Free travel insurance for one trip",
                  cost: 1500,
                  icon: <Award className="w-6 h-6" />,
                  available: true,
                },
                {
                  title: "Personal Concierge",
                  description: "Dedicated travel planning assistant",
                  cost: 3000,
                  icon: <Users className="w-6 h-6" />,
                  available: false,
                },
                {
                  title: "Airport Lounge Access",
                  description: "VIP lounge access worldwide",
                  cost: 2500,
                  icon: <Plane className="w-6 h-6" />,
                  available: false,
                },
              ].map((reward, index) => (
                <Card key={index} className={`${reward.available ? "" : "opacity-60"}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="p-3 bg-primary/10 text-primary rounded-full">{reward.icon}</div>
                      <Badge variant={reward.available ? "default" : "secondary"}>{reward.cost} XP</Badge>
                    </div>

                    <h3 className="font-semibold mb-2">{reward.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{reward.description}</p>

                    <Button className="w-full" disabled={!reward.available || userStats.xp < reward.cost}>
                      {reward.available ? "Redeem" : "Locked"}
                    </Button>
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
