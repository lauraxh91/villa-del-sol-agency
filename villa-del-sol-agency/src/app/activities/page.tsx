'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ActivityCard from '@/components/sections/ActivityCard'
import { Button } from '@/components/ui/Button'
import { Filter, Search, Star, Clock, Users } from 'lucide-react'

const activities = [
  {
    id: "1",
    title: "Surfing Lessons",
    description: "Learn to surf with professional instructors in the beautiful waves of Máncora. Perfect for beginners and intermediate surfers.",
    shortDescription: "Learn to surf with professional instructors in Máncora",
    category: { title: "Adventure", icon: "waves", color: "blue" },
    duration: 3,
    difficulty: "beginner",
    minParticipants: 1,
    maxParticipants: 8,
    price: 45,
    currency: "USD",
    images: [],
    included: ["Surfboard rental", "Wetsuit", "Professional instructor", "Safety equipment"],
    location: { name: "Máncora Beach", city: "Máncora" },
    featured: true,
    available: true
  },
  {
    id: "2",
    title: "Cooking Class - Peruvian Cuisine",
    description: "Learn to prepare authentic Peruvian dishes including ceviche, lomo saltado, and pisco sour in a hands-on cooking experience.",
    shortDescription: "Learn authentic Peruvian dishes in a hands-on cooking class",
    category: { title: "Culinary", icon: "utensils", color: "orange" },
    duration: 4,
    difficulty: "beginner",
    minParticipants: 2,
    maxParticipants: 12,
    price: 65,
    currency: "USD",
    images: [],
    included: ["All ingredients", "Cooking utensils", "Recipe book", "Lunch included"],
    location: { name: "Cooking Studio", city: "Máncora" },
    featured: true,
    available: true
  },
  {
    id: "3",
    title: "Sunset Kayaking Tour",
    description: "Paddle through calm waters while watching the spectacular sunset over the Pacific Ocean. Perfect for couples and small groups.",
    shortDescription: "Paddle through calm waters while watching the sunset",
    category: { title: "Nature", icon: "waves", color: "green" },
    duration: 2,
    difficulty: "beginner",
    minParticipants: 2,
    maxParticipants: 6,
    price: 35,
    currency: "USD",
    images: [],
    included: ["Kayak rental", "Life jacket", "Guide", "Snacks"],
    location: { name: "Máncora Bay", city: "Máncora" },
    featured: true,
    available: true
  },
  {
    id: "4",
    title: "Horseback Riding on the Beach",
    description: "Experience the freedom of riding horses along the pristine beaches of Máncora with experienced guides.",
    shortDescription: "Ride horses along pristine beaches with experienced guides",
    category: { title: "Adventure", icon: "waves", color: "blue" },
    duration: 2,
    difficulty: "intermediate",
    minParticipants: 1,
    maxParticipants: 6,
    price: 55,
    currency: "USD",
    images: [],
    included: ["Horse rental", "Safety equipment", "Guide", "Photos"],
    location: { name: "Máncora Beach", city: "Máncora" },
    featured: false,
    available: true
  },
  {
    id: "5",
    title: "Fishing Trip",
    description: "Join local fishermen for an authentic fishing experience. Learn traditional techniques and enjoy fresh catch.",
    shortDescription: "Join local fishermen for an authentic fishing experience",
    category: { title: "Adventure", icon: "waves", color: "blue" },
    duration: 4,
    difficulty: "beginner",
    minParticipants: 2,
    maxParticipants: 8,
    price: 75,
    currency: "USD",
    images: [],
    included: ["Fishing equipment", "Boat rental", "Guide", "Lunch with catch"],
    location: { name: "Máncora Bay", city: "Máncora" },
    featured: false,
    available: true
  },
  {
    id: "6",
    title: "Yoga on the Beach",
    description: "Start your day with a peaceful yoga session on the beach, surrounded by the sound of waves and fresh ocean air.",
    shortDescription: "Peaceful yoga session on the beach with ocean sounds",
    category: { title: "Wellness", icon: "waves", color: "green" },
    duration: 1,
    difficulty: "beginner",
    minParticipants: 1,
    maxParticipants: 15,
    price: 25,
    currency: "USD",
    images: [],
    included: ["Yoga mat", "Professional instructor", "Water", "Meditation session"],
    location: { name: "Máncora Beach", city: "Máncora" },
    featured: false,
    available: true
  }
]

