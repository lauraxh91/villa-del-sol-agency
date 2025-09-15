'use client'

import { motion } from 'framer-motion'
import { Users, Target, Award, Heart, Star, MapPin, Clock, Utensils, ChefHat, Wine } from 'lucide-react'

const stats = [
  { label: 'Gastronomic Experiences', value: '15+' },
  { label: 'Happy Guests', value: '500+' },
  { label: 'Years of Excellence', value: '8+' },
  { label: 'Expert Chefs', value: '8' },
]

const values = [
  {
    icon: ChefHat,
    title: 'Authentic Peruvian Cuisine',
    description: 'We celebrate the rich culinary heritage of Peru, using traditional recipes and the freshest local ingredients from Máncora\'s coastal waters.'
  },
  {
    icon: Heart,
    title: 'Romantic & Intimate',
    description: 'We specialize in creating magical moments for couples, with candlelit dinners under the stars and personalized service.'
  },
  {
    icon: Users,
    title: 'Group Celebrations',
    description: 'Perfect for family gatherings, corporate events, and special celebrations with our group dining experiences.'
  },
  {
    icon: Award,
    title: 'Culinary Excellence',
    description: 'Our professional chefs bring years of experience and passion to every dish, ensuring exceptional quality and authentic flavors.'
  }
]

const team = [
  {
    name: 'Chef Maria Santos',
    role: 'Culinary Director',
    bio: 'Master chef specializing in Peruvian cuisine with 15+ years of experience. Trained in Lima\'s finest restaurants and passionate about teaching traditional cooking methods.',
    image: null
  },
  {
    name: 'Luis Fernandez',
    role: 'Experience Manager',
    bio: 'Expert in creating romantic and group experiences, ensuring every detail is perfect for special moments. 10+ years in hospitality.',
    image: null
  },
  {
    name: 'Ana Rodriguez',
    role: 'Sommelier & Beverage Director',
    bio: 'Certified sommelier specializing in Pisco and Peruvian wines. Creates perfect pairings for our gastronomic experiences.',
    image: null
  },
  {
    name: 'Carlos Mendoza',
    role: 'Operations Manager',
    bio: 'Ensures seamless operations and exceptional service. Expert in local sourcing and maintaining the highest standards.',
    image: null
  }
]

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-24 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-200/10 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center"
          >
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-gray-900 mb-8">
              About <span className="text-gradient-villa">Villa del Sol</span>
            </h1>
            <p className="text-xl sm:text-2xl text-gray-600 max-w-4xl mx-auto leading-relaxed">
              We&apos;re passionate about creating unforgettable gastronomic experiences that celebrate the rich flavors and traditions of Peru, 
              bringing people together through the universal language of food.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="text-4xl sm:text-5xl font-bold text-gradient-villa mb-3 group-hover:scale-110 transition-transform">
                  {stat.value}
                </div>
                <div className="text-gray-600 font-medium">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-orange-50/30 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-200/10 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">
                Our <span className="text-gradient-villa">Story</span>
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Founded in 2016, Villa del Sol began with a simple mission: to share the incredible flavors and culinary traditions of Peru with visitors from around the world.
                </p>
                <p>
                  What started as a small cooking class has grown into a comprehensive gastronomic experience company offering everything from romantic beach dinners under the stars to personalized cooking classes featuring local flavors.
                </p>
                <p>
                  We believe that food is more than just sustenance – it&apos;s about creating connections, learning new traditions, and making memories that last a lifetime through the universal language of cuisine.
                </p>
                <p>
                  Today, we&apos;re proud to be the leading gastronomic experience provider in Máncora, trusted by hundreds of guests each year to create their perfect Peruvian culinary adventure.
                </p>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-3xl p-10 shadow-xl border border-orange-200"
            >
              <div className="text-8xl mb-6">🍽️</div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Our Mission
              </h3>
              <p className="text-gray-700 text-lg leading-relaxed">
                To create authentic, memorable gastronomic experiences that showcase the rich culinary heritage, 
                fresh local ingredients, and warm hospitality of Máncora, while providing exceptional service and 
                building lasting relationships with our guests through the power of food.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-100/20 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Our <span className="text-gradient-villa">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              These core values guide everything we do and shape how we create unforgettable gastronomic experiences for our guests.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="text-center group"
              >
                <div className="w-20 h-20 bg-gradient-to-br from-orange-500 to-amber-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300">
                  <value.icon className="h-10 w-10 text-white" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {value.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {value.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-24 bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-200/10 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-6">
              Meet Our <span className="text-gradient-villa">Culinary Team</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              The passionate culinary professionals who make every gastronomic experience extraordinary.
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <motion.div
                key={member.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-8 text-center shadow-lg hover:shadow-2xl transition-all duration-300 border border-orange-100 group"
              >
                <div className="w-28 h-28 bg-gradient-to-br from-orange-500 to-amber-500 rounded-full flex items-center justify-center text-white font-bold text-3xl mx-auto mb-6 group-hover:scale-105 transition-transform shadow-lg">
                  {member.name.charAt(0)}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {member.name}
                </h3>
                <div className="text-orange-600 font-semibold mb-4 text-lg">
                  {member.role}
                </div>
                <p className="text-gray-600 leading-relaxed">
                  {member.bio}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-orange-100/20 via-transparent to-transparent" />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-8">
                Why <span className="text-gradient-villa">Máncora</span>?
              </h2>
              <div className="space-y-6 text-gray-600 leading-relaxed">
                <p className="text-lg">
                  Máncora is a hidden gem on Peru&apos;s northern coast, known for its year-round sunshine, 
                  pristine beaches, and exceptional seafood that forms the foundation of our gastronomic experiences.
                </p>
                <p>
                  Our location offers the perfect blend of culinary excellence and natural beauty, with access to the freshest 
                  ingredients from the Pacific Ocean and a vibrant local food culture that inspires our menu.
                </p>
                <p>
                  From the bustling local markets to the peaceful beachfront dining areas, 
                  Máncora provides the ideal backdrop for unforgettable gastronomic experiences.
                </p>
              </div>
              
              <div className="mt-10 grid grid-cols-2 gap-6">
                <div className="flex items-center group">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Prime beach location</span>
                </div>
                <div className="flex items-center group">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                    <Star className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Year-round sunshine</span>
                </div>
                <div className="flex items-center group">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                    <Utensils className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Fresh local ingredients</span>
                </div>
                <div className="flex items-center group">
                  <div className="w-10 h-10 bg-gradient-to-br from-orange-500 to-amber-500 rounded-lg flex items-center justify-center mr-3 group-hover:scale-110 transition-transform">
                    <Heart className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-gray-700 font-medium">Warm hospitality</span>
                </div>
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-orange-100 to-amber-100 rounded-3xl p-10 text-center shadow-xl border border-orange-200"
            >
              <div className="text-8xl mb-6">🦐</div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">
                Perfect Culinary Location
              </h3>
              <p className="text-gray-700 mb-8 text-lg leading-relaxed">
                Máncora offers the ideal setting for all our gastronomic experiences, from romantic beach dinners 
                to hands-on cooking classes featuring the finest local seafood and traditional Peruvian ingredients.
              </p>
              <div className="text-orange-600 font-semibold text-lg">
                Located in the heart of Peru&apos;s culinary paradise
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  )
}
