'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { ArrowRight, Heart } from 'lucide-react'

const wellnessServices = [
  {
    title: "Massages & Therapies",
    description: "Rejuvenate your body and mind with our professional massage therapies using natural oils and traditional techniques.",
    features: ["Professional therapists", "Natural oils", "Traditional techniques", "Relaxing environment"],
    price: "From $80 per session",
    image: "https://images.unsplash.com/photo-1540555700478-4be289fbecef?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Harmonization Sessions",
    description: "Balance your energy and find inner peace through our harmonization sessions that combine meditation, breathing, and mindfulness.",
    features: ["Guided meditation", "Breathing exercises", "Energy balancing", "Personalized approach"],
    price: "From $60 per session",
    image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  },
  {
    title: "Fitness & Wellness",
    description: "Maintain your fitness routine with our beachside yoga sessions and personalized fitness programs designed for your well-being.",
    features: ["Beachside yoga", "Personal training", "Fitness equipment", "Nutrition guidance"],
    price: "From $50 per session",
    image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
  }
]

export default function WellnessPage() {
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
              <span className="font-serif italic text-gray-600">Wellness</span> & Relaxation
            </h1>
            <p className="text-xl text-gray-600 leading-relaxed font-light mb-8">
              Treat yourself to a moment of calm and well-being. Reconnect with yourself through experiences that nourish your body, mind, and spirit.
            </p>
            <Button asChild className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 text-lg font-medium rounded-none">
              <Link href="/contact">Book Your Wellness Experience</Link>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Wellness Services Section */}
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
              Our <span className="font-serif italic text-gray-600">Wellness</span> Services
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              Discover a range of wellness experiences designed to restore balance and promote inner peace.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {wellnessServices.map((service, index) => (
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
                    src={service.image} 
                    alt={service.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                
                <div className="p-8">
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{service.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed font-light">{service.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Heart className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 text-sm font-light">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">{service.price}</span>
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
              Ready for <span className="font-serif italic text-gray-300">Wellness</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
              Book your wellness experience today and begin your journey to inner peace and well-being.
            </p>
            <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-medium rounded-none">
              <Link href="/contact">
                Book Your Wellness Experience
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}