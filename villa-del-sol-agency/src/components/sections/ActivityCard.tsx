'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Clock, Users, MapPin, Star, ArrowRight } from 'lucide-react'
import Image from 'next/image'

interface Activity {
  id: string
  title: string
  description: string
  shortDescription?: string
  category: {
    title: string
    icon?: string
    color?: string
  }
  duration: number
  difficulty: string
  minParticipants: number
  maxParticipants: number
  price: number
  currency: string
  images: string[]
  included: string[]
  location?: {
    name: string
    city: string
  }
  featured?: boolean
  available?: boolean
}

interface ActivityCardProps {
  activity: Activity
  index: number
}

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-red-100 text-red-800',
}

const difficultyLabels = {
  beginner: 'Beginner',
  intermediate: 'Intermediate',
  advanced: 'Advanced',
}

export default function ActivityCard({ activity, index }: ActivityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
    >
      <div className="aspect-video relative overflow-hidden">
        {activity.images && activity.images.length > 0 ? (
          <Image
            src={activity.images[0]}
            alt={activity.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
            <div className="text-4xl">🏄‍♂️</div>
          </div>
        )}
        
        {activity.featured && (
          <div className="absolute top-4 left-4">
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Featured
            </span>
          </div>
        )}
        
        <div className="absolute top-4 right-4">
          <span className={`px-2 py-1 rounded-full text-xs font-medium ${difficultyColors[activity.difficulty as keyof typeof difficultyColors]}`}>
            {difficultyLabels[activity.difficulty as keyof typeof difficultyLabels]}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-block bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            {activity.category.title}
          </span>
          <div className="flex items-center text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="ml-1 text-sm text-gray-600">4.8</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {activity.title}
        </h3>
        
        <p className="text-gray-600 mb-4 text-sm">
          {activity.shortDescription || activity.description}
        </p>
        
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {activity.duration}h
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            {activity.minParticipants}-{activity.maxParticipants}
          </div>
          {activity.location && (
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {activity.location.city}
            </div>
          )}
        </div>
        
        {activity.included && activity.included.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-900 mb-2">What&apos;s included:</p>
            <ul className="text-sm text-gray-600 space-y-1">
              {activity.included.slice(0, 3).map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2" />
                  {item}
                </li>
              ))}
              {activity.included.length > 3 && (
                <li className="text-orange-600 text-xs">
                  +{activity.included.length - 3} more
                </li>
              )}
            </ul>
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              {activity.currency} {activity.price}
            </span>
            <span className="text-gray-600 text-sm ml-1">per person</span>
          </div>
          
          <Button size="sm" className="group">
            Book Now
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
