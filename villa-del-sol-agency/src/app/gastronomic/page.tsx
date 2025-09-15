'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { ArrowRight, Star } from 'lucide-react'

const experiences = [
  {
    title: "Romantic Dinners Under the Stars",
    description: "Experience intimate dining with your loved one under the beautiful Máncora sky. Our chef prepares exquisite dishes using fresh local ingredients.",
    features: ["Private beach setting", "Personalized menu", "Wine pairing", "Photography service"],
    price: "From $150 per person",
    image: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Seafood Experience",
    description: "Discover the authentic flavors of Peruvian coastal cuisine with our signature seafood dishes prepared by local chefs.",
    features: ["Fresh local catch", "Traditional recipes", "Cooking demonstration", "Local wine selection"],
    price: "From $120 per person",
    image: "https://images.unsplash.com/photo-1551218808-94e220e084d2?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Personalized Cooking Classes",
    description: "Learn to prepare authentic Peruvian dishes with our expert chefs. A hands-on experience that combines culture, tradition, and gastronomy.",
    features: ["Hands-on cooking", "Recipe collection", "Local ingredients", "Cultural stories"],
    price: "From $80 per person",
    image: "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  }
]

export default function GastronomicPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative bg-white py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-4xl mx-auto"
          >
            <h1 className="text-5xl sm:text-6xl font-light text-gray-900 mb-6">
              <span className="font-serif italic text-gray-600">Gastronomic</span> Experiences
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed font-light mb-8">
              Food is also part of the journey. We invite you to experience unforgettable moments through our cuisine: from romantic dinners under the stars to personalized cooking classes featuring local flavors.
            </p>
            <Button asChild className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 text-lg font-medium rounded-none">
              <Link href="/contact">Book Your Experience</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Experiences Section */}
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
              Our <span className="font-serif italic text-gray-600">Culinary</span> Offerings
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              Discover authentic Peruvian flavors and create lasting memories through our carefully crafted gastronomic experiences.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {experiences.map((experience, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group"
              >
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={experience.image} 
                    alt={experience.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                
                <div className="p-8">
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{experience.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed font-light">{experience.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {experience.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Star className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 text-sm font-light">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">{experience.price}</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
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
              Ready for a <span className="font-serif italic text-gray-300">Culinary</span> Adventure?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
              Book your gastronomic experience today and discover the authentic flavors of Máncora.
            </p>
            <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-medium rounded-none">
              <Link href="/contact">
                Book Your Experience
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}