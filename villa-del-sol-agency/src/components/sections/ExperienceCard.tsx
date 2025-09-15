'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { Clock, Users, Heart, Utensils, Star, ArrowRight, MapPin } from 'lucide-react'
import Image from 'next/image'

interface Experience {
  id: string
  title: string
  description: string
  type: string
  packageType?: string
  duration: number
  minParticipants: number
  maxParticipants: number
  price: number
  currency: string
  priceType: string
  images: string[]
  included: string[]
  menu?: string[]
  activities?: string[]
  location?: {
    name: string
    city: string
  }
  featured?: boolean
  available?: boolean
}

interface ExperienceCardProps {
  experience: Experience
  index: number
}

const typeIcons = {
  'romantic-dinner': Heart,
  'group-experience': Users,
  'cooking-class': Utensils,
  'adventure-package': Star,
  'cultural-tour': Star,
}

const typeLabels = {
  'romantic-dinner': 'Romantic Dinner',
  'group-experience': 'Group Experience',
  'cooking-class': 'Cooking Class',
  'adventure-package': 'Adventure Package',
  'cultural-tour': 'Cultural Tour',
}

const packageColors = {
  basic: 'bg-gray-100 text-gray-800',
  silver: 'bg-gray-200 text-gray-800',
  gold: 'bg-yellow-100 text-yellow-800',
  premium: 'bg-purple-100 text-purple-800',
}

export default function ExperienceCard({ experience, index }: ExperienceCardProps) {
  const IconComponent = typeIcons[experience.type as keyof typeof typeIcons] || Star

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 group"
    >
      <div className="aspect-video relative overflow-hidden">
        {experience.images && experience.images.length > 0 ? (
          <Image
            src={experience.images[0]}
            alt={experience.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-orange-100 to-red-100 flex items-center justify-center">
            <IconComponent className="h-16 w-16 text-orange-500" />
          </div>
        )}
        
        {experience.featured && (
          <div className="absolute top-4 left-4">
            <span className="bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-medium">
              Featured
            </span>
          </div>
        )}
        
        {experience.packageType && (
          <div className="absolute top-4 right-4">
            <span className={`px-2 py-1 rounded-full text-xs font-medium ${packageColors[experience.packageType as keyof typeof packageColors]}`}>
              {experience.packageType.toUpperCase()}
            </span>
          </div>
        )}
      </div>
      
      <div className="p-6">
        <div className="flex items-center justify-between mb-3">
          <span className="inline-block bg-orange-100 text-orange-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
            {typeLabels[experience.type as keyof typeof typeLabels]}
          </span>
          <div className="flex items-center text-yellow-500">
            <Star className="h-4 w-4 fill-current" />
            <span className="ml-1 text-sm text-gray-600">4.9</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-gray-900 mb-2">
          {experience.title}
        </h3>
        
        <p className="text-gray-600 mb-4 text-sm">
          {experience.description}
        </p>
        
        <div className="flex items-center space-x-4 mb-4 text-sm text-gray-500">
          <div className="flex items-center">
            <Clock className="h-4 w-4 mr-1" />
            {experience.duration}h
          </div>
          <div className="flex items-center">
            <Users className="h-4 w-4 mr-1" />
            {experience.minParticipants}-{experience.maxParticipants}
          </div>
          {experience.location && (
            <div className="flex items-center">
              <MapPin className="h-4 w-4 mr-1" />
              {experience.location.city}
            </div>
          )}
        </div>
        
        {experience.included && experience.included.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-900 mb-2">What&apos;s included:</p>
            <ul className="text-sm text-gray-600 space-y-1">
              {experience.included.slice(0, 3).map((item, itemIndex) => (
                <li key={itemIndex} className="flex items-center">
                  <div className="w-1.5 h-1.5 bg-orange-500 rounded-full mr-2" />
                  {item}
                </li>
              ))}
              {experience.included.length > 3 && (
                <li className="text-orange-600 text-xs">
                  +{experience.included.length - 3} more
                </li>
              )}
            </ul>
          </div>
        )}
        
        {experience.menu && experience.menu.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-medium text-gray-900 mb-2">Menu highlights:</p>
            <div className="flex flex-wrap gap-1">
              {experience.menu.slice(0, 3).map((item, itemIndex) => (
                <span key={itemIndex} className="bg-orange-50 text-orange-700 text-xs px-2 py-1 rounded">
                  {item}
                </span>
              ))}
              {experience.menu.length > 3 && (
                <span className="text-orange-600 text-xs">
                  +{experience.menu.length - 3} more
                </span>
              )}
            </div>
          </div>
        )}
        
        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-gray-900">
              {experience.currency} {experience.price}
            </span>
            <span className="text-gray-600 text-sm ml-1">
              {experience.priceType === 'per-person' ? 'per person' : 
               experience.priceType === 'per-couple' ? 'per couple' :
               experience.priceType === 'per-group' ? 'per group' : 'total'}
            </span>
          </div>
          
          <Button size="sm" className="group">
            Book Experience
            <ArrowRight className="ml-1 h-4 w-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </motion.div>
  )
}
