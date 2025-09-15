'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import ImageGallery from '../ui/ImageGallery'
import VideoPlayer from '../ui/VideoPlayer'
import { Play, Camera, Grid3X3 } from 'lucide-react'

interface MediaItem {
  type: 'image' | 'video'
  src: string
  thumbnail?: string
  title?: string
  description?: string
}

interface MediaSectionProps {
  title?: string
  subtitle?: string
  media: MediaItem[]
  className?: string
  layout?: 'grid' | 'carousel' | 'mixed'
}

export default function MediaSection({
  title,
  subtitle,
  media,
  className = '',
  layout = 'grid'
}: MediaSectionProps) {
  const [selectedMedia, setSelectedMedia] = useState<MediaItem | null>(null)
  const [viewMode, setViewMode] = useState<'grid' | 'carousel'>('grid')

  const images = media.filter(item => item.type === 'image').map(item => item.src)
  const videos = media.filter(item => item.type === 'video')

  const renderGridLayout = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {media.map((item, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          viewport={{ once: true }}
          className="group relative overflow-hidden rounded-lg bg-gray-100 cursor-pointer"
          onClick={() => setSelectedMedia(item)}
        >
          {item.type === 'image' ? (
            <img
              src={item.src}
              alt={item.title || `Media ${index + 1}`}
              className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
            />
          ) : (
            <div className="relative">
              <img
                src={item.thumbnail || item.src}
                alt={item.title || `Video ${index + 1}`}
                className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-black/30 transition-colors duration-300">
                <div className="bg-white/90 rounded-full p-4 group-hover:bg-white transition-colors duration-300">
                  <Play className="w-8 h-8 text-gray-900 ml-1" />
                </div>
              </div>
            </div>
          )}

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute bottom-4 left-4 right-4 text-white">
              {item.title && (
                <h3 className="text-lg font-medium mb-1">{item.title}</h3>
              )}
              {item.description && (
                <p className="text-sm text-gray-200">{item.description}</p>
              )}
            </div>
          </div>

          {/* Media Type Indicator */}
          <div className="absolute top-4 right-4 bg-black/50 text-white p-2 rounded-full">
            {item.type === 'image' ? (
              <Camera className="w-4 h-4" />
            ) : (
              <Play className="w-4 h-4" />
            )}
          </div>
        </motion.div>
      ))}
    </div>
  )

  const renderCarouselLayout = () => (
    <div className="relative">
      <ImageGallery
        images={images}
        className="h-96"
        showThumbnails={true}
      />
    </div>
  )

  const renderMixedLayout = () => (
    <div className="space-y-8">
      {/* Featured Video */}
      {videos.length > 0 && (
        <div className="relative">
          <h3 className="text-2xl font-serif font-light mb-6 text-center">Featured Video</h3>
          <VideoPlayer
            src={videos[0].src}
            poster={videos[0].thumbnail}
            className="h-96"
            controls={true}
          />
          {videos[0].title && (
            <p className="text-center text-gray-600 mt-4">{videos[0].title}</p>
          )}
        </div>
      )}

      {/* Image Gallery */}
      {images.length > 0 && (
        <div>
          <h3 className="text-2xl font-serif font-light mb-6 text-center">Photo Gallery</h3>
          <ImageGallery
            images={images}
            className="h-96"
            showThumbnails={true}
          />
        </div>
      )}
    </div>
  )

  return (
    <section className={`py-16 ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header */}
        {(title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="text-4xl font-serif font-light text-gray-900 mb-4">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                {subtitle}
              </p>
            )}
          </div>
        )}

        {/* View Mode Toggle */}
        {layout === 'grid' && (
          <div className="flex justify-center mb-8">
            <div className="bg-gray-100 rounded-lg p-1 flex">
              <button
                onClick={() => setViewMode('grid')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  viewMode === 'grid'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Grid3X3 className="w-4 h-4 inline mr-2" />
                Grid
              </button>
              <button
                onClick={() => setViewMode('carousel')}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                  viewMode === 'carousel'
                    ? 'bg-white text-gray-900 shadow-sm'
                    : 'text-gray-600 hover:text-gray-900'
                }`}
              >
                <Play className="w-4 h-4 inline mr-2" />
                Carousel
              </button>
            </div>
          </div>
        )}

        {/* Media Content */}
        {layout === 'grid' && viewMode === 'grid' && renderGridLayout()}
        {layout === 'grid' && viewMode === 'carousel' && renderCarouselLayout()}
        {layout === 'carousel' && renderCarouselLayout()}
        {layout === 'mixed' && renderMixedLayout()}

        {/* Media Modal */}
        {selectedMedia && (
          <div className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <button
                onClick={() => setSelectedMedia(null)}
                className="absolute top-4 right-4 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full transition-colors duration-200 z-10"
              >
                ×
              </button>
              
              {selectedMedia.type === 'image' ? (
                <img
                  src={selectedMedia.src}
                  alt={selectedMedia.title || 'Selected media'}
                  className="max-w-full max-h-full object-contain rounded-lg"
                />
              ) : (
                <VideoPlayer
                  src={selectedMedia.src}
                  poster={selectedMedia.thumbnail}
                  className="max-w-full max-h-full"
                  controls={true}
                />
              )}

              {(selectedMedia.title || selectedMedia.description) && (
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6 rounded-b-lg">
                  {selectedMedia.title && (
                    <h3 className="text-xl font-medium text-white mb-2">
                      {selectedMedia.title}
                    </h3>
                  )}
                  {selectedMedia.description && (
                    <p className="text-gray-200">
                      {selectedMedia.description}
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}

