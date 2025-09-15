'use client'

import { motion } from 'framer-motion'
import { Button } from '@/components/ui/Button'
import Link from 'next/link'
import { ArrowRight, Waves, Clock, Users, MapPin, Heart, Star, Check } from 'lucide-react'

interface Adventure {
  title: string
  description: string
  features: string[]
  price: string
  image: string
  link?: string
}

const adventures: Adventure[] = [
      {
        title: "Surfing",
        description: "Ride the perfect waves of Máncora with our professional instructors. From beginners to advanced surfers, we have the right experience for you.",
        features: ["Professional surf instructors", "Board and rashguard included", "Safety briefing & techniques", "All skill levels welcome"],
        price: "S/.80 per person",
        image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
      },
  {
    title: "Kite Surf & Wing Foil",
    description: "Experience the thrill of kite surfing and wing foiling in Máncora's perfect wind conditions. Choose from private or semi-private classes with certified instructors.",
    features: ["Certified kite surfing instructors", "All equipment included", "Private & semi-private options", "Equipment rental available"],
    price: "From $45 USD per person",
    image: "https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  },
  {
    title: "Paddleboarding Tour",
    description: "Explore Máncora's coastline on a stand-up paddleboard. Perfect for beginners and experienced paddlers looking for a peaceful ocean experience.",
    features: ["SUP boards and paddles", "2-hour guided tour", "Life jackets provided", "Coastal exploration routes"],
    price: "S/.110 per person (2 hours)",
    image: "https://images.unsplash.com/photo-1559827260-dc66d52bef19?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80"
  }
]

export default function AdventuresPage() {
  return (
    <div className="min-h-screen bg-white pt-20">
      {/* Hero Video Section */}
      <section className="relative h-screen overflow-hidden">
        <div className="absolute inset-0 z-0">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover"
          >
            <source src="https://assets.mixkit.co/videos/preview/mixkit-kite-surfer-on-a-cloudy-day-44512-large.mp4" type="video/mp4" />
            <source src="https://assets.mixkit.co/videos/preview/mixkit-waves-in-the-water-1164-large.mp4" type="video/mp4" />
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
              <span className="font-serif italic text-gray-200">Water Sports</span> in Máncora
            </h1>
            <p className="text-xl text-gray-200 leading-relaxed font-light mb-8">
              Máncora is sea, sun, and freedom. Experience the thrill of surfing, kite surfing, and paddleboarding in Peru's most beautiful coastal paradise with professional instructors.
            </p>
              <Button asChild className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-medium rounded-none">
                <Link href="/contact">Book Your Adventure</Link>
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Adventures Section */}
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
              Our <span className="font-serif italic text-gray-600">Adventure</span> Experiences
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              From surfing and kite surfing to paddleboarding tours, discover the thrill of water sports in Máncora with our professional instructors and top-quality equipment.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {adventures.map((adventure, index) => (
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
                    src={adventure.image} 
                    alt={adventure.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors duration-300" />
                </div>
                
                <div className="p-8">
                  <h3 className="text-xl font-medium text-gray-900 mb-3">{adventure.title}</h3>
                  <p className="text-gray-600 mb-6 leading-relaxed font-light">{adventure.description}</p>
                  
                  <div className="space-y-2 mb-6">
                    {adventure.features.map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-2">
                        <Waves className="h-4 w-4 text-gray-400" />
                        <span className="text-gray-600 text-sm font-light">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-gray-900 font-medium">{adventure.price}</span>
                    <Button asChild variant="outline" className="border-2 border-gray-900 text-gray-900 hover:bg-gray-900 hover:text-white px-4 py-2 rounded-none font-medium">
                      <Link href={adventure.link || "/contact"}>
                        {adventure.link ? "View Details" : "Book Now"}
                      </Link>
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Surf Experience Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl sm:text-5xl font-light text-gray-900 mb-6">
              <span className="font-serif italic text-gray-600">Surf</span> Experience
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed font-light">
              4 Nights - 5 Days | Release stress, find your inner balance and unleash your adventurous spirit
            </p>
          </motion.div>

          {/* Experience Overview */}
          <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
              <h3 className="text-2xl font-light text-gray-900 mb-6">
                Immerse yourself in a unique surf experience in the paradise of Máncora!
              </h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-8">
                Discover the perfect combination of emotions on our beaches. Let the waves inspire you and the ocean breeze revitalize your spirit.
              </p>
              <div className="flex items-center text-gray-600 mb-4">
                <Clock className="w-5 h-5 mr-2" />
                <span>Between May and December</span>
              </div>
              <div className="flex items-center text-gray-600">
                <Users className="w-5 h-5 mr-2" />
                <span>4 Nights - 5 Days</span>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.unsplash.com/photo-1544551763-46a013bb70d5?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                alt="Surfer in Máncora"
                className="w-full h-96 object-cover rounded-lg shadow-lg"
              />
            </div>
          </div>

          {/* Highlights Section */}
          <div className="mb-20">
            <h3 className="text-3xl font-light text-gray-900 mb-12 text-center">
              The +++ of this experience
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gray-50 p-6 rounded-lg">
                <Waves className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-3">
                  Private Surf Lessons
                </h4>
                <p className="text-gray-600 text-sm">
                  With experienced instructors who will help you improve your skills on the waves, whether you're a beginner or advanced.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <MapPin className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-3">
                  Perfect Beaches
                </h4>
                <p className="text-gray-600 text-sm">
                  Beaches known for their consistent waves and perfect for surfing in a peaceful and beautiful environment.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <Star className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-3">
                  Quality Accommodation
                </h4>
                <p className="text-gray-600 text-sm">
                  Rest in the comfort of Villa del Sol, with cozy accommodations and incredible views.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <Heart className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-3">
                  Healthy Meals
                </h4>
                <p className="text-gray-600 text-sm">
                  Healthy and nutritious meals in Máncora, ideal for complementing your active lifestyle.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <Waves className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-3">
                  Complementary Activities
                </h4>
                <p className="text-gray-600 text-sm">
                  Kitesurfing, whale watching, walks and excursions to explore the natural beauty of the area.
                </p>
              </div>
              <div className="bg-gray-50 p-6 rounded-lg">
                <Users className="w-10 h-10 text-blue-600 mb-4" />
                <h4 className="text-lg font-medium text-gray-900 mb-3">
                  Professional Equipment
                </h4>
                <p className="text-gray-600 text-sm">
                  All surf equipment included: boards, leashes, rash guards, and safety gear for a complete experience.
                </p>
              </div>
            </div>
          </div>

          {/* Program Section */}
          <div className="mb-20">
            <h3 className="text-3xl font-light text-gray-900 mb-12 text-center">
              5 Day / 4 Night Program
            </h3>
            <div className="max-w-4xl mx-auto space-y-6">
              {/* Day 1 */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-medium text-gray-900 mb-3">Day 1: ARRIVAL AND WELCOME</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• Arrival at Villa del Sol in Máncora</li>
                  <li>• Check-in and welcome with refreshing drink</li>
                  <li>• Free time to relax and explore the beach</li>
                </ul>
              </div>

              {/* Days 2-4 */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-medium text-gray-900 mb-4">Day 2-4: SURF – BEACH – NUTRITIOUS FOOD</h4>
                <div className="grid md:grid-cols-2 gap-6 mb-4">
                  <div>
                    <h5 className="text-lg font-medium text-gray-900 mb-2">Option 1:</h5>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li>• 07h30: Surf lesson (1 hour) - All levels</li>
                      <li>• 09h00: Breakfast</li>
                      <li>• 10h30: Free surf session or beach time</li>
                    </ul>
                  </div>
                  <div>
                    <h5 className="text-lg font-medium text-gray-900 mb-2">Option 2:</h5>
                    <ul className="space-y-1 text-gray-600 text-sm">
                      <li>• 08h00: Breakfast</li>
                      <li>• 09h30: Surf lesson (1 hour) - All levels</li>
                      <li>• 11h00: Beach relaxation and exploration</li>
                    </ul>
                  </div>
                </div>
                <div className="border-t pt-4">
                  <h5 className="text-lg font-medium text-gray-900 mb-2">Additional activities:</h5>
                  <ul className="space-y-1 text-gray-600 text-sm">
                    <li>• Lunch</li>
                    <li>• Free time to enjoy the facilities or the beach</li>
                    <li>• Afternoon: Optional - 2nd Surf lesson, kitesurfing lesson</li>
                    <li>• Extra activities: Massages, spa treatments</li>
                    <li>• Dinner and night at Villa del Sol</li>
                  </ul>
                </div>
              </div>

              {/* Day 5 */}
              <div className="bg-gray-50 p-6 rounded-lg">
                <h4 className="text-xl font-medium text-gray-900 mb-3">Day 5: SURF – BREAKFAST – DEPARTURE</h4>
                <ul className="space-y-1 text-gray-600">
                  <li>• Final surf session</li>
                  <li>• Breakfast</li>
                  <li>• 11am: Check-out and hotel farewell</li>
                  <li>• End of services</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Included/Not Included Section */}
          <div className="grid lg:grid-cols-2 gap-12 mb-20">
            {/* Included */}
            <div>
              <h3 className="text-2xl font-light text-gray-900 mb-8">Included</h3>
              <div className="space-y-3">
                {[
                  "Transfer in & out from Talara airport",
                  "4 nights at Villa del Sol",
                  "Breakfasts (5 options)",
                  "4 surf lessons of 1 hour (with board equipment)",
                  "1 extra surf lesson (your choice on departure day)",
                  "2 relaxing massages",
                  "Experienced surf instructor",
                  "Complete equipment rental: board, leash, rash guard"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <Check className="w-4 h-4 text-green-600 mr-3 mt-0.5 flex-shrink-0" />
                    <span className="text-gray-600 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Not Included */}
            <div>
              <h3 className="text-2xl font-light text-gray-900 mb-8">Not included</h3>
              <div className="space-y-3">
                {[
                  "International flight",
                  "Kitesurfing equipment rental",
                  "Private instructor",
                  "Meals, drinks and alcohol not included in the program",
                  "Personal expenses",
                  "Extra activities: surf, tourist tours, massages, treatments, etc.",
                  "Travel insurance"
                ].map((item, index) => (
                  <div key={index} className="flex items-start">
                    <span className="w-4 h-4 mr-3 mt-0.5 flex-shrink-0 text-red-500">✗</span>
                    <span className="text-gray-600 text-sm">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Villa del Sol Highlights */}
          <div className="mb-20">
            <h3 className="text-3xl font-light text-gray-900 mb-12 text-center">
              The +++ of Villa del Sol
            </h3>
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Privileged location</h4>
                    <p className="text-gray-600 text-sm">
                      A beautiful villa located on the heights of Máncora, 5 minutes walk from the beach, surf/kitesurf spot and the town.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Panoramic views</h4>
                    <p className="text-gray-600 text-sm">
                      With views of the Pacific Ocean, from the terraces or the pool you can enjoy a wonderful panoramic view of the sea.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Perfect design</h4>
                    <p className="text-gray-600 text-sm">
                      Perfectly designed, Villa del Sol will offer you comfort and a cozy atmosphere where everyone will find their privacy.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Limited capacity</h4>
                    <p className="text-gray-600 text-sm">
                      Its limited accommodation capacity of 6 rooms guarantees tranquility and serenity.
                    </p>
                  </div>
                  <div>
                    <h4 className="text-lg font-medium text-gray-900 mb-2">Friendly staff</h4>
                    <p className="text-gray-600 text-sm">
                      Our friendly reception staff will be delighted to welcome you and attend to your requests throughout your stay.
                    </p>
                  </div>
                </div>
              </div>
              <div className="relative">
                <img
                  src="https://images.unsplash.com/photo-1502680390469-be75c86b636f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                  alt="Villa del Sol"
                  className="w-full h-96 object-cover rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>

          {/* Booking CTA */}
          <div className="text-center bg-gray-50 p-12 rounded-lg">
            <h3 className="text-3xl font-light text-gray-900 mb-6">
              Book now and get ready to live an adventure that will awaken your senses!
            </h3>
            <p className="text-lg text-gray-600 leading-relaxed mb-8 max-w-3xl mx-auto">
              An experience that will renew your energy at Villa del Sol in Máncora. 
              We hope it inspires you to immerse yourself in this unique experience!
            </p>
            <Button asChild className="bg-gray-900 text-white hover:bg-gray-800 px-8 py-4 text-lg font-medium rounded-none">
              <Link href="/contact">Book my experience</Link>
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
              Book your adventure today and discover the natural beauty of Máncora.
            </p>
            <Button asChild size="lg" className="bg-white text-gray-900 hover:bg-gray-100 px-8 py-4 text-lg font-medium rounded-none">
              <Link href="/contact">
                Book Your Adventure
                <ArrowRight className="ml-3 h-5 w-5" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  )
}