const categories = ["All", "Adventure", "Culinary", "Nature", "Wellness"]
const difficulties = ["All", "Beginner", "Intermediate", "Advanced"]
const durations = ["All", "1-2 hours", "3-4 hours", "5+ hours"]

export default function ActivitiesPage() {
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedDifficulty, setSelectedDifficulty] = useState("All")
  const [selectedDuration, setSelectedDuration] = useState("All")
  const [searchTerm, setSearchTerm] = useState("")

  const filteredActivities = activities.filter(activity => {
    const matchesCategory = selectedCategory === "All" || activity.category.title === selectedCategory
    const matchesDifficulty = selectedDifficulty === "All" || 
      activity.difficulty.toLowerCase() === selectedDifficulty.toLowerCase()
    const matchesDuration = selectedDuration === "All" || 
      (selectedDuration === "1-2 hours" && activity.duration <= 2) ||
      (selectedDuration === "3-4 hours" && activity.duration >= 3 && activity.duration <= 4) ||
      (selectedDuration === "5+ hours" && activity.duration >= 5)
    const matchesSearch = activity.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      activity.description.toLowerCase().includes(searchTerm.toLowerCase())

    return matchesCategory && matchesDifficulty && matchesDuration && matchesSearch
  })

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-orange-50 via-white to-red-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-6">
              Amazing Activities
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Discover exciting activities and adventures that will create unforgettable memories.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters Section */}
      <section className="py-8 bg-white border-b border-gray-200 sticky top-16 z-40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row gap-4 items-center justify-between">
            {/* Search */}
            <div className="relative w-full lg:w-96">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search activities..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              />
            </div>

            {/* Filters */}
            <div className="flex flex-wrap gap-4">
              {/* Category Filter */}
              <div className="flex items-center space-x-2">
                <Filter className="h-4 w-4 text-gray-500" />
                <select
                  value={selectedCategory}
                  onChange={(e) => setSelectedCategory(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
                >
                  {categories.map(category => (
                    <option key={category} value={category}>{category}</option>
                  ))}
                </select>
              </div>

              {/* Difficulty Filter */}
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {difficulties.map(difficulty => (
                  <option key={difficulty} value={difficulty}>{difficulty}</option>
                ))}
              </select>

              {/* Duration Filter */}
              <select
                value={selectedDuration}
                onChange={(e) => setSelectedDuration(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:ring-2 focus:ring-orange-500 focus:border-transparent"
              >
                {durations.map(duration => (
                  <option key={duration} value={duration}>{duration}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-bold text-gray-900">
              {filteredActivities.length} Activities Found
            </h2>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <Star className="h-4 w-4 mr-1" />
                Average Rating: 4.8
              </div>
              <div className="flex items-center">
                <Users className="h-4 w-4 mr-1" />
                {activities.reduce((sum, activity) => sum + activity.maxParticipants, 0)} Total Spots
              </div>
            </div>
          </div>
          
          {filteredActivities.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredActivities.map((activity, index) => (
                <ActivityCard key={activity.id} activity={activity} index={index} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">No activities found</h3>
              <p className="text-gray-600 mb-6">Try adjusting your filters or search terms</p>
              <Button onClick={() => {
                setSelectedCategory("All")
                setSelectedDifficulty("All")
                setSelectedDuration("All")
                setSearchTerm("")
              }}>
                Clear Filters
              </Button>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
