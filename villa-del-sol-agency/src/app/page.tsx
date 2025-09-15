'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { ArrowRight, Utensils, Waves, Heart, Star, MapPin, Clock } from 'lucide-react'
import Logo from '@/components/ui/Logo'
import MediaSection from '@/components/sections/MediaSection'

const featuredExperiences = [
  {
    title: "Water Sports",
    description: "Experience the thrill of surfing, kite surfing, and paddleboarding in Máncora's perfect conditions. Professional instructors and all equipment included.",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    link: "/adventures",
    icon: Waves
  },
  {
    title: "Sightseeing Tours", 
    description: "Discover Máncora's marine life with whale watching, turtle swimming, and fishing experiences. Expert guides will show you the best of Peru's coastal paradise.",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    link: "/experiences",
    icon: Waves
  },
  {
    title: "Wellness & Relaxation",
    description: "Rejuvenate your mind and body with spa treatments, yoga sessions, and peaceful moments by the ocean in Máncora's serene environment.",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80",
    link: "/wellness",
    icon: Heart
  }
]

const luxuryFeatures = [
  {
    title: "Expert Local Knowledge",
    description: "Deep connections with Máncora's finest venues and experiences",
    icon: MapPin
  },
  {
    title: "24/7 Booking Support",
    description: "Round-the-clock assistance for all your travel needs",
    icon: Clock
  },
  {
    title: "Curated Experiences",
    description: "Handpicked luxury accommodations and exclusive adventures",
    icon: Star
  }
]

// High-quality media showcasing Máncora water activities
const showcaseMedia = [
  {
    type: 'video' as const,
    src: 'https://assets.mixkit.co/videos/preview/mixkit-kite-surfer-on-a-cloudy-day-44512-large.mp4',
    title: 'Kite Surfing in Máncora',
    description: 'Experience the thrill of kite surfing in perfect wind conditions'
  },
  {
    type: 'image' as const,
    src: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    title: 'Surfing Adventures',
    description: 'Ride the perfect waves with professional instructors'
  },
  {
    type: 'image' as const,
    src: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    title: 'Whale Watching Tours',
    description: 'Witness humpback whales in their natural habitat'
  },
  {
    type: 'image' as const,
    src: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    title: 'Turtle Swimming',
    description: 'Swim with sea turtles in crystal clear waters'
  },
  {
    type: 'image' as const,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    title: 'Máncora Sunsets',
    description: 'Unforgettable moments over the Pacific Ocean'
  },
  {
    type: 'image' as const,
    src: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80',
    title: 'Fishing Expeditions',
    description: 'Deep sea fishing adventures in the Pacific'
  }
]

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Hero Video Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          {/* Fallback background image */}
          <div 
            className="w-full h-full bg-cover bg-center bg-no-repeat"
            style={{
              backgroundImage: "url('/images/hero-resort.jpg')"
            }}
          />
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-kite-surfer-on-a-cloudy-day-44512-large.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-tropical-beach-aerial-view-44513-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-black/60" />
        </div>
        
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto space-y-8"
            >
              {/* Logo */}
              <div className="flex justify-center mb-8">
                <Logo className="text-white" />
              </div>
              
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-light text-white leading-tight">
                Your Gateway to <span className="font-serif italic text-gray-200">Máncora</span>
              </h1>
              <p className="text-xl text-gray-200 leading-relaxed max-w-3xl mx-auto font-light">
                Villa del Sol Agency curates and books the most exclusive experiences in Peru's most beautiful coastal paradise. From luxury accommodations to unforgettable adventures.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-medium rounded-none">
                  <Link href="/contact">Book Experience</Link>
                </Button>
                <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-medium rounded-none">
                  <Link href="/experiences">Explore Experiences</Link>
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Agency Services Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {luxuryFeatures.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center"
              >
                <div className="flex justify-center mb-4">
                  <feature.icon className="h-12 w-12 text-gray-900" />
                </div>
                <h3 className="text-xl font-medium text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600 font-light">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Experiences Section */}
      <section className="py-20 bg-gray-50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6">
              Curated <span className="font-serif italic text-gray-600">Experiences</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              We carefully select and book the finest experiences in Máncora, ensuring every moment exceeds your expectations.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {featuredExperiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className="relative h-80 overflow-hidden">
                  <img 
                    src={experience.image} 
                    alt={experience.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                  <div className="absolute top-4 left-4">
                    <experience.icon className="h-8 w-8 text-white" />
                  </div>
                </div>
                
                <div className="p-8">
                  <h3 className="text-2xl font-medium text-gray-900 mb-4">{experience.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed font-light">
                    {experience.description}
                  </p>
                  <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-6 py-3 rounded-none font-medium">
                    <Link href={experience.link}>Discover More <ArrowRight className="ml-2 h-4 w-4" /></Link>
                  </Button>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Media Gallery Section */}
      <MediaSection
        title="Experience Máncora"
        subtitle="Discover the luxury and beauty we can book for you in Peru's coastal paradise"
        media={showcaseMedia}
        layout="grid"
        className="bg-white"
      />

      {/* Call to Action Section */}
      <section className="py-20 bg-gray-900">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl sm:text-5xl font-light text-white">
              Ready to Book Your <span className="font-serif italic text-gray-300">Dream Experience</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
              Let Villa del Sol Agency curate and book your perfect Máncora experience. From luxury accommodations to thrilling adventures, we make it happen.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-medium rounded-none">
                <Link href="/contact">
                  Book Experience
                  <ArrowRight className="ml-3 h-5 w-5" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg" className="border-2 border-white text-white hover:bg-white hover:text-gray-900 px-8 py-4 text-lg font-medium rounded-none">
                <Link href="/about">Learn More</Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}