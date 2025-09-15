'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import { ArrowRight, Waves, Clock, Users, MapPin, Heart, Star, Check } from 'lucide-react'
import Link from 'next/link'
import Image from 'next/image'

export default function ExperiencesPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-kite-surfer-on-a-cloudy-day-44512-large.mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/40" />
        </div>
        <div className="relative z-10 h-full flex items-center justify-center">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="max-w-4xl mx-auto"
            >
              <h1 className="text-5xl sm:text-6xl font-light text-white mb-6">
                <span className="font-serif italic text-gray-200">Sightseeing Tours</span> in Máncora
              </h1>
              <p className="text-xl text-gray-200 leading-relaxed font-light mb-8">
                Discover the incredible marine life and natural beauty of Máncora. From swimming with turtles and whales to exploring the desert and mangroves.
              </p>
              <Button asChild className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-medium rounded-none">
                <Link href="/contact">Book Your Tour</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Main Tours Section */}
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
              Our <span className="font-serif italic text-gray-600">Sightseeing</span> Tours
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              Experience the magic of Máncora's marine life and natural wonders with our expert guides and unforgettable tours.
            </p>
          </motion.div>

          {/* Marine Life Tours */}
          <div className="mb-20">
            <h3 className="text-3xl font-light text-gray-900 mb-12 text-center">
              SIGHTINGS: TURTLES, WHALES AND SHARKS
            </h3>
            <div className="grid md:grid-cols-3 gap-8">
              {/* Kayak Tour */}
              <div className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Kayak Tour with Turtles"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    KAYAK TOUR TO SEE AND SWIM WITH THE TURTLES
                  </h4>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Groups of 2 or more</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">60 minutes</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">S/.65 per person</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Whale Watching */}
              <div className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Whale Watching"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    WHALE WATCHING (JUL. TO OCT.)
                  </h4>
                  <p className="text-gray-600 text-sm mb-4">Ask about our different options.</p>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Seasonal (July-October)</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">From S/.130 per person</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Whale Sharks */}
              <div className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Swimming with Whale Sharks"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    SWIMMING WITH WHALE SHARKS IN PUNTA SAL
                  </h4>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">8:00 am to 11:00 am (3 hours)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Punta Sal</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">S/.180 per person</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Fishing Experiences */}
          <div className="mb-20">
            <h3 className="text-3xl font-light text-gray-900 mb-12 text-center">
              FISHING EXPERIENCES
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* Negritos Desert Tour */}
              <div className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Negritos Desert Tour"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    TOUR IN THE NEGRITOS DESERT
                  </h4>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Schedule: Contact us</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Negritos Desert</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">Rate: Contact us</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Private Fishing */}
              <div className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Private Fishing"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    FISHING (PRIVATE SERVICE)
                  </h4>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">6:00 a.m. to 10:00 a.m. (4 hours)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Group of 4 people (more people, please consult)</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">S/.600 for group</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Cabo Blanco Tour */}
              <div className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Cabo Blanco Tour"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    CABO BLANCO TOUR WITH LUNCH AT THE HEMINGWAY RESTAURANT
                  </h4>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Schedule: Contact us</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Cabo Blanco</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">Rate: Contact us</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Coastal Walk */}
              <div className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Coastal Walk Punta Sal"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    COASTAL WALK IN PUNTA SAL WITH FISHING
                  </h4>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">9:30 am to 4:00 pm (6 hours)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Punta Sal</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">S/.200 per person</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>

              {/* Manglares de Tumbes */}
              <div className="bg-white rounded-none overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300 group">
                <div className="relative h-64 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
                    alt="Manglares de Tumbes"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                <div className="p-8">
                  <h4 className="text-xl font-medium text-gray-900 mb-3">
                    TOUR MANGLARES DE TUMBES
                  </h4>
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">9:30 am to 8:30 pm (Peru) - 11 am</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Clock className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">9:30 am to 10:30 pm (Peru + additional charge) - 1 pm</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4 text-gray-400" />
                      <span className="text-gray-600 text-sm font-light">Tumbes</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">S/.130 per person</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href="/contact">Book Now</Link>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Custom Tours CTA */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center bg-gray-50 p-12 rounded-lg">
            <h3 className="text-3xl font-light text-gray-900 mb-6">
              Looking for something different?
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl mx-auto">
              If you're looking for a private tour or have another plan in mind, contact us to arrange and quote a custom experience just for you.
            </p>
            <Button asChild className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 text-lg font-medium rounded-none">
              <Link href="/contact">Contact Us for Custom Tours</Link>
            </Button>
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
              Ready for an <span className="font-serif italic text-gray-300">Adventure</span>?
            </h2>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto leading-relaxed font-light">
              Book your sightseeing tour today and discover the natural beauty of Máncora.
            </p>
            <Button asChild className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-medium rounded-none">
              <Link href="/contact">
                Book Your Tour <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